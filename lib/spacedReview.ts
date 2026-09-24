import type { WordProgress, Result } from './types';
export const initialProgress:WordProgress={status:'NEW',lastSeen:null,nextReview:null,independentCorrect:0,promptedCorrect:0,incorrectCount:0,delayedStreak:0,lastDelayedDate:null};
export function localDate(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`}
export function addDays(date:string,days:number){const d=new Date(`${date}T12:00:00`);d.setDate(d.getDate()+days);return localDate(d)}
export function weekStart(date=localDate()){const d=new Date(`${date}T12:00:00`);d.setDate(d.getDate()-((d.getDay()+6)%7));return localDate(d)}
export function isDue(p:WordProgress,date=localDate()){return !!p.nextReview&&p.nextReview<=date}
export const defaultReviewSchedule={wrongDays:1,promptedDays:1,delayedDays:[2,4] as readonly number[],masteryStreak:3,surpriseDays:14};
export function updateReview(previous:WordProgress|undefined,result:Result,date=localDate(),retrieval=true,schedule=defaultReviewSchedule){
 const p={...(previous??initialProgress)}; const effective=result==='independent'&&!retrieval?'prompted':result;
 const delayed=effective==='independent'&&!!p.lastSeen&&p.lastSeen<date&&isDue(p,date)&&p.lastDelayedDate!==date;
 let mastered=false;
 if(effective==='incorrect'){p.incorrectCount++;p.delayedStreak=0;p.status='RETEST';p.nextReview=addDays(date,schedule.wrongDays)}
 else if(effective==='prompted'){p.promptedCorrect++;if(p.status==='NEW'||p.status==='MASTERED')p.status='TRAINING';p.delayedStreak=0;p.nextReview=addDays(date,schedule.promptedDays)}
 else{p.independentCorrect++;if(delayed){p.delayedStreak++;p.lastDelayedDate=date;mastered=p.delayedStreak>=schedule.masteryStreak&&p.status!=='MASTERED';p.status=p.delayedStreak>=schedule.masteryStreak?'MASTERED':'RETEST';p.nextReview=addDays(date,p.delayedStreak>=schedule.masteryStreak?schedule.surpriseDays:schedule.delayedDays[Math.min(p.delayedStreak-1,schedule.delayedDays.length-1)])}else if(!p.nextReview){p.status='TRAINING';p.nextReview=addDays(date,1)}}
 p.lastSeen=date;return {progress:p,delayed,mastered};
}
export function shuffle<T>(items:T[],random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function selectDailyWords<T extends {id:string;priority:string}>(items:T[],progress:Record<string,WordProgress>,count=5,date=localDate(),random=Math.random):T[]{
 const state=(w:T)=>progress[w.id]??initialProgress;
 const ordered=(a:T[])=>shuffle(a,random).sort((a,b)=>Number(b.priority==='HIGH')-Number(a.priority==='HIGH'));
 const due=ordered(items.filter(w=>state(w).status==='RETEST'&&isDue(state(w),date))).sort((a,b)=>(state(a).nextReview??'').localeCompare(state(b).nextReview??''));
 const training=ordered(items.filter(w=>state(w).status==='TRAINING'));
 const fresh=ordered(items.filter(w=>state(w).status==='NEW'));
 const mastered=shuffle(items.filter(w=>state(w).status==='MASTERED'),random);
 const selected:T[]=[];const take=(pool:T[],n:number)=>{for(const w of pool){if(n<=0||selected.length>=count)break;if(!selected.some(s=>s.id===w.id)){selected.push(w);n--}}};
 take(due,Math.round(count*.5));take(training,Math.max(1,Math.floor(count*.3)));take(fresh,Math.max(1,Math.floor(count*.2)));
 if(selected.length<count&&mastered.length&&random()<.1)take(mastered,1);
 take(due,count);take(training,count);take(fresh,count);take(mastered,count);
 take(ordered(items.filter(w=>state(w).status==='RETEST')),count);
 return selected;
}
export const statusLabels={NEW:'NEW',TRAINING:'TRAINING',RETEST:'GETTING STRONGER',MASTERED:'MASTERED'};
