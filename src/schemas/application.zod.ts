import { z } from "zod";
import { MIN_USER_AGE, NIN_LENGTH } from "../utils/constants";

// Base application schema for creation/updates
export const applicationSchema = z.object({
  // Personal Information
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters long")
    .max(50, "First name must not exceed 50 characters")
    .nullable(),

  middleName: z
    .string()
    .min(2, "Middle name must be at least 2 characters long")
    .max(50, "Middle name must not exceed 50 characters")
    .nullable()
    .optional(),

  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters long")
    .max(50, "Last name must not exceed 50 characters")
    .nullable(),

  phoneNumber: z
    .string()
    .regex(/^\+?[\d\s\-()]+$/, "Please enter a valid phone number")
    .min(10, "Phone number must be at least 10 digits long")
    .max(15, "Phone number must not exceed 15 digits")
    .nullable(),

  // Date of Birth
  birthDay: z
    .number()
    .int("Birth day must be a whole number")
    .min(1, "Birth day must be between 1 and 31")
    .max(31, "Birth day must be between 1 and 31")
    .nullable(),

  birthMonth: z
    .string()
    .regex(
      /^(January|February|March|April|May|June|July|August|September|October|November|December)$/,
      "Birth month must be a valid month name (e.g., January, February, etc.)"
    )
    .nullable(),

  birthYear: z
    .number()
    .int("Birth year must be a whole number")
    .min(1900, "Birth year must be after 1900")
    .max(
      new Date().getFullYear() - MIN_USER_AGE,
      `Applicant must be at least ${MIN_USER_AGE} years old`
    )
    .nullable(),

  gender: z
    .enum(["male", "female"], "Gender must be either 'male' or 'female'")
    .nullable(),

  // Identification Details
  stateOfOrigin: z
    .string()
    .min(2, "State of origin must be at least 2 characters long")
    .max(50, "State of origin must not exceed 50 characters")
    .nullable(),

  lga: z
    .string()
    .min(2, "Local Government Area must be at least 2 characters long")
    .max(100, "Local Government Area must not exceed 100 characters")
    .nullable(),

  nationality: z
    .string()
    .min(2, "Nationality must be at least 2 characters long")
    .max(50, "Nationality must not exceed 50 characters")
    .nullable(),

  nin: z
    .string()
    .length(NIN_LENGTH, `NIN must be exactly ${NIN_LENGTH} digits`)
    .regex(/^\d{11}$/, "NIN must contain only numbers")
    .nullable(),

  address: z
    .string()
    .min(10, "Address must be at least 10 characters long")
    .max(200, "Address must not exceed 200 characters")
    .nullable(),

  // Family Information - First Parent
  firstParentName: z
    .string()
    .min(2, "First parent's name must be at least 2 characters long")
    .max(100, "First parent's name must not exceed 100 characters")
    .nullable(),

  firstParentAddress: z
    .string()
    .min(10, "First parent's address must be at least 10 characters long")
    .max(200, "First parent's address must not exceed 200 characters")
    .nullable(),

  firstParentStatus: z
    .enum(
      ["living", "deceased"],
      "First parent's status must be either 'living' or 'deceased'"
    )
    .nullable(),

  // Family Information - Second Parent
  secondParentName: z
    .string()
    .min(2, "Second parent's name must be at least 2 characters long")
    .max(100, "Second parent's name must not exceed 100 characters")
    .nullable(),

  secondParentAddress: z
    .string()
    .min(10, "Second parent's address must be at least 10 characters long")
    .max(200, "Second parent's address must not exceed 200 characters")
    .nullable(),

  secondParentStatus: z
    .enum(
      ["living", "deceased"],
      "Second parent's status must be either 'living' or 'deceased'"
    )
    .nullable(),

  // Next of Kin Information
  nextOfKinName: z
    .string()
    .min(2, "Next of kin's name must be at least 2 characters long")
    .max(100, "Next of kin's name must not exceed 100 characters")
    .nullable(),

  nextOfKinAddress: z
    .string()
    .min(10, "Next of kin's address must be at least 10 characters long")
    .max(200, "Next of kin's address must not exceed 200 characters")
    .nullable(),

  nextOfKinRelationship: z
    .string()
    .min(2, "Relationship to next of kin must be at least 2 characters long")
    .max(50, "Relationship to next of kin must not exceed 50 characters")
    .nullable(),

  nextOfKinPhoneNumber: z
    .string()
    .regex(
      /^\+?[\d\s\-()]+$/,
      "Please enter a valid phone number for next of kin"
    )
    .min(10, "Next of kin's phone number must be at least 10 digits long")
    .max(15, "Next of kin's phone number must not exceed 15 digits")
    .nullable(),

  // Academic Information
  course: z
    .string()
    .min(2, "Course must be at least 2 characters long")
    .max(100, "Course name must not exceed 100 characters")
    .nullable(),

  degreeType: z
    .string()
    .min(2, "Degree type must be at least 2 characters long")
    .max(50, "Degree type must not exceed 50 characters")
    .nullable(),

  jambRegNumber: z
    .string()
    .regex(
      /^\d{10}[A-Z]{2}$/,
      "JAMB registration number must be 10 digits followed by 2 uppercase letters"
    )
    .nullable(),

  secondarySchoolName: z
    .string()
    .min(5, "Secondary school name must be at least 5 characters long")
    .max(150, "Secondary school name must not exceed 150 characters")
    .nullable(),

  secondarySchoolAddress: z
    .string()
    .min(10, "Secondary school address must be at least 10 characters long")
    .max(200, "Secondary school address must not exceed 200 characters")
    .nullable(),

  secondarySchoolGraduationMonth: z
    .string()
    .regex(
      /^(January|February|March|April|May|June|July|August|September|October|November|December)$/,
      "Graduation month must be a valid month name"
    )
    .nullable(),

  secondarySchoolGraduationYear: z
    .number()
    .int("Graduation year must be a whole number")
    .min(1980, "Graduation year must be after 1980")
    .max(new Date().getFullYear(), "Graduation year cannot be in the future")
    .nullable(),

  // Document URLs
  passportUrl: z
    .string("No passport photo uploaded")
    .nonempty("No passport photo uploaded")
    .nullable(),

  birthCertificateUrl: z
    .string("No birth certificate uploaded")
    .nonempty("No birth certificate uploaded")
    .nullable(),

  stateOfOriginUrl: z
    .string("No state of origin document uploaded")
    .nonempty("No state of origin document uploaded")
    .nullable(),

  oLevelResultUrl: z
    .string("No O level result uploaded")
    .nonempty("No O level result uploaded")
    .nullable(),

  postUTMESlipUrl: z
    .string("No post UTME slip uploaded")
    .nonempty("No post UTME slip uploaded")
    .nullable(),

  admissionFormPaymentReceiptUrl: z
    .string("No admission form payment slip uploaded")
    .nonempty("No admission form payment slip uploaded")
    .nullable()
});

// Type exports
export type ApplicationSchema = z.infer<typeof applicationSchema>;
