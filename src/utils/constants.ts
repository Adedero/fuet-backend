/**
 * AUTH
 */
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 20;
export const MIN_USERNAME_LENGTH = 3;


/**
 * IMAGE SIZES
 */
export const MAX_PROFILE_IMAGE_SIZE = 5 * 1024 * 1024;
export const MAX_PASSPORT_IMAGE_SIZE = 5 * 1024 * 1024;
export const MAX_EXPENSE_RECEIPT_IMAGE_SIZE = 5 * 1024 * 1024;
export const MAX_MEMORY_IMAGE_SIZE = 20 * 1024 * 1024;

/**
 * ERROR CODES
 */
export const errorCodes = {
  EMAIL_NOT_VERIFIED: "EMAIL_NOT_VERIFIED"
};

/**
 * MISCELLANEOUS
 */
export const MIN_USER_AGE = 15;
export const PROCESSING_BATCH_SIZE = 100;
export const GET_REQUEST_DATA_LIMIT = 10;
export const INTERNAL_REQUEST_ALLOWED_TIME_DIFF = 5 * 60 * 1000;
export const UNIQUE_VALUE_GENERATION_RETRIES = 10;
export const NIN_LENGTH = 11;