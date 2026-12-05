import { findPublicById } from "../models/userModel.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";

export async function requireAuth(req, _res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) {
      throw new AppError("Authentication is required", 401);
    }

    const payload = verifyToken(token);
    const user = await findPublicById(payload.sub);
    if (!user) {
      throw new AppError("The account for this token no longer exists", 401);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof AppError) {
      next(error);
      return;
    }
    next(new AppError("Authentication token is invalid or expired", 401));
  }
}

