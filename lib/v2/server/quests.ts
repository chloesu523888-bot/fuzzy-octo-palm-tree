import {defaultSchoolContext,starterPack} from '../context';
import {randomUUID} from 'node:crypto';
import {englishWords} from '@/data/englishWords';
import {selectDailyWords,updateReview} from '@/lib/spacedReview';
import type {Trainer} from '../types';
import {database} from './db';
import {fail,uuid} from './auth';
export interface QuestTarget {id:string;word:string;pattern:string;priority:string;}
export interface Quest {id:string;module:string;mode:'full'|'quick';contentId:string;targets:QuestTarget[];index:number;done:boolean;retried:boolean;startedAt:string;completedAt:string|null;supportLevel?:number;pending?:{id:string;writing:string;hintLevel:number}|null;}
const dateToday=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export async function startQuest(trainerId:string,mode:'full'|'quick'){
 const db=await database();return db.transaction(async tx=>{
 const trainer=(await tx.query<{data:Trainer}>('SELECT data FROM v2_trainers WHERE id=$1 FOR UPDATE',[trainerId])).rows[0].data;if(!trainer.partner)fail('先与 Partner 结伴，再开始学习。');
 const active=(await tx.query<{data:Quest}>("SELECT data FROM v2_quests WHERE trainer_id=$1 AND data->>'done'='false' ORDER BY created_at LIMIT 1",[trainerId])).rows[0];if(active)return active.data;
 const content=(await tx.query<{id:string;data:QuestTarget[]}>('SELECT id,data FROM v2_content WHERE module=$1 AND status=$2 AND pack_id=$3 ORDER BY published_at DESC LIMIT 1',['english','published',(trainer.learningContext??defaultSchoolContext()).contentPackId])).rows[0];
 const progress=Object.fromEntries(Object.entries(trainer.progress).filter(([key])=>key.startsWith('english:')).map(([key,value])=>[key.slice(8),value]));
 if(!content||content.data.length<(mode==='full'?10:5))fail('这个内容包还没有足够的已发布英文目标。请联系 Chloe。',409);
 const quest:Quest={id:randomUUID(),module:'english',mode,contentId:content.id,targets:selectDailyWords(content.data,progress,mode==='full'?10:5,dateToday()),index:0,done:false,retried:false,startedAt:new Date().toISOString(),completedAt:null};
 await tx.query('INSERT INTO v2_quests(id,trainer_id,data) VALUES($1,$2,$3)',[quest.id,trainerId,JSON.stringify(quest)]);return quest;
 });
}
export async function seedContent(){const db=await database();await db.query('INSERT INTO v2_content(id,module,status,data,pack_id) VALUES($1,$2,$3,$4,$5) ON CONFLICT(id) DO NOTHING',['english-v1-seed-v1','english','published',JSON.stringify(englishWords.map(({id,word,pattern,priority})=>({id,word,pattern,priority}))),starterPack.id])}
export async function saveAttempt(trainerId:string,b:Record<string,unknown>){
 const questId=uuid(b.questId),attemptId=uuid(b.attemptId);const index=b.index,rating=b.rating,hint=b.hint;
 if(typeof index!=='number'||!Number.isInteger(index)||!['got-it','almost','try-again'].includes(String(rating))||typeof hint!=='number'||![0,1,2,3].includes(hint)||typeof b.writing!=='string'||b.writing.length>600000||!/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(b.writing))fail('这次书写还未完整提交，请重试。');
 const db=await database();return db.transaction(async tx=>{
 const trainer=(await tx.query<{data:Trainer}>('SELECT data FROM v2_trainers WHERE id=$1 FOR UPDATE',[trainerId])).rows[0].data;
 const row=(await tx.query<{data:Quest}>('SELECT data FROM v2_quests WHERE id=$1 AND trainer_id=$2 FOR UPDATE',[questId,trainerId])).rows[0];if(!row)fail('找不到这次练习。',404);const quest=row.data;
 const prior=(await tx.query('SELECT id FROM v2_attempts WHERE id=$1 AND trainer_id=$2',[attemptId,trainerId])).rows[0];if(prior)return {trainer,quest};
 if(quest.done||quest.index!==index)fail('练习进度已更新，请返回首页重新打开。',409);
 if(!quest.pending||quest.pending.id!==attemptId)fail('请先提交当前书写，再进行自查。',409);
 const target=quest.targets[quest.index];const support=Math.max(hint as number,quest.pending.hintLevel,quest.retried?3:0);const result=rating==='try-again'?'incorrect':'prompted';
 const previous=trainer.progress[`english:${target.id}`];const review=updateReview(previous,result,dateToday(),true);
 trainer.progress[`english:${target.id}`]=review.progress;
 const evidence={questId,contentId:quest.contentId,target:{...target},index,result,selfRating:rating,hintLevel:support,retried:quest.retried,selfCorrected:quest.retried&&rating==='got-it',delayed:review.delayed,mastered:review.mastered,writing:quest.pending.writing,assessor:'child-self-check',occurredAt:new Date().toISOString()};
 await tx.query('INSERT INTO v2_attempts(id,trainer_id,data) VALUES($1,$2,$3)',[attemptId,trainerId,JSON.stringify(evidence)]);
 quest.pending=null;
 if(rating==='try-again'){quest.retried=true;quest.supportLevel=3;}else{quest.index++;quest.retried=false;quest.supportLevel=0;quest.done=quest.index===quest.targets.length;}
 if(quest.done){quest.completedAt=new Date().toISOString();if(quest.mode==='full')trainer.world.mapUnlocked=true;}
 trainer.version++;
 await tx.query('UPDATE v2_trainers SET data=$1 WHERE id=$2',[JSON.stringify(trainer),trainerId]);await tx.query('UPDATE v2_quests SET data=$1 WHERE id=$2',[JSON.stringify(quest),questId]);return {trainer,quest};
 });
}
export async function prepareWriting(trainerId:string,b:Record<string,unknown>){
 const db=await database(),id=uuid(b.questId);return db.transaction(async tx=>{
 const row=(await tx.query<{data:Quest}>('SELECT data FROM v2_quests WHERE id=$1 AND trainer_id=$2 FOR UPDATE',[id,trainerId])).rows[0];if(!row)fail('找不到这次练习。',404);const q=row.data;
 if(q.done||q.index!==b.index)fail('练习进度已更新，请重新打开。',409);
 if(b.kind==='hint'){if(![1,2,3].includes(Number(b.level))||q.pending)fail('当前不能更改提示。');q.supportLevel=Math.max(q.supportLevel??0,Number(b.level));}
 else {if(typeof b.writing!=='string'||b.writing.length>600000||!/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(b.writing))fail('书写内容无效。');if(!q.pending)q.pending={id:randomUUID(),writing:b.writing as string,hintLevel:Math.max(q.supportLevel??0,q.retried?3:0)};}
 await tx.query('UPDATE v2_quests SET data=$1 WHERE id=$2',[JSON.stringify(q),id]);return {quest:q};
 });
}
