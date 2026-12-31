import { AppError } from '../utils/response.util.js';
import { extractToken, verifyAccessToken } from '../utils/jwt.util.js';
import prisma from '../config/database.js';
import { resolveUserAccess } from '../modules/rbac/rbac.resolve.js';
import { hasAnyPermission } from '../modules/rbac/rbac.util.js';
import {
  assertBranchInTenant,
  canSwitchViewingBranch,
  getViewingBranchId,
} from '../utils/tenant.util.js';

export const authenticate = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (!token) throw new AppError('Authentication required', 401);

    const decoded = verifyAccessToken(token);
    const user = await prisma.user.findFirst({
      where: { id: decoded.userId, deletedAt: null, status: 'ACTIVE' },
      include: { role: true, company: true, branch: true },
    });

    if (!user) throw new AppError('User not found or inactive', 401);
    if (user.companyId && (!user.company || user.company.deletedAt)) {
      throw new AppError('Organization is inactive', 401);
    }
    if (user.passwordChangedAt && decoded.iat) {
      const changedMs = new Date(user.passwordChangedAt).getTime();
      const issuedMs = Number(decoded.iat) * 1000;
      if (issuedMs + 2000 < changedMs) {
        throw new AppError('Session expired after password change. Please sign in again.', 401);
      }
    }

    const access = await resolveUserAccess(user.id);
    const legacyPerms = Array.isArray(user.role?.permissions) ? user.role.permissions : [];
    const permissions = access?.permissions?.length ? access.permissions : legacyPerms;
    const dataScope = access?.dataScope || user.role?.dataScope || 'OWN';
    const prefs = user.preferences && typeof user.preferences === 'object' ? user.preferences : {};

    const draftUser = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: { ...user.role, permissions, dataScope },
      permissions,
      dataScope,
      companyId: user.companyId,
      branchId: user.branchId,
      preferences: prefs,
      portal: decoded.portal || null,
    };

    let viewingBranchId = prefs.activeViewingBranchId || null;
    if (viewingBranchId && canSwitchViewingBranch(draftUser)) {
      try {
        await assertBranchInTenant(viewingBranchId, draftUser);
      } catch {
        viewingBranchId = null;
      }
    } else {
      viewingBranchId = null;
    }

    req.user = { ...draftUser, viewingBranchId };

    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return next(new AppError('Invalid or expired token', 401));
    }
    next(err);
  }
};

export const authorize = (...permissions) => (req, res, next) => {
  if (!req.user) return next(new AppError('Authentication required', 401));

  const flatPerms = permissions.flat(Infinity).filter(Boolean);
  if (!hasAnyPermission(req.user.permissions, flatPerms)) {
    return next(new AppError('Insufficient permissions', 403));
  }

  next();
};
