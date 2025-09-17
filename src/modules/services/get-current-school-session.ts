import { eq } from "drizzle-orm";
import { db } from "../../db/connection";
import { schoolSession } from "../../db/schema/school-session.schema";
import { HttpException } from "../../lib/api/http";

export default async function getCurrentSchoolSession() {
  const allSessions = await db
    .select()
    .from(schoolSession)
    .where(eq(schoolSession.isCurrent, true));

  const currentSession = allSessions[0];

  if (!currentSession) {
    throw HttpException.notFound("Current session not found.");
  }

  return currentSession;
}
