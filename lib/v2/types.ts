import type {SchoolContext} from './context';
import type {PartnerKey,PartnerStage} from './registry';
import type {WordProgress} from '../types';
export interface Trainer {id:string;trainerName:string;learningContext:SchoolContext;partner:PartnerKey|null;stage:PartnerStage;bondDate:string|null;createdAt:string;world:{mapUnlocked:boolean};progress:Record<string,WordProgress>;settings:{music:number;sfx:number;mute:boolean};version:number;}
export interface AccessState {access:boolean;profiles:{id:string;trainerName:string}[];trainer:Trainer|null;}
