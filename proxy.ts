import { trackAgents } from "@databuddy/sdk/agents";
import type { NextFetchEvent, NextRequest } from "next/server";

import { DATABUDDY_CLIENT_ID } from "./lib/analytics";

export function proxy(request: NextRequest, event: NextFetchEvent) {
  event.waitUntil(
    trackAgents(request, { websiteId: DATABUDDY_CLIENT_ID }),
  );
}
