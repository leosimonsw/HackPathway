import { composeMission } from './mission';
import { createLogEntry, summarizeEntry } from './logbook';

export function inspire(seed: number) {
  const mission = composeMission(seed);
  return mission;
}

export function logReflection(missionId: string, note: string, artifacts: string[]) {
  const mission = composeMission(missionId.length);
  const entry = createLogEntry(mission, note, artifacts);
  return summarizeEntry(entry);
}

if (require.main === module) {
  const mission = inspire(Math.floor(Math.random() * 999));
  const reflection = logReflection(mission.id, 'Evening sketch session felt layered.', ['lamp study', 'copper thread']);
  console.log('Mission ready:', mission.title);
  console.log('Reflection summary:', reflection);
}
