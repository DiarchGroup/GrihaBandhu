import { connection } from "next/server";

import { getLiveMonitor } from "@/lib/server/repositories";

export type LiveTelemetry = {
  activeCameras: number;
  laborPresent: number;
  lastSyncedAt: string;
};

export async function getLiveTelemetry(): Promise<LiveTelemetry> {
  await connection();
  const monitor = getLiveMonitor();

  return {
    activeCameras: monitor.stats.activeCameras,
    laborPresent: monitor.stats.workersToday,
    lastSyncedAt: new Date().toISOString(),
  };
}
