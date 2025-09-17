import z from "zod";
import { defineApi } from "../../lib/api/api";
import { defineRequestHandler, defineValidator } from "../../lib/api/handlers";
import { auth } from "../../lib/auth";
import { loginSchema } from "../../schemas/auth.zod";
import getUserRole from "./services/get-user-role";

export default defineApi(
  {
    group: "/auth",
    path: "/login",
    method: "post",
    middleware: defineValidator("body", loginSchema)
  },
  defineRequestHandler(async (req) => {
    const {
      email,
      password,
      rememberMe = false
    } = req.validatedBody as z.infer<typeof loginSchema>;

    const { user } = await auth.api.signInEmail({
      body: {
        email,
        password,
        rememberMe
      }
    });

    const role = await getUserRole(user.id);

    return {
      success: true,
      message: "Login successful",
      user: { ...user, role }
    };
  })
);

/**
 *
 * @api {post} /auth/login
 * @domain Authentication
 * @desc Login
 * @header {Content-Type} application/json
 * @body {json} { "email": "string", "password": "string", "rememberMe": "boolean | optional" }
 * @res {json}
 * {
 * "success": true,
 * "message": "Login successful",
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
