'use client';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { addDays, initialProgress, localDate, updateReview, weekStart } from '@/lib/spacedReview';
import { randomId } from '@/lib/storage';
import type { DailyQuest, GroupState, PartnerId, Profile, Result, Skill, Subject, WordProgress } from '@/lib/types';
export interface Evidence {id:string;wordId:string;subject:Subject;date:string;result:Result;mode:string;delayed:boolean;mastered:boolean;selfCorrected:boolean;}
interface GameState{
 profile:Profile|null;selectedPartner:PartnerId;growthEnergy:number;skillLevels:Record<Skill,number>;
 englishProgress:Record<string,WordProgress>;chineseProgress:Record<string,WordProgress>;pinyinProgress:Record<string,{attempts:number;correct:number}>;
 mathProgress:Record<string,{attempts:number;correct:number}>;mathSessions:number;selfCorrections:number;
 wonderCollection:{id:string;date:string;guess:string;reflection:string}[];journalEntries:{id:string;date:string;prompt:string;text:string}[];
 unlockedCosmetics:string[];equippedCosmetic:string|null;dailyQuestState:DailyQuest;
 soundSettings:{effects:boolean;characters:boolean;reducedMotion:boolean};groupState:GroupState;
 weekly:{week:string;score:number;best:number;history:Record<string,number>};evidence:Evidence[];
 createProfile:(profile:Profile,partner:PartnerId)=>void;rollover:()=>void;
 recordWord:(subject:Subject,id:string,result:Result,mode:string,retrieval:boolean,selfCorrected?:boolean)=>{delayed:boolean;mastered:boolean;energy:number};
 reward:(key:string,skills:Partial<Record<Skill,number>>,base?:boolean)=>number;
 completeSession:(subject:Subject|'maths')=>boolean;recordMath:(skill:string,correct:boolean,selfCorrected:boolean,questionId:string)=>void;
 recordPinyin:(id:string,correct:boolean)=>void;completeBonus:()=>void;collectWonder:(id:string,guess:string,reflection:string)=>void;
 addJournal:(prompt:string,text:string)=>void;openBox:(reward:string)=>void;setSound:(key:'effects'|'characters'|'reducedMotion',value:boolean)=>void;
 setGroup:(group:GroupState)=>void;equip:(name:string|null)=>void;reset:()=>void;
}
const daySeed=(d:string)=>Array.from(d).reduce((a,c)=>a+c.charCodeAt(0),0);
export const newDaily=(date=localDate()):DailyQuest=>({date,english:false,chinese:false,maths:false,bonus:(['pinyin','tiny','wonder','brain'] as const)[daySeed(date)%4],bonusComplete:false,boxOpened:false,boxReward:null,baseEnergy:0,detectiveQuestions:0,rewarded:[]});
const initial=()=>({profile:null,selectedPartner:'lili' as PartnerId,growthEnergy:0,skillLevels:{memory:0,accuracy:0,detective:0,logic:0,curiosity:0,expression:0},englishProgress:{},chineseProgress:{},pinyinProgress:{},mathProgress:{},mathSessions:0,selfCorrections:0,wonderCollection:[],journalEntries:[],unlockedCosmetics:[],equippedCosmetic:null,dailyQuestState:newDaily(),soundSettings:{effects:true,characters:true,reducedMotion:false},groupState:{id:null,code:null,mode:'local' as const,members:[]},weekly:{week:weekStart(),score:0,best:0,history:{}},evidence:[]});
const milestones=['开心表情','探险帽','暖暖围巾','旅行背包','房间绿植','探索家徽章'];
export const useGameStore=create<GameState>()(persist((set,get)=>({
 ...initial(),
 createProfile:(profile,selectedPartner)=>set({profile,selectedPartner}),
 rollover:()=>{const s=get(),date=localDate(),week=weekStart(date);if(s.dailyQuestState.date!==date)set({dailyQuestState:newDaily(date)});if(s.weekly.week!==week)set({weekly:{week,score:0,best:Math.max(s.weekly.best,s.weekly.score),history:{...s.weekly.history,[s.weekly.week]:s.weekly.score}}})},
 reward:(key,skills,base=true)=>{get().rollover();const s=get();if(s.dailyQuestState.rewarded.includes(key))return 0;let points=Object.values(skills).reduce((a,b)=>a+(b??0),0);if(base)points=Math.min(points,Math.max(0,70-s.dailyQuestState.baseEnergy));const nextSkills={...s.skillLevels};let remaining=points;for(const [skill,amount] of Object.entries(skills)){const n=Math.min(amount,remaining);nextSkills[skill as Skill]+=n;remaining-=n}const total=s.growthEnergy+points;set({growthEnergy:total,skillLevels:nextSkills,unlockedCosmetics:[...new Set([...s.unlockedCosmetics,...milestones.slice(0,Math.min(6,Math.floor(total/60)))])],dailyQuestState:{...s.dailyQuestState,baseEnergy:s.dailyQuestState.baseEnergy+(base?points:0),rewarded:[...s.dailyQuestState.rewarded,key]},weekly:{...s.weekly,score:s.weekly.score+points,best:Math.max(s.weekly.best,s.weekly.score+points)}});return points},
 recordWord:(subject,id,result,mode,retrieval,selfCorrected=false)=>{get().rollover();const s=get(),field=subject==='english'?'englishProgress':'chineseProgress';const {progress,delayed,mastered}=updateReview(s[field][id],result,localDate(),retrieval);const evidence:Evidence={id:randomId(),wordId:id,subject,date:localDate(),result:result==='independent'&&!retrieval?'prompted':result,mode,delayed,mastered,selfCorrected};set({[field]:{...s[field],[id]:progress},evidence:[...s.evidence,evidence].slice(-1500),selfCorrections:s.selfCorrections+(selfCorrected&&!s.dailyQuestState.rewarded.includes(`correction-${id}`)?1:0)});let energy=0;if(result==='independent'&&retrieval){energy+=get().reward(`recall-${id}`,delayed?{memory:5,detective:2}:{memory:3,accuracy:2});if(mastered)energy+=get().reward(`mastered-${id}`,{memory:5},false)}if(result==='independent'&&!retrieval)energy+=get().reward(`recognition-${id}`,{accuracy:2});if(selfCorrected)energy+=get().reward(`correction-${id}`,{detective:3});return {delayed,mastered,energy}},
 completeSession:subject=>{get().rollover();const d=get().dailyQuestState;if(d[subject])return false;set({dailyQuestState:{...d,[subject]:true},...(subject==='maths'?{mathSessions:get().mathSessions+1}:{})});const q=get().dailyQuestState;const all=q.english&&q.chinese&&q.maths;if(all)get().reward('daily-core',{accuracy:5,memory:5},false);return all},
 recordMath:(skill,correct,selfCorrected,questionId)=>{get().rollover();const s=get(),p=s.mathProgress[skill]??{attempts:0,correct:0};set({mathProgress:{...s.mathProgress,[skill]:{attempts:p.attempts+1,correct:p.correct+Number(correct)}},selfCorrections:s.selfCorrections+(selfCorrected&&!s.dailyQuestState.rewarded.includes(`math-correction-${questionId}`)?1:0)});if(correct)get().reward(`math-${questionId}`,skill==='reasoning'?{logic:3}:{accuracy:2});if(selfCorrected)get().reward(`math-correction-${questionId}`,{detective:3})},
 recordPinyin:(id,correct)=>{const p=get().pinyinProgress[id]??{attempts:0,correct:0};set({pinyinProgress:{...get().pinyinProgress,[id]:{attempts:p.attempts+1,correct:p.correct+Number(correct)}}});if(correct)get().reward(`pinyin-${id}`,{accuracy:2})},
 completeBonus:()=>set({dailyQuestState:{...get().dailyQuestState,bonusComplete:true}}),
 collectWonder:(id,guess,reflection)=>{if(get().wonderCollection.some(w=>w.id===id))return;set({wonderCollection:[...get().wonderCollection,{id,date:localDate(),guess,reflection}]});get().reward(`wonder-${id}`,{curiosity:2},false);get().completeBonus()},
 addJournal:(prompt,text)=>{if(!text.trim())return;set({journalEntries:[...get().journalEntries,{id:randomId(),date:localDate(),prompt,text:text.trim()}]});get().reward('journal',{expression:2},false);get().completeBonus()},
 openBox:reward=>{const d=get().dailyQuestState;if(d.boxOpened||!d.english||!d.chinese||!d.maths)return;set({dailyQuestState:{...d,boxOpened:true,boxReward:reward}})},
 setSound:(key,value)=>set({soundSettings:{...get().soundSettings,[key]:value}}),setGroup:groupState=>set({groupState}),equip:equippedCosmetic=>set({equippedCosmetic}),reset:()=>set(initial()),
}),{name:'pika-school-v1',version:1,storage:createJSONStorage(()=>localStorage),skipHydration:true}));
export function getProgress(subject:Subject,id:string){return useGameStore.getState()[subject==='english'?'englishProgress':'chineseProgress'][id]??initialProgress}
export const partnerLevel=(energy:number)=>1+Math.floor(energy/60);
