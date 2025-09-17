import z from "zod";
import { defineApi } from "../../../../lib/api/api";
import {
  defineRequestHandler,
  defineValidator
} from "../../../../lib/api/handlers";
import { applicationSchema } from "../../../../schemas/application.zod";
import type { AuthUser } from "../../../../lib/auth";
import { db } from "../../../../db/connection";
import { HttpException } from "../../../../lib/api/http";
import { application } from "../../../../db/schema/application.schema";
import { and, eq } from "drizzle-orm";

export default defineApi(
  {
    group: "/applicants/me",
    path: "/applications/:application_id",
    method: "put",
    middleware: [defineValidator("body", applicationSchema.partial())]
  },
  defineRequestHandler(async (req) => {
    const { application_id = "" } = req.params;
    const user = req.user! as AuthUser;
    const body = req.validatedBody as Partial<
      z.infer<typeof applicationSchema>
    >;

    const startedApplication = await db.query.application.findFirst({
      where: (app, { eq }) => eq(app.id, application_id),
      columns: {
        status: true,
        firstName: true,
        lastName: true,
        birthDay: true,
        birthMonth: true,
        birthYear: true
      }
    });

    if (!startedApplication) {
      throw HttpException.notFound("Application not found.");
    }

    if (startedApplication.status !== "pending") {
      throw HttpException.badRequest(
        "Application has been submitted and cannot be edited."
      );
    }

    const updatedApplication = await db
      .update(application)
      .set({
        ...body,
        updatedAt: new Date()
      })
      .where(
        and(eq(application.id, application_id), eq(application.userId, user.id))
      )
      .returning();

    return {
      success: true,
      message: "Application updated",
      updated: updatedApplication
    };
  })
);

/**
 *
 * @api {put} /applicants/me/applications/:application_id
 * @par {application_id} @path The application ID
 * @domain Applications
 * @desc Updates an application
 * @bodyDesc {All fields in the body are optional}
 * @body {json}
 * {
    "firstName": "string | null",
    "lastName": "string | null",
    "middleName": "string | null",
    "otherNames": "string | null",
    "phoneNumber": "string | null",
    "birthDay": "number | null",
    "birthMonth": "string | null",
    "birthYear": "number | null",
    "gender": "male | female | null",
    "stateOfOrigin": "string | null",
    "lga": "string | null",
    "nationality": "string | null",
    "nin": "string | null",
    "address": "string | null",

    "firstParentName": "string | null",
    "firstParentAddress": "string | null",
    "firstParentStatus": "living | deceased | null",

    "secondParentName": "string | null",
    "secondParentAddress": "string | null",
    "secondParentStatus": "living | deceased | null",

    "nextOfKinName": "string | null",
    "nextOfKinAddress": "string | null",
    "nextOfKinRelationship": "string | null",
    "nextOfKinPhoneNumber": "string | null",

    "course": "string | null",
    "degreeType": "string | null",
    "jambRegNumber": "string | null",
    "secondarySchoolName": "string | null",
    "secondarySchoolAddress": "string | null",
    "secondarySchoolGraduationMonth": "string | null",
    "secondarySchoolGraduationYear": "number | null",

    "passportUrl": "string | null",
    "birthCertificateUrl": "string | null",
    "stateOfOriginUrl": "string | null",
    "oLevelResultUrl": "string | null",
    "postUTMESlipUrl": "string | null",
    "admissionFormPaymentReceiptUrl": "string | null"
  }
 * @res {json}
 * {
 * "success": true,
 * "message": "string",
 * "application": {...}
 * }
 * @use {ContentAuth}
 */
