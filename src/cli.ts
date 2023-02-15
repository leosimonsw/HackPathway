import { composeMission } from './mission';
import { createLogEntry, summarizeEntry } from './logbook';
import { inspirations } from './data/inspiration';

export function inspire(seed: number) {
  const mission = composeMission(seed);
  return mission;
}

export function logReflection(missionId: string, note: string, artifacts: string[]) {
  const mission = composeMission(missionId.length);
  const entry = createLogEntry(mission, note, artifacts);
  return summarizeEntry(entry);
}

export function peekDeck(count = 2) {
  return inspirations.slice(0, count).map((deck) => ({
    tag: deck.tag,
    mood: deck.mood,
    texture: deck.textures[0]
  }));
}

if (require.main === module) {
  const mission = inspire(Math.floor(Math.random() * 999));
  const reflection = logReflection(mission.id, 'Evening sketch session felt layered.', ['lamp study', 'copper thread']);
  const deck = peekDeck();
  console.log('Mission ready:', mission.title);
  console.log('Reflection summary:', reflection);
  console.log('Deck peek:', deck);
}
