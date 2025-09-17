import { eq } from "drizzle-orm";
import { db } from "../../../db/connection";
import { user, UserRole } from "../../../db/schema/user.schema";

export default async function getUserRole(id: string): Promise<UserRole> {
  const allUsers = await db
    .select({ role: user.role })
    .from(user)
    .where(eq(user.id, id));

  const selected = allUsers[0];
  if (!selected) {
    throw new Error("No user with the provided ID exists");
  }

  return selected.role;
}
