import jwt from 'jsonwebtoken';
import config from '../config/index.js';

export const generateAccessToken = (payload) =>
  jwt.sign(payload, config.jwt.accessSecret, { expiresIn: config.jwt.accessExpiresIn });

export const generateRefreshToken = (payload) =>
  jwt.sign(payload, config.jwt.refreshSecret, { expiresIn: config.jwt.refreshExpiresIn });

export const verifyAccessToken = (token) =>
  jwt.verify(token, config.jwt.accessSecret);

export const verifyRefreshToken = (token) =>
  jwt.verify(token, config.jwt.refreshSecret);

export const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  // Only permit ?access_token= on /uploads static file fetches (avoid leaking JWTs in API query logs)
  const reqPath = String(req.originalUrl || req.url || '');
  if (reqPath.startsWith('/uploads')) {
    const queryToken = req.query?.access_token || req.query?.token;
    if (typeof queryToken === 'string' && queryToken.trim()) {
      return queryToken.trim();
    }
  }
  return req.cookies?.accessToken || null;
};
