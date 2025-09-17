import z from "zod";
import { passwordSchema } from "./auth.zod";

export const createApplicantSchema = z.object({
  name: z.string("Name is required").nonempty("Name is required"),
  email: z.email("Invalid email address"),
  password: passwordSchema
});
