import { MissionTemplate } from './mission';

export interface LogEntry {
  id: string;
  mission: MissionTemplate;
  note: string;
  artifacts: string[];
  createdAt: string;
}

export function createLogEntry(mission: MissionTemplate, note: string, artifacts: string[]): LogEntry {
  return {
    id: `${mission.id}-${note.slice(0, 4)}`,
    mission,
    note,
    artifacts,
    createdAt: new Date().toISOString()
  };
}

export function summarizeEntry(entry: LogEntry): string {
  return [
    `Log ${entry.id}`,
    `Mission: ${entry.mission.title}`,
    `Mood: ${entry.mission.mood}`,
    `Note: ${entry.note}`,
    `Artifacts: ${entry.artifacts.join(', ')}`
  ].join(' | ');
}
