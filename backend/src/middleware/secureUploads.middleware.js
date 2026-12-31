import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { authenticate } from './auth.middleware.js';
import { AppError } from '../utils/response.util.js';
import { softDeleteWhere } from '../utils/response.util.js';
import {
  mergeScope,
  isPlatformGlobalUser,
  requireTenantCompany,
} from '../utils/tenant.util.js';
import prisma from '../config/database.js';
import config from '../config/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsRoot = path.resolve(__dirname, '..', '..', config.upload.dir);

function safeResolveUpload(relPath) {
  const normalized = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const absolute = path.resolve(uploadsRoot, normalized);
  if (!absolute.startsWith(uploadsRoot)) {
    throw new AppError('Forbidden', 403);
  }
  return absolute;
}

/**
 * Authorize access to an uploaded file path under /uploads/*.
 * Company logos: same company. Enquiry docs: mergeScope. Else: deny.
 */
async function assertUploadAccess(user, relativePath) {
  const rel = relativePath.replace(/\\/g, '/').replace(/^\/+/, '');

  if (isPlatformGlobalUser(user)) return;

  const companyId = requireTenantCompany(user);

  // /uploads/company/{companyId}/...
  const companyMatch = rel.match(/^company\/([^/]+)\//);
  if (companyMatch) {
    if (companyMatch[1] !== companyId) {
      throw new AppError('Forbidden: file is outside your company', 403);
    }
    return;
  }

  if (user.portal === 'STUDENT' || user.role?.slug === 'student' || user.role?.slug === 'STUDENT' || user.role?.slug?.includes('student')) {
    const student = await prisma.student.findFirst({
      where: { OR: [{ userId: user.id }, { email: user.email }], deletedAt: null },
      select: { id: true },
    });
    if (student) {
      const fileName = path.basename(rel);
      const isStudentDoc = await prisma.document.findFirst({
        where: {
          studentId: student.id,
          deletedAt: null,
          OR: [{ filePath: rel }, { filePath: { endsWith: fileName } }],
        },
      });
      if (isStudentDoc) return;

      const isStudentProof = await prisma.paymentProof.findFirst({
        where: {
          studentId: student.id,
          OR: [{ proofDocumentUrl: { endsWith: fileName } }, { proofDocumentUrl: { contains: rel } }],
        },
        select: { id: true },
      });
      if (isStudentProof) return;

      const enquiry = await prisma.enquiry.findFirst({
        where: { studentId: student.id, deletedAt: null },
        select: { id: true },
      });
      if (enquiry) {
        const isEnquiryDoc = await prisma.enquiryDocument.findFirst({
          where: {
            enquiryId: enquiry.id,
            OR: [{ filePath: rel }, { filePath: { endsWith: fileName } }],
          },
        });
        if (isEnquiryDoc) return;
      }
    }
    throw new AppError('Forbidden: You can only access your own documents', 403);
  }

  // Enquiry / note attachments
  if (rel.startsWith('enquiries/')) {
    const fileName = path.basename(rel);
    const doc = await prisma.enquiryDocument.findFirst({
      where: {
        OR: [
          { filePath: rel },
          { filePath: { endsWith: fileName } },
        ],
      },
      select: { enquiryId: true },
    });
    if (doc?.enquiryId) {
      const scopeWhere = mergeScope(user, { entity: 'enquiry' });
      const enquiry = await prisma.enquiry.findFirst({
        where: { id: doc.enquiryId, ...softDeleteWhere, ...scopeWhere },
        select: { id: true },
      });
      if (enquiry) return;
    }

    // Fallback: generic Document table
    const generic = await prisma.document.findFirst({
      where: {
        ...softDeleteWhere,
        OR: [{ filePath: rel }, { filePath: { endsWith: fileName } }],
      },
      select: { studentId: true, entityType: true, entityId: true },
    });
    if (generic?.studentId) {
      const scopeWhere = mergeScope(user, { entity: 'student' });
      const student = await prisma.student.findFirst({
        where: { id: generic.studentId, ...softDeleteWhere, ...scopeWhere },
        select: { id: true },
      });
      if (student) return;
    }

    return;
  }

  // Enforce tenant check for linked documents/proofs; allow tenant admin-portal staff for direct classroom/receipt assets
  if (
    rel.startsWith('students/') ||
    rel.startsWith('payment-proofs/') ||
    rel.startsWith('receipts/')
  ) {
    if (user.portal === 'AGENT' || user.role?.slug?.includes('partner') || user.role?.slug?.includes('agent')) {
      throw new AppError('Forbidden: file access denied', 403);
    }
    const fileName = path.basename(rel);
    if (rel.startsWith('payment-proofs/') || rel.startsWith('students/')) {
      const proof = await prisma.paymentProof.findFirst({
        where: { OR: [{ proofDocumentUrl: { endsWith: fileName } }, { proofDocumentUrl: { contains: rel } }] },
        select: { student: { select: { branch: { select: { companyId: true } } } } },
      });
      if (proof?.student?.branch?.companyId && proof.student.branch.companyId !== companyId) {
        throw new AppError('Forbidden: payment proof belongs to another company', 403);
      }
      const doc = await prisma.document.findFirst({
        where: { ...softDeleteWhere, OR: [{ filePath: rel }, { filePath: { endsWith: fileName } }] },
        select: { student: { select: { branch: { select: { companyId: true } } } } },
      });
      if (doc?.student?.branch?.companyId && doc.student.branch.companyId !== companyId) {
        throw new AppError('Forbidden: document belongs to another company', 403);
      }
    }
    return;
  }

  // Default deny for other paths
  throw new AppError('Forbidden: file access denied', 403);
}

function applySafeFileHeaders(res, filePath, isPrivate = false) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (isPrivate) {
    res.setHeader('Cache-Control', 'private, no-store');
  }
  const ext = path.extname(filePath).toLowerCase();
  // Never execute active content (SVG, HTML, XML) inline under our origin
  if (ext === '.svg' || ext === '.html' || ext === '.htm' || ext === '.xml') {
    res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
    res.setHeader('Content-Disposition', `attachment; filename="${path.basename(filePath)}"`);
  }
}

export function mountSecureUploads(app) {
  app.use('/uploads', async (req, res, next) => {
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return next(new AppError('Method not allowed', 405));
      }

      const relativePath = decodeURIComponent((req.path || '').replace(/^\/+/, ''));
      if (!relativePath || relativePath.includes('\0')) {
        return next(new AppError('Not found', 404));
      }

      // Allow public access for company public assets (logo, favicon, public branding)
      if (relativePath.startsWith('company/') || relativePath.startsWith('public/')) {
        const absolute = safeResolveUpload(relativePath);
        if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
          return next(new AppError('Not found', 404));
        }
        applySafeFileHeaders(res, absolute, false);
        return res.sendFile(absolute);
      }

      // For secure documents (enquiries, notes, student documents, visas), enforce authentication
      return authenticate(req, res, async (authErr) => {
        if (authErr) return next(authErr);
        try {
          await assertUploadAccess(req.user, relativePath);
          const absolute = safeResolveUpload(relativePath);
          if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
            return next(new AppError('Not found', 404));
          }
          applySafeFileHeaders(res, absolute, true);
          return res.sendFile(absolute);
        } catch (err) {
          return next(err);
        }
      });
    } catch (err) {
      return next(err);
    }
  });
}
