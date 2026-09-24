import {randomUUID} from 'node:crypto';
import {database} from '@/lib/v2/server/db';
import {fail,uuid} from '@/lib/v2/server/auth';
import {dialogue,type Trigger} from '../personality';
import {objectiveCheck,errorAnalysis,retrievalEvidence,runRounds} from '../learning';
import {ensureV22,load,persist,content,award,remember,today} from './store';
import type {LearningQuest,ModuleId,Target} from '../types';
export async function startLearning(id:string,module:ModuleId,mode:'full'|'quick'|'retest'){
 await ensureV22();const db=await database();return db.transaction(async tx=>{const {t,a}=await load(tx,id);if(!t.partner)fail('先与伙伴结伴。');const active=(await tx.query<{data:LearningQuest}>("SELECT data FROM v22_learning WHERE trainer_id=$1 AND data->>'module'=$2 AND data->>'done'='false' ORDER BY created_at LIMIT 1",[id,module])).rows[0];if(active)return {quest:active.data,trainer:t,adventure:a};
 const rows=await content(tx,t.learningContext.contentPackId);const bank=rows.find(c=>c.module===module&&c.state==='CURRENT_WEEK');if(!bank)fail('老师尚未设置这个内容包的当前学习单元。',409);let targets:Target[]=bank.items;
 if(mode==='retest'){const pool=rows.filter(c=>c.module===module&&c.state!=='UPCOMING').flatMap(c=>c.items);const importedRetest=new Set(rows.filter(c=>c.module===module&&c.state==='RETEST_POOL').flatMap(c=>c.items.map(w=>w.id)));const map=new Map<string,Target>();pool.forEach(w=>{const prev=map.get(w.id);if(prev)prev.provenance=[...new Set([...prev.provenance,...w.provenance])];else map.set(w.id,{...w,provenance:[...w.provenance]})});targets=[...map.values()].filter(w=>{const p=t.progress[`v22:${w.id}`];return p?!!p.nextReview&&p.nextReview<=today():importedRetest.has(w.id)}).sort((x,y)=>(t.progress[`v22:${x.id}`]?.nextReview??'9999').localeCompare(t.progress[`v22:${y.id}`]?.nextReview??'9999')).slice(0,module==='chinese'?8:5);if(!targets.length)fail('今天没有到期复测，导入复测池也已检查。之后会按间隔安排。',409)}else if(mode==='quick')targets=targets.slice(0,5);
 if(!targets.length)fail('这个单元还没有学习内容。',409);
 const q:LearningQuest={id:randomUUID(),schema:22,module,mode,contentId:bank.id,contentTitle:bank.title,targets:JSON.parse(JSON.stringify(targets)),index:0,done:false,startedAt:new Date().toISOString(),phase:'recall',support:0,retries:0,streak:0,run:{status:mode==='full'&&module!=='maths'?'waiting':'complete',index:0,rounds:module!=='maths'?runRounds(targets,module):[],choices:0,correct:0}};
 const line=dialogue(t.partner,'QUEST_START',a);q.partnerLine=line;await tx.query('INSERT INTO v22_learning(id,trainer_id,data) VALUES($1,$2,$3)',[q.id,id,JSON.stringify(q)]);await persist(tx,t,a);return {quest:q,trainer:t,adventure:a,line};});
}
export async function learningAction(id:string,b:Record<string,unknown>){await ensureV22();const requestId=uuid(b.requestId),questId=uuid(b.questId);const db=await database();return db.transaction(async tx=>{
 const {t,a}=await load(tx,id);const duplicate=(await tx.query<{response:unknown}>('SELECT response FROM v22_requests WHERE trainer_id=$1 AND request_id=$2',[id,requestId])).rows[0];if(duplicate)return duplicate.response;
 const q=(await tx.query<{data:LearningQuest}>('SELECT data FROM v22_learning WHERE id=$1 AND trainer_id=$2 FOR UPDATE',[questId,id])).rows[0]?.data;if(!q||q.done)fail('这次练习已结束，请回树屋重新打开。',409);if(q.index!==b.index)fail('进度已变化，请重新打开练习。',409);
 let event:Trigger|undefined,line='',notice='';const word=q.targets[q.index];const isBreak=q.run.status!=='complete'&&q.index>=Math.ceil(q.targets.length/2);
 const evidence=async(data:Record<string,unknown>)=>tx.query('INSERT INTO v22_evidence VALUES($1,$2,$3,$4,DEFAULT)',[randomUUID(),id,q.id,JSON.stringify({contentId:q.contentId,target:word,index:q.index,at:new Date().toISOString(),...data})]);
 if(b.kind==='run-start'||b.kind==='run-choice'||b.kind==='run-finish'||b.kind==='run-tick'){
  if(!isBreak)fail('雪道会在完整训练的中途开放。',409);
  if(b.kind==='run-start'){if(q.run.status==='waiting'){q.run.status='active';q.run.startedAt=new Date().toISOString();q.run.activeMs=0;}q.run.lastTick=new Date().toISOString();event='MIDPOINT';}
  else if(b.kind==='run-tick'){if(q.run.status!=='active')fail('雪道尚未开始。');q.run.activeMs=(q.run.activeMs??0)+Math.min(5000,Math.max(0,Date.now()-new Date(q.run.lastTick??new Date().toISOString()).getTime()));q.run.lastTick=new Date().toISOString();}
  else if(b.kind==='run-choice'){if(q.run.status!=='active'||b.round!==q.run.index||q.run.index>=q.run.rounds.length)fail('请等待当前雪道题目。',409);const r=q.run.rounds[q.run.index];if(!r.options.includes(String(b.answer)))fail('请选择一条雪道。');const correct=b.answer===r.answer;q.run.choices++;if(correct){q.run.correct++;q.run.index++;notice='走通了，继续滑行。'}else {notice='慢一点，再看看这段线索。';event='FIRST_ERROR';}await evidence({kind:'PARTNER_RUN',answer:b.answer,correct,masteryEligible:false,round:q.run.index});}
  else {const active=(q.run.activeMs??0)+Math.min(5000,Math.max(0,Date.now()-new Date(q.run.lastTick??new Date().toISOString()).getTime()));if(q.run.index<q.run.rounds.length||active<45000)fail('再滑一小段，完成雪道上的线索。',409);q.run.status='complete';award(a,`run:${today()}`,2,'Partner Run');remember(a,'run');event='RETURN_AFTER_BREAK';}
 }else{
 if(isBreak)fail('先完成中途的 Partner Run。',409);
 if(b.kind==='hint'){if(q.phase!=='recall')fail('这一轮已提交答案。',409);if(![1,2,3].includes(Number(b.level)))fail('提示无效。');q.support=Math.max(q.support,Number(b.level));event='HINT_USED';}
 else if(b.kind==='answer'){
  if(q.phase!=='recall'||typeof b.answer!=='string'||b.answer.length>200)fail('请先完成当前步骤。',409);if(word.reasoning&&(typeof b.explanation!=='string'||b.explanation.trim().length<3))fail('请留下你采用的方法或证据。');
  const correct=objectiveCheck(b.answer,word,q.module),independent=correct&&q.support===0&&q.retries===0;const review=retrievalEvidence(t.progress[`v22:${word.id}`],correct,q.support,q.retries,today());t.progress[`v22:${word.id}`]=review.progress;
  event=correct?(q.retries>0&&q.support===0?'SELF_CORRECTION':review.delayed?'RETEST_SUCCESS':q.streak>=2?'CORRECT_STREAK':independent?'NO_HINT_SUCCESS':'FIRST_CORRECT'):q.retries>0?'REPEATED_ERROR':'FIRST_ERROR';
  q.objective={correct,independent,delayed:review.delayed,mastered:review.mastered,expected:word.word,answer:b.answer,errorType:correct?'':errorAnalysis(b.answer,word.word,q.module),event,line:''};
  await evidence({kind:q.module==='english'?'RECALL_INPUT':q.module==='chinese'?'WORD_RETRIEVAL':'MATHS_OBJECTIVE',answer:b.answer,correct,independent,errorAnalysis:correct?null:errorAnalysis(b.answer,word.word,q.module),support:q.support,retry:q.retries,delayed:review.delayed,mastered:review.mastered,assessor:'server-exact-answer',scope:q.module==='chinese'?'typed-lexical-retrieval-not-handwriting':'objective-retrieval',explanation:b.explanation??null,explanationAssessor:'unreviewed',dimensions:word.dimensions??[]});
  if(correct){q.phase='writing';q.streak++;if(q.retries>0&&q.support===0){remember(a,'correction',word.word);award(a,`correction:${today()}`,1,'有证据的修正')}if(review.delayed){remember(a,'retest',word.word);if(review.mastered)award(a,`mastery:${word.id}`,3,'稳定复测里程碑')}}else{q.retries++;q.streak=0}
 }
 else if(b.kind==='writing'){if(q.phase!=='writing'||q.module==='maths'||typeof b.writing!=='string'||b.writing.length>600000||!/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(b.writing))fail('请提交完整书写。');q.writing=b.writing;q.phase='self-check';}
 else if(b.kind==='self-check'||b.kind==='math-next'){
  if(q.module==='maths'?q.phase!=='writing':q.phase!=='self-check')fail('请先完成提取与书写。',409);if(q.module!=='maths'&&!['got-it','almost','try-again'].includes(String(b.rating)))fail('请选择自查结果。');
  await evidence({kind:q.module==='maths'?'MATHS_REFLECTION':'HANDWRITE_SELF_CHECK',writing:q.writing??null,selfRating:b.rating??'checked',assessor:'child-self-check',masteryEligible:false});
  if(b.rating==='try-again'){q.phase='writing';q.writing=undefined;notice='再写一次，只记录书写自查。';}
  else {q.index++;q.phase='recall';q.support=0;q.retries=0;q.writing=undefined;q.objective=undefined;q.done=q.index===q.targets.length;
   if(q.done){if(q.mode==='full'){t.world.mapUnlocked=true;a.fullQuests++;remember(a,'full',q.contentTitle);award(a,`full:${today()}:${q.contentId}`,8,'Full Quest');event='FULL_QUEST_COMPLETE'}else notice='短训练已记录，不计作 Full Quest。';if(process.env.CHLOE_TRAVEL_PREVIEW==='true')remember(a,'travel',q.contentTitle)}else if(q.run.status==='waiting'&&q.index>=Math.ceil(q.targets.length/2))event='MIDPOINT';
  }
 }else fail('未知学习步骤。');
 }
 if(event&&t.partner){line=dialogue(t.partner,event,a,String(b.kind).startsWith('run-')?undefined:word.word);q.partnerLine=line;if(q.objective)q.objective.line=line;}
 t.version++;await persist(tx,t,a);await tx.query('UPDATE v22_learning SET data=$1 WHERE id=$2',[JSON.stringify(q),q.id]);const result={quest:q,trainer:t,adventure:a,line,event,notice};await tx.query('INSERT INTO v22_requests VALUES($1,$2,$3)',[id,requestId,JSON.stringify(result)]);return result;
});}
