// Pool of possible hidden solution words (all 5 letters).
export const SOLUTIONS = [
  "APPLE", "BRAIN", "CRANE", "DRIVE", "EAGLE", "FLAME", "GRAPE", "HOUSE",
  "IMAGE", "JOKER", "KNIFE", "LEMON", "MANGO", "NIGHT", "OCEAN", "PLANT",
  "QUEEN", "RIVER", "STONE", "TIGER", "UNITY", "VOICE", "WATER", "YOUTH",
  "ZEBRA", "BEACH", "CLOUD", "DANCE", "EARTH", "FROST", "GHOST", "HEART",
  "LIGHT", "MUSIC", "PIANO", "ROBOT", "SMILE", "TRAIN", "WORLD", "SPEED",
];

export function pickRandomWord() {
  return SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)];
}
