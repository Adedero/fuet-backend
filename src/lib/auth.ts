import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db/connection";
import { sendMail } from "./email";
import env from "./../utils/env";
import { user } from "../db/schema/user.schema";
import { account } from "../db/schema/account.schema";
import { session } from "../db/schema/session.schema";
import { verification } from "../db/schema/verification.schema";

export type AuthUser = typeof auth.$Infer.Session.user;
export type AuthSession = typeof auth.$Infer.Session.session;

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema: { user, account, session, verification }
  }),

  user: {
    additionalFields: {
      role: {
        type: "string",
        input: true
      }
    },

    changeEmail: {
      enabled: true,
      sendChangeEmailVerification: async ({
        user,
        newEmail,
        url /* token */
      }) =>
        /* request */
        {
          const { error } = await sendMail({
            from: {
              name: env.get("APP_NAME"),
              address: env.get("EMAIL_USER")
            },
            to: user.email,
            subject: "Approve email change",
            html: `Hi ${user.name}! <br> You are about to change your email to ${newEmail}. <br> Click the link to approve the change: ${url}`
          });

          if (error) throw error;
        }
    }
  },

  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60
    }
  },

  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    sendResetPassword: async ({ user, url /* token */ } /* request */) => {
      const { error } = await sendMail({
        from: {
          name: env.get("APP_NAME"),
          address: env.get("EMAIL_USER")
        },
        to: user.email,
        subject: "Reset your password",
        html: `Hi, ${user.name}! <br> Click the link to reset your password: ${url}`
      });

      if (error) throw error;
    }
  },

  emailVerification: {
    sendVerificationEmail: async ({ user, url /* token */ } /* request */) => {
      const { error } = await sendMail({
        from: {
          name: env.get("APP_NAME"),
          address: env.get("EMAIL_USER")
        },
        to: user.email,
        subject: "Verify your email address",
        html: `Hi, ${user.name}! <br> Click the link to verify your email: ${url}`
      });

      if (error) throw error;
    }
  }
});
