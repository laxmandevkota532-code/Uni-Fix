import jwt from "jsonwebtoken";

export const COOKIE_NAME = "token";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is required. Set it in backend/.env.");
  }
  return secret;
}

export function signToken(userId) {
  return jwt.sign({ sub: String(userId) }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
}

export function verifyToken(token) {
  return jwt.verify(token, getJwtSecret());
}

export function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/",
  };
}

export function clearCookieOptions() {
  const { httpOnly, sameSite, secure, path } = cookieOptions();
  return { httpOnly, sameSite, secure, path };
}

