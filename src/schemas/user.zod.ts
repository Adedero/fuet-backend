import z from "zod";
import { UserRole } from "../db/schema/user.schema";

export const userRole = z.enum(
  UserRole,
  `User role must be one of ${Object.values(UserRole).join()}`
);
