import { createRequestHandler } from "@react-router/architect";
import * as build from "virtual:react-router/server-build";

export const handler = createRequestHandler({
  build,
  // NODE_ENV isn't set on Lambda, so use the mode the app was built with.
  mode: import.meta.env.MODE,
});
