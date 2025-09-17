import z from "zod";
import { defineApi } from "../../lib/api/api";
import { defineRequestHandler, defineValidator } from "../../lib/api/handlers";
import { createApplicantSchema } from "../../schemas/applicant.zod";
import areApplicationsOpen from "../services/are-applications-open";
import { HttpException } from "../../lib/api/http";
import { db } from "../../db/connection";
import { UserRole, user } from "../../db/schema/user.schema";
import { eq } from "drizzle-orm";
import { auth } from "../../lib/auth";

/**
 * Creates a new applicant
 */
export default defineApi(
  {
    group: "/applicants",
    path: "/",
    method: "post",
    middleware: [defineValidator("body", createApplicantSchema)]
  },
  defineRequestHandler(async (req) => {
    const { email, password, name } = req.validatedBody as z.infer<
      typeof createApplicantSchema
    >;

    if (!(await areApplicationsOpen())) {
      throw HttpException.forbidden("Applications are not open at this time.");
    }

    const allUsers = await db
      .select({ id: user.id, email: user.email })
      .from(user)
      .where(eq(user.email, email));

    const existingUser = allUsers[0];

    if (existingUser) {
      throw HttpException.badRequest(
        "Account already exists. Log in to continue."
      );
    }

    const { user: authUser } = await auth.api.signUpEmail({
      body: {
        email,
        name,
        password,
        role: UserRole.APPLICANT
      }
    });

    return {
      success: true,
      message: "Registration successfull",
      user: { ...authUser, role: UserRole.APPLICANT }
    };
  })
);

/**
 *
 * @api {post} /applicants
 * @domain Applications
 * @desc Create a new applicant
 * @header {Content-Type} application/json
 * @body {json} { "name": "string", "email": "string", "password": "string" }
 * @res {json}
 * {
 * "success": true,
 * "message": "string",
 * "user": {
 *    "id": "string",
 *    "name": "string",
 *    "email": "string",
 *    "emailVerified": "boolean",
 *    "role": "string",
 *    "image": "string | null | optional",
 *    "createdAt": "date",
 *    "updatedAt": "date"
 *  }
 * }
 */
