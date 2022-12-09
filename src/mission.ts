import { inspirations } from './data/inspiration';

type MissionMood = 'Glowing' | 'Reflective' | 'Greenhouse';

type HookType = 'Textile' | 'Community' | 'Climate';

export interface MissionTemplate {
  id: string;
  title: string;
  mood: MissionMood;
  summary: string;
  inspiration: string;
  hook: HookType;
  rituals: string[];
}

/**
 * Generate a mission template by cycling through the inspiration deck.
 */
export function composeMission(seed: number): MissionTemplate {
  const index = seed % inspirations.length;
  const inspiration = inspirations[index];
  const moodMap: Record<string, MissionMood> = {
    'Radiant Loom': 'Glowing',
    'Midnight Ledger': 'Reflective',
    'Fern Circuit': 'Greenhouse'
  };

  const ritualLibrary = [
    'bottle a scent that matches the moodboard',
    'dot a string of journal notes with timestamps',
    'record a minute-long voice memo about the texture play'
  ];

  return {
    id: `mission-${Date.now()}-${index}`,
    title: `${inspiration.tag} Drift`,
    mood: moodMap[inspiration.tag] ?? 'Glowing',
    summary: `Capture a new collectible story that weaves ${inspiration.textures.join(' and ')}.`,
    inspiration: inspiration.mood,
    hook: index === 1 ? 'Community' : index === 2 ? 'Climate' : 'Textile',
    rituals: [ritualLibrary[index % ritualLibrary.length]]
  };
}
