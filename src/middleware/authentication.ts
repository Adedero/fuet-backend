import type { NextFunction, Request, Response } from "express";
import { UserRole } from "../db/schema/user.schema";
import { auth } from "../lib/auth";
import { fromNodeHeaders } from "better-auth/node";

export interface AuthenticationMiddlewareOptions {
  roles?: UserRole | UserRole[];
  strict?: boolean;
}
export default function authentication(
  options: AuthenticationMiddlewareOptions = {}
) {
  const { roles, strict = true } = options;

  return async (req: Request, res: Response, next: NextFunction) => {
    const data = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers)
    });

    const { user } = data || {};

    if (!user) {
      res
        .status(401)
        .json({ success: false, message: "Unauthorized. Please, log in" });
      return;
    }

    if (roles) {
      const allowedRoles = Array.isArray(roles) ? roles : [roles];

      if (strict && !allowedRoles.includes(user.role as UserRole)) {
        res.status(403).json({
          success: false,
          message: "You do not have permission to access this resource"
        });
        return;
      }
    }

    req.user = user;
    next();
  };
}
