/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import type { ParsedQuery } from "../middleware/parse-request-query";
import type { Request } from "express";
import type { AuthUser } from "../src/lib/aut";

declare global {
  namespace Express {
    export type User = AuthUser;

    export interface Request {
      validatedBody?: any;
      validatedQuery?: any;
      validatedParams?: any;
      validatedHeaders?: any;
      user?: User;
      parsedQuery?: ParsedQuery;
    }
  }
}
