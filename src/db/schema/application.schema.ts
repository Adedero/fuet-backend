import {
  sqliteTable,
  text,
  integer,
  uniqueIndex
} from "drizzle-orm/sqlite-core";
import { timestamp } from "./timestamp.schema";
import { ulid } from "ulid";
import { user } from "./user.schema";
import { schoolSession } from "./school-session.schema";
import { relations } from "drizzle-orm";

export enum ApplicationStatus {
  PENDING = "pending",
  SUBMITTED = "submitted",
  ACCEPTED = "accepted",
  REJECTED = "rejected"
}

export const application = sqliteTable(
  "application",
  {
    id: text()
      .primaryKey()
      .$defaultFn(() => ulid()),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    applicationNumber: text("application_number").notNull().unique(),

    schoolSessionName: text("school_session_name").notNull(),

    schoolSessionId: text("school_session_id").references(
      () => schoolSession.id,
      { onDelete: "set null" }
    ),

    status: text({
      enum: [
        ApplicationStatus.PENDING,
        ApplicationStatus.SUBMITTED,
        ApplicationStatus.ACCEPTED,
        ApplicationStatus.REJECTED
      ]
    })
      .notNull()
      .default(ApplicationStatus.PENDING),

    hasPaidAdmissionFees: integer("has_paid_admission_fees", {
      mode: "boolean"
    }).default(false),

    firstName: text("first_name").notNull(),
    middleName: text("middle_name"),
    otherNames: text("other_names"),
    lastName: text("last_name").notNull(),

    phoneNumber: text("phone_number"),

    birthDay: integer("birth_day").notNull(),
    birthMonth: text("birth_month").notNull(),
    birthYear: integer("birth_year").notNull(),
    gender: text({ enum: ["male", "female"] }),

    // Identification
    stateOfOrigin: text("state_of_origin"),
    lga: text(),
    nationality: text(),
    nin: text().unique(),
    address: text(),

    // Family Info
    firstParentName: text("first_parent_name"),
    firstParentAddress: text("first_parent_address"),
    firstParentStatus: text("first_parent_status", {
      enum: ["living", "deceased"]
    }),

    secondParentName: text("second_parent_name"),
    secondParentAddress: text("second_parent_address"),
    secondParentStatus: text("second_parent_status", {
      enum: ["living", "deceased"]
    }),

    nextOfKinName: text("next_of_kin_name"),
    nextOfKinAddress: text("next_of_kin_address"),
    nextOfKinRelationship: text("next_of_kin_relationship"),
    nextOfKinPhoneNumber: text("next_of_kin_phone_number"),

    // Academic Info
    course: text(),
    degreeType: text("degree_type"),
    jambRegNumber: text("jamb_reg_number"),
    secondarySchoolName: text("secondary_school_name"),
    secondarySchoolAddress: text("secondary_school_address"),
    secondarySchoolGraduationMonth: text("secondary_school_graduation_month"),
    secondarySchoolGraduationYear: integer("secondary_school_graduation_year"),

    // Documents
    passportUrl: text("passport_url"),
    birthCertificateUrl: text("birth_certificate_url"),
    stateOfOriginUrl: text("state_of_origin_url"),
    oLevelResultUrl: text("o_level_result_url"),
    postUTMESlipUrl: text("post_utme_slip_url"),
    admissionFormPaymentReceiptUrl: text("admission_form_payment_receipt_url"),

    ...timestamp
  },
  (table) => [
    // Ensure each user can only have one application per session
    uniqueIndex("application_user_session_unique").on(
      table.userId,
      table.schoolSessionName
    )
  ]
);

export const applicationRelations = relations(application, ({ one }) => ({
  schoolSession: one(schoolSession, {
    fields: [application.schoolSessionId],
    references: [schoolSession.id]
  }),
  user: one(user, {
    fields: [application.userId],
    references: [user.id]
  })
}));
