import { drizzle } from "drizzle-orm/libsql";
import { user } from "./schema/user.schema";
import { session } from "./schema/session.schema";
import { account } from "./schema/account.schema";
import { verification } from "./schema/verification.schema";
import { schoolSession } from "./schema/school-session.schema";
import { settings } from "./schema/settings.schema";
import { application } from "./schema/application.schema";

export const db = drizzle(process.env.DB_FILE_NAME!, {
  schema: {
    user,
    session,
    account,
    verification,
    application,
    schoolSession,
    settings
  }
});
