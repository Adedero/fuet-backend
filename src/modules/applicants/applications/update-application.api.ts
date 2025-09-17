import { defineApi } from "../../../lib/api/api";
import { defineRequestHandler } from "../../../lib/api/handlers";

export default defineApi(
  {
    group: "/applicants/me",
    path: "/applications/{applicationId}",
    method: "put"
  },
  defineRequestHandler(async (req) => {})
);
