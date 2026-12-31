import prisma from '../../config/database.js';
import { AppError, softDeleteWhere } from '../../utils/response.util.js';
import {
  mergeScope,
  mergeStudentRelationScope,
  isPlatformGlobalUser,
  requireTenantCompany,
  resolveBranchAccessPolicy,
} from '../../utils/tenant.util.js';
import { hasPermission } from '../../modules/rbac/rbac.util.js';
import { emitToRoom } from '../../socket/index.js';

const SEARCH_HISTORY_ACTION = 'SEARCH_HISTORY';
const MAX_HISTORY_ITEMS = 25;

function sanitizeText(val, maxLen = 160) {
  if (val === null || val === undefined) return '';
  return String(val).replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function sanitizeSafePath(pathVal) {
  const p = sanitizeText(pathVal, 240);
  if (!p || !p.startsWith('/') || p.startsWith('//')) return null;
  return p;
}

function sanitizeSearchAction(action) {
  if (!action || typeof action !== 'object') return null;
  const kind = sanitizeText(action.kind, 24);
  if (kind === 'search') {
    const query = sanitizeText(action.query, 120);
    return query ? { kind: 'search', query } : null;
  }
  if (kind === 'enquiry') {
    const id = sanitizeText(action.id, 80);
    const safePath = sanitizeSafePath(action.path);
    return id ? { kind: 'enquiry', id, ...(safePath ? { path: safePath } : {}) } : null;
  }
  if (kind === 'navigate') {
    const safePath = sanitizeSafePath(action.path);
    return safePath ? { kind: 'navigate', path: safePath } : null;
  }
  return null;
}

function formatHistoryRow(row) {
  const meta = row.metadata && typeof row.metadata === 'object' ? row.metadata : {};
  const ts = meta.lastSearchedAt ? new Date(meta.lastSearchedAt).getTime() : new Date(row.createdAt).getTime();
  return {
    id: row.id,
    query: meta.query || row.description || '',
    label: meta.label || undefined,
    subtitle: meta.subtitle || undefined,
    type: meta.type === 'result' ? 'result' : 'query',
    category: meta.category || 'all',
    resultCount: typeof meta.resultCount === 'number' ? meta.resultCount : undefined,
    searchCount: typeof meta.searchCount === 'number' ? meta.searchCount : 1,
    action: meta.action || undefined,
    timestamp: Number.isFinite(ts) ? ts : Date.now(),
  };
}

const take = 6;
const suggestTake = 4;

/** Build OR conditions for person-name style queries (e.g. "Rahul Patel") */
function personNameFilter(query, fields = ['firstName', 'lastName', 'email']) {
  const trimmed = query.trim();
  const terms = trimmed.split(/\s+/).filter(Boolean);
  const or = fields.flatMap((field) => [{ [field]: { contains: trimmed } }]);

  if (terms.length >= 2) {
    or.push({
      AND: [
        { firstName: { contains: terms[0] } },
        { lastName: { contains: terms.slice(1).join(' ') } },
      ],
    });
  }

  return { OR: or };
}

function invoiceScope(user) {
  if (isPlatformGlobalUser(user)) return {};
  const companyId = requireTenantCompany(user);
  return {
    OR: [
      { student: { branch: { companyId, deletedAt: null } } },
      { studentId: null, createdBy: user.id },
    ],
  };
}

function partnerScope(user) {
  if (isPlatformGlobalUser(user)) return {};
  requireTenantCompany(user);
  const studentScope = mergeScope(user, { entity: 'student' });
  return {
    students: {
      some: {
        ...softDeleteWhere,
        ...studentScope,
      },
    },
  };
}

export const searchService = {
  globalSearch: async (query, user) => {
    const leadScope = mergeScope(user);
    const enquiryScope = mergeScope(user, { entity: 'enquiry' });
    const studentScope = mergeScope(user, { entity: 'student' });
    const appVisaScope = mergeStudentRelationScope(user);

    const canView = (permission) => hasPermission(user.permissions, permission);
    const canViewEnquiries = canView('enquiry.view');
    const canViewStudents = canView('student.view');
    const canViewLeads = canView('lead.view');
    const canViewVisas = canView('visa.view');
    const canViewApplications = canView('application.view');
    const canViewInvoices = canView('accounts.invoice.view');
    const canViewPartners = canView('partner.view');
    const canViewUsers = canView('users.view');

    const [
      enquiries,
      students,
      leads,
      visas,
      applications,
      invoices,
      partners,
      users,
    ] = await Promise.all([
      canViewEnquiries ? prisma.enquiry.findMany({
        where: {
          ...softDeleteWhere,
          ...enquiryScope,
          ...personNameFilter(query, ['firstName', 'lastName', 'email', 'mobile', 'enquiryCode']),
        },
        take,
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          enquiryCode: true,
          firstName: true,
          lastName: true,
          email: true,
          mobile: true,
          status: true,
          interestedCountry: true,
          interestedCourse: true,
          assignedTo: { select: { firstName: true, lastName: true } },
        },
      }) : Promise.resolve([]),

      canViewStudents ? prisma.student.findMany({
        where: {
          ...softDeleteWhere,
          ...studentScope,
          ...personNameFilter(query, ['firstName', 'lastName', 'email', 'studentCode', 'phone']),
        },
        take,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          studentCode: true,
          email: true,
          phone: true,
          status: true,
          country: true,
        },
      }) : Promise.resolve([]),

      canViewLeads ? prisma.lead.findMany({
        where: {
          ...softDeleteWhere,
          ...leadScope,
          ...personNameFilter(query, ['firstName', 'lastName', 'email', 'phone', 'leadCode']),
        },
        take,
        select: {
          id: true,
          leadCode: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          status: true,
          country: true,
        },
      }) : Promise.resolve([]),

      canViewVisas ? prisma.visa.findMany({
        where: {
          ...softDeleteWhere,
          ...appVisaScope,
          OR: [
            { applicationNo: { contains: query } },
            { country: { contains: query } },
            { student: personNameFilter(query) },
          ],
        },
        take,
        select: {
          id: true,
          country: true,
          status: true,
          applicationNo: true,
          student: { select: { firstName: true, lastName: true } },
        },
      }) : Promise.resolve([]),

      canViewApplications ? prisma.application.findMany({
        where: {
          ...softDeleteWhere,
          ...appVisaScope,
          OR: [
            { university: { contains: query } },
            { course: { contains: query } },
          ],
        },
        take,
        select: { id: true, university: true, course: true, status: true },
      }) : Promise.resolve([]),

      canViewInvoices ? prisma.invoice.findMany({
        where: {
          ...softDeleteWhere,
          ...invoiceScope(user),
          OR: [{ invoiceNo: { contains: query } }],
        },
        take,
        select: { id: true, invoiceNo: true, total: true, status: true },
      }) : Promise.resolve([]),

      canViewPartners ? prisma.partner.findMany({
        where: {
          ...softDeleteWhere,
          ...partnerScope(user),
          OR: [{ name: { contains: query } }, { code: { contains: query } }],
        },
        take,
        select: { id: true, name: true, code: true },
      }) : Promise.resolve([]),

      canViewUsers
        ? prisma.user.findMany({
            where: {
              ...softDeleteWhere,
              status: 'ACTIVE',
              ...(user.companyId ? { companyId: user.companyId } : {}),
              ...personNameFilter(query),
            },
            take: 4,
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              role: { select: { name: true, slug: true } },
              branch: { select: { name: true } },
            },
          })
        : Promise.resolve([]),
    ]);

    const total =
      enquiries.length
      + students.length
      + leads.length
      + visas.length
      + applications.length
      + invoices.length
      + partners.length
      + users.length;

    return {
      enquiries,
      students,
      leads,
      visas,
      applications,
      invoices,
      partners,
      users,
      total,
    };
  },

  /** Lightweight autocomplete — faster, fewer results */
  getSuggestions: async (query, user) => {
    const q = query.trim();
    if (!q) return { enquiries: [], students: [], leads: [] };

    const leadScope = mergeScope(user);
    const enquiryScope = mergeScope(user, { entity: 'enquiry' });
    const studentScope = mergeScope(user, { entity: 'student' });
    const canViewEnquiries = hasPermission(user.permissions, 'enquiry.view');
    const canViewStudents = hasPermission(user.permissions, 'student.view');
    const canViewLeads = hasPermission(user.permissions, 'lead.view');

    const [enquiries, students, leads] = await Promise.all([
      canViewEnquiries ? prisma.enquiry.findMany({
        where: {
          ...softDeleteWhere,
          ...enquiryScope,
          ...personNameFilter(q, ['firstName', 'lastName', 'email', 'mobile', 'enquiryCode']),
        },
        take: suggestTake,
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          enquiryCode: true,
          firstName: true,
          lastName: true,
          email: true,
          mobile: true,
          interestedCountry: true,
        },
      }) : Promise.resolve([]),
      canViewStudents ? prisma.student.findMany({
        where: {
          ...softDeleteWhere,
          ...studentScope,
          ...personNameFilter(q, ['firstName', 'lastName', 'email', 'phone', 'studentCode']),
        },
        take: suggestTake,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          studentCode: true,
          email: true,
          phone: true,
        },
      }) : Promise.resolve([]),
      canViewLeads ? prisma.lead.findMany({
        where: {
          ...softDeleteWhere,
          ...leadScope,
          ...personNameFilter(q, ['firstName', 'lastName', 'email', 'phone', 'leadCode']),
        },
        take: suggestTake,
        select: {
          id: true,
          leadCode: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          country: true,
        },
      }) : Promise.resolve([]),
    ]);

    return { enquiries, students, leads };
  },

  getHistory: async (user) => {
    const rows = await prisma.activity.findMany({
      where: { userId: user.id, action: SEARCH_HISTORY_ACTION },
      orderBy: { createdAt: 'desc' },
      take: MAX_HISTORY_ITEMS,
    });
    return rows.map(formatHistoryRow);
  },

  recordHistory: async (user, payload = {}) => {
    const query = sanitizeText(payload.query, 120);
    const label = sanitizeText(payload.label, 160);
    const subtitle = sanitizeText(payload.subtitle, 200);
    const type = payload.type === 'result' ? 'result' : 'query';
    const category = sanitizeText(payload.category, 32) || 'all';
    const resultCount = typeof payload.resultCount === 'number' && Number.isFinite(payload.resultCount)
      ? Math.max(0, Math.min(9999, Math.floor(payload.resultCount)))
      : undefined;
    const action = sanitizeSearchAction(payload.action);

    if (!query && !label) {
      throw new AppError('Search query or label is required', 400);
    }

    const dedupeKey = action
      ? `${type}:${action.kind}:${action.path || action.id || action.query}`
      : `query:${query.toLowerCase()}`;

    const existingRows = await prisma.activity.findMany({
      where: { userId: user.id, action: SEARCH_HISTORY_ACTION },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    const matches = existingRows.filter((r) => {
      const m = r.metadata && typeof r.metadata === 'object' ? r.metadata : {};
      if (m.dedupeKey) return m.dedupeKey === dedupeKey;
      const fallbackKey = m.action
        ? `${m.type === 'result' ? 'result' : 'query'}:${m.action.kind}:${m.action.path || m.action.id || m.action.query}`
        : `query:${String(m.query || r.description || '').toLowerCase()}`;
      return fallbackKey === dedupeKey;
    });

    const now = new Date();
    const metadata = {
      query: query || label,
      ...(label ? { label } : {}),
      ...(subtitle ? { subtitle } : {}),
      type,
      category,
      ...(resultCount !== undefined ? { resultCount } : {}),
      ...(action ? { action } : {}),
      dedupeKey,
      searchCount: matches.length ? Number(matches[0].metadata?.searchCount || 1) + 1 : 1,
      lastSearchedAt: now.toISOString(),
    };

    let saved;
    if (matches.length) {
      saved = await prisma.activity.update({
        where: { id: matches[0].id },
        data: {
          description: label || query,
          entityId: action?.id || null,
          metadata,
          createdAt: now,
        },
      });
      if (matches.length > 1) {
        await prisma.activity.deleteMany({
          where: { id: { in: matches.slice(1).map((m) => m.id) } },
        });
      }
    } else {
      saved = await prisma.activity.create({
        data: {
          userId: user.id,
          entityType: 'SearchHistory',
          entityId: action?.id || null,
          action: SEARCH_HISTORY_ACTION,
          description: label || query,
          metadata,
          createdAt: now,
        },
      });
    }

    // Prune older entries beyond MAX_HISTORY_ITEMS
    const overflow = await prisma.activity.findMany({
      where: { userId: user.id, action: SEARCH_HISTORY_ACTION },
      orderBy: { createdAt: 'desc' },
      skip: MAX_HISTORY_ITEMS,
      select: { id: true },
    });
    if (overflow.length) {
      await prisma.activity.deleteMany({
        where: { id: { in: overflow.map((o) => o.id) } },
      });
    }

    const formatted = formatHistoryRow(saved);
    emitToRoom(`user:${user.id}`, 'search:history:updated', { action: 'RECORD', item: formatted });
    return formatted;
  },

  removeHistoryItem: async (user, id) => {
    const existing = await prisma.activity.findFirst({
      where: { id, userId: user.id, action: SEARCH_HISTORY_ACTION },
      select: { id: true },
    });
    if (!existing) throw new AppError('Search history item not found', 404);
    await prisma.activity.delete({ where: { id: existing.id } });
    emitToRoom(`user:${user.id}`, 'search:history:updated', { action: 'REMOVE', id });
  },

  clearHistory: async (user) => {
    await prisma.activity.deleteMany({
      where: { userId: user.id, action: SEARCH_HISTORY_ACTION },
    });
    emitToRoom(`user:${user.id}`, 'search:history:updated', { action: 'CLEAR' });
  },
};
