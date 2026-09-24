import type {BankItem,ContentState} from '@/data/v22/dictation';
export type ModuleId='english'|'chinese'|'maths';
export type TaskType='BUILD_WORD'|'MISSING_LETTERS'|'WORD_FAMILY_TRANSFORM'|'RECALL_INPUT'|'HANDWRITE_SELF_CHECK'|'WORD_RETRIEVAL'|'CHARACTER_RECOGNITION'|'COMPONENT_BUILD'|'MISSING_COMPONENT';
export interface Target extends BankItem {prompt?:string;answers?:string[];reasoning?:boolean;dimensions?:string[];explanation?:string;numberLine?:number[];area?:number[][]}
export interface EvidenceResult {correct:boolean;independent:boolean;delayed:boolean;mastered:boolean;expected:string;answer:string;errorType:string;event:string;line:string}
export interface RunRound {prompt:string;options:string[];answer:string;source:string}
export interface LearningQuest {id:string;schema:22;module:ModuleId;mode:'full'|'quick'|'retest';contentId:string;contentTitle:string;targets:Target[];index:number;done:boolean;startedAt:string;phase:'recall'|'writing'|'self-check';support:number;retries:number;streak:number;partnerLine?:string;objective?:EvidenceResult;writing?:string;rating?:string;run:{status:'waiting'|'active'|'complete';index:number;rounds:RunRound[];startedAt?:string;activeMs?:number;lastTick?:string;choices:number;correct:number};lastRequest?:string;lastResponse?:unknown}
export interface Memory {id:string;title:string;at:string;detail?:string}
export interface Adventure {coins:number;ledger:{key:string;amount:number;at:string;reason:string}[];memories:Memory[];treats:Record<string,number>;accessories:string[];equipped:string|null;chapters:number;storyChoice?:string;discovery:string[];dialogueHistory:string[];lastEvent?:string;lastLine?:string;lastVisit?:string;recent?:{word?:string;event:string;at:string};fullQuests:number;careRequests:string[]}
export interface ContentRow {id:string;module:ModuleId;state:ContentState;title:string;items:Target[];packId:string;week?:number;revision:number}
