export type PartnerId = 'lili' | 'tuan' | 'popo' | 'momo' | 'nono' | 'kaka';
export type CreatureId = PartnerId | 'fluffy' | 'ziggy' | 'blinky';
export type WordStatus = 'NEW' | 'TRAINING' | 'RETEST' | 'MASTERED';
export type Result = 'independent' | 'prompted' | 'incorrect';
export type Skill = 'memory' | 'accuracy' | 'detective' | 'logic' | 'curiosity' | 'expression';
export type Subject = 'english' | 'chinese';
export type Mode = 'write' | 'build' | 'evolve' | 'bug' | 'missing' | 'components' | 'meaning' | 'boss';
export interface WordProgress { status: WordStatus; lastSeen: string | null; nextReview: string | null; independentCorrect: number; promptedCorrect: number; incorrectCount: number; delayedStreak: number; lastDelayedDate: string | null; }
export interface EnglishWord extends WordProgress { id: string; word: string; baseWord: string; week: string; pattern: string; priority: 'HIGH' | 'NORMAL'; modes: Mode[]; }
export interface ChineseWord extends WordProgress { id: string; word: string; pinyin: string; week: string; priority: 'HIGH' | 'NORMAL'; componentHint: string; meaningHint: string; }
export interface Profile { id: string; nickname: string; pinHash: string; pinSalt: string; createdAt: string; }
export interface GroupMember { id: string; nickname: string; partner: PartnerId; score: number; }
export interface GroupState { id: string | null; code: string | null; mode: 'local' | 'online'; members: GroupMember[]; }
export interface DailyQuest { date: string; english: boolean; chinese: boolean; maths: boolean; bonus: 'pinyin' | 'tiny' | 'wonder' | 'brain'; bonusComplete: boolean; boxOpened: boolean; boxReward: string | null; baseEnergy: number; detectiveQuestions: number; rewarded: string[]; }
