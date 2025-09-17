import { defineApi } from "../../../../lib/api/api";
import { defineRequestHandler } from "../../../../lib/api/handlers";
import areApplicationsOpen from "../../../services/are-applications-open";
import { HttpException } from "../../../../lib/api/http";
import { AuthUser } from "../../../../lib/auth";
import getCurrentSchoolSession from "../../../services/get-current-school-session";
import { db } from "../../../../db/connection";
import { application } from "../../../../db/schema/application.schema";
import { and, eq } from "drizzle-orm";
import generateApplicationNumber from "../../../services/generate-application-number";

export default defineApi(
  {
    group: "/applicants/me",
    path: "/applications/initialize",
    method: "post"
  },
  defineRequestHandler(async (req) => {
    if (!(await areApplicationsOpen())) {
      throw HttpException.forbidden("Applications are not open at this time.");
    }

    const user = req.user! as AuthUser;
    const currentSchoolSession = await getCurrentSchoolSession();

    const duplicateApplication = (
      await db
        .select({ id: application.id })
        .from(application)
        .where(
          and(
            eq(application.schoolSessionName, currentSchoolSession.name),
            eq(application.userId, user.id)
          )
        )
    )[0];

    if (duplicateApplication) {
      throw HttpException.badRequest(
        `An application already exists for the ${currentSchoolSession.name} academic session.`
      );
    }
    const applicationNumber = await generateApplicationNumber();

    const createdApplication = await db
      .insert(application)
      .values({
        userId: user.id,
        schoolSessionName: currentSchoolSession.name,
        schoolSessionId: currentSchoolSession.id,
        applicationNumber,
        createdAt: new Date(),
        updatedAt: new Date()
      })
      .returning();

    return {
      success: true,
      message: "Application initialized",
      application: createdApplication
    };
  })
);

/**
 *
 * @api {post} /applicants/me/applications/initialize
 * @domain Applications
 * @desc Create a new application for the current school session
 * @res {json}
 * {
 * "success": true,
 * "message": "string",
 * "application": {
 *    "id": "string",
 *    "userId": "string",
 *    "applicationNumber": "string",
 *    "schoolSessionName": "string",
 *    "schoolSessionId": "string",
 *    "status": "pending | submitted | accepted | rejected",
 *     "...": "...",
 *    "createdAt": "date",
 *    "updatedAt": "date"
 *  }
 * }
 * @use {Auth}
 */
