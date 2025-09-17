import z from "zod";
import { MIN_PASSWORD_LENGTH } from "../utils/constants";

export const passwordSchema = z
  .string("Invalid password")
  .min(
    MIN_PASSWORD_LENGTH,
    `Password must be at least ${MIN_PASSWORD_LENGTH} characters long`
  );

export const loginSchema = z.object({
  email: z.email("Invalid email"),
  password: passwordSchema,
  rememberMe: z.boolean("Invalid value for 'remember me'").optional()
});
