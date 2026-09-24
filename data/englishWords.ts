import type { EnglishWord } from '@/lib/types';
const initial = { status: 'NEW' as const, lastSeen: null, nextReview: null, independentCorrect: 0, promptedCorrect: 0, incorrectCount: 0, delayedStreak: 0, lastDelayedDate: null };
const seeds = [
  {
    "id": "en-interrupted",
    "word": "interrupted",
    "baseWord": "interrupted",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-conferred",
    "word": "conferred",
    "baseWord": "conferred",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-forgetting",
    "word": "forgetting",
    "baseWord": "forgetting",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-offered",
    "word": "offered",
    "baseWord": "offered",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-focused",
    "word": "focused",
    "baseWord": "focused",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-referring",
    "word": "referring",
    "baseWord": "referring",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-transmitter",
    "word": "transmitter",
    "baseWord": "transmitter",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-accidentally",
    "word": "accidentally",
    "baseWord": "accidental",
    "week": "WEEK A",
    "pattern": "add -ly",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-frightening",
    "word": "frightening",
    "baseWord": "frightening",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-actually",
    "word": "actually",
    "baseWord": "actually",
    "week": "WEEK A",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-accident",
    "word": "accident",
    "baseWord": "accident",
    "week": "HIGH PRIORITY REVIEW",
    "pattern": "Look for the tricky letter group.",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-accidental",
    "word": "accidental",
    "baseWord": "accident",
    "week": "HIGH PRIORITY REVIEW",
    "pattern": "Look for the tricky letter group.",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-elephant",
    "word": "elephant",
    "baseWord": "elephant",
    "week": "HIGH PRIORITY REVIEW",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-daughter",
    "word": "daughter",
    "baseWord": "daughter",
    "week": "HIGH PRIORITY REVIEW",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-young",
    "word": "young",
    "baseWord": "young",
    "week": "HIGH PRIORITY REVIEW",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-yellow",
    "word": "yellow",
    "baseWord": "yellow",
    "week": "HIGH PRIORITY REVIEW",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-patient",
    "word": "patient",
    "baseWord": "patient",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-patiently",
    "word": "patiently",
    "baseWord": "patient",
    "week": "WORD FAMILY",
    "pattern": "add -ly",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-messy",
    "word": "messy",
    "baseWord": "messy",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-messily",
    "word": "messily",
    "baseWord": "messy",
    "week": "WORD FAMILY",
    "pattern": "y → i + ly",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-wise",
    "word": "wise",
    "baseWord": "wise",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-wisely",
    "word": "wisely",
    "baseWord": "wise",
    "week": "WORD FAMILY",
    "pattern": "add -ly",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-instant",
    "word": "instant",
    "baseWord": "instant",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-instantly",
    "word": "instantly",
    "baseWord": "instant",
    "week": "WORD FAMILY",
    "pattern": "add -ly",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-strange",
    "word": "strange",
    "baseWord": "strange",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-strangely",
    "word": "strangely",
    "baseWord": "strange",
    "week": "WORD FAMILY",
    "pattern": "add -ly",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-clumsy",
    "word": "clumsy",
    "baseWord": "clumsy",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-clumsily",
    "word": "clumsily",
    "baseWord": "clumsy",
    "week": "WORD FAMILY",
    "pattern": "y → i + ly",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-lazy",
    "word": "lazy",
    "baseWord": "lazy",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-lazily",
    "word": "lazily",
    "baseWord": "lazy",
    "week": "WORD FAMILY",
    "pattern": "y → i + ly",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-fussy",
    "word": "fussy",
    "baseWord": "fussy",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-fussily",
    "word": "fussily",
    "baseWord": "fussy",
    "week": "WORD FAMILY",
    "pattern": "y → i + ly",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-occasion",
    "word": "occasion",
    "baseWord": "occasion",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-occasional",
    "word": "occasional",
    "baseWord": "occasion",
    "week": "WORD FAMILY",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-occasionally",
    "word": "occasionally",
    "baseWord": "occasional",
    "week": "WORD FAMILY",
    "pattern": "add -ly",
    "priority": "HIGH",
    "modes": [
      "write",
      "build",
      "bug",
      "boss",
      "evolve"
    ]
  },
  {
    "id": "en-giggly",
    "word": "giggly",
    "baseWord": "giggly",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-bubbly",
    "word": "bubbly",
    "baseWord": "bubbly",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-crumbly",
    "word": "crumbly",
    "baseWord": "crumbly",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-grizzly",
    "word": "grizzly",
    "baseWord": "grizzly",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-optically",
    "word": "optically",
    "baseWord": "optically",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-physically",
    "word": "physically",
    "baseWord": "physically",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-poetically",
    "word": "poetically",
    "baseWord": "poetically",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-wholly",
    "word": "wholly",
    "baseWord": "wholly",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-believe",
    "word": "believe",
    "baseWord": "believe",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  },
  {
    "id": "en-question",
    "word": "question",
    "baseWord": "question",
    "week": "WEEK C",
    "pattern": "Look for the tricky letter group.",
    "priority": "NORMAL",
    "modes": [
      "write",
      "build",
      "bug",
      "boss"
    ]
  }
];
export const englishWords: EnglishWord[] = seeds.map(w=>({...initial,...w,priority:w.priority as 'HIGH'|'NORMAL', modes:w.modes as EnglishWord['modes']}));
