import { UserRole } from "../db/schema/user.schema";
import type { GenerateRoutesOptions } from "../lib/api/route-gen";
import authentication from "../middleware/authentication";

export const routeConfig: GenerateRoutesOptions = {
  globalPrefix: "/api/v1",
  groupMiddleware: {
    "/applicants/me": authentication({ roles: [UserRole.APPLICANT] })
  }
};
