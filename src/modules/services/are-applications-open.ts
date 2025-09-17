import { db } from "../../db/connection";
import { settings } from "../../db/schema/settings.schema";

export default async function areApplicationsOpen(): Promise<boolean> {
  const query = await db
    .select({ applicationsOpen: settings.applicationsOpen })
    .from(settings);

  const selected = query[0];

  return !!selected && !!selected.applicationsOpen;
}
