import type { Config } from "@react-router/dev/config";

export default {
  // Architect deploys build/server as the Lambda, see app.arc.
  serverBuildFile: "index.mjs",
} satisfies Config;
