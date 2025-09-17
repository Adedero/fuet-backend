import { db } from "../../db/connection";

export default async function generateApplicationNumber(): Promise<string> {
  const mostRecentApplication = await db.query.application.findFirst({
    columns: {
      applicationNumber: true
    },
    orderBy(application, { desc }) {
      return [desc(application.id)];
    }
  });

  const lastApplicationNumber =
    mostRecentApplication?.applicationNumber ?? null;

  const currentYear = new Date().getFullYear();
  const initials = "SP";

  let nextNumber = 1;

  if (lastApplicationNumber) {
    // Example format: SP/2025/0001
    const parts = lastApplicationNumber.split("/");
    const lastYear = parseInt(parts[1] ?? "0", 10);
    const lastSeq = parseInt(parts[2] ?? "0", 10);

    if (lastYear === currentYear) {
      // same year → increment sequence
      nextNumber = lastSeq + 1;
    } else {
      // new year → reset sequence
      nextNumber = 1;
    }
  }

  const seq = String(nextNumber).padStart(4, "0");

  return `${initials}/${currentYear}/${seq}`;
}
