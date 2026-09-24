import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {NextRequest} from 'next/server';

test('V2: authenticated profiles, immutable bond, isolated server records, recovery and idempotent learning reward',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'chloe-v2-'));
 process.env.CHLOE_DATA_DIR=dir;process.env.CHLOE_INVITE_CODE='QA-INVITE-ONE';
 const {GET,POST}=await import('../app/api/v2/[action]/route');
 const {database}=await import('../lib/v2/server/db');
 let cookie='';
 async function call(action:string,body?:unknown){const req=new NextRequest(`http://localhost:3000/api/v2/${action}/`,{method:body===undefined?'GET':'POST',headers:{host:'localhost:3000',origin:'http://localhost:3000',cookie,...(body===undefined?{}:{'content-type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)});const r=body===undefined?await GET(req):await POST(req,{params:Promise.resolve({action})});const set=r.headers.get('set-cookie');if(set)cookie=set.split(';')[0];return {status:r.status,data:await r.json()};}
 try{
 assert.equal((await call('session')).data.access,false);
 assert.equal((await call('create',{name:'Test',pin:'123456'})).status,401);
 assert.equal((await call('invite',{code:'WRONG'})).status,403);
 assert.equal((await call('invite',{code:'QA-INVITE-ONE'})).status,200);
 const first=(await call('create',{name:'Same Name',pin:'246810'})).data;assert.ok(first.trainer.id);assert.equal(first.trainer.stage,'egg');
 const firstId=first.trainer.id,firstCode=first.adventureCode;
 const bonded=(await call('bond',{partner:'star'})).data.trainer;assert.equal(bonded.stage,'lv1');assert.ok(bonded.bondDate);
 assert.equal((await call('bond',{partner:'flame'})).status,409);
 assert.equal((await call('bond',{partner:'star'})).data.trainer.bondDate,bonded.bondDate);
 let q=(await call('quest',{mode:'quick'})).data.quest;assert.equal(q.targets.length,5);
 const writing='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==';
 const prepared=(await call('writing',{questId:q.id,index:0,writing})).data.quest;
 const reopenedPending=(await call('quest',{mode:'quick'})).data.quest;assert.equal(reopenedPending.pending.id,prepared.pending.id);assert.equal(reopenedPending.pending.writing,writing);
 const firstAttempt={questId:q.id,attemptId:prepared.pending.id,index:0,rating:'try-again',hint:0,writing};
 let saved=(await call('attempt',firstAttempt)).data;assert.equal(saved.quest.retried,true);assert.equal(saved.trainer.progress['english:'+q.targets[0].id].status,'RETEST');
 assert.equal((await call('attempt',firstAttempt)).data.trainer.version,saved.trainer.version);
 const retryPrepared=(await call('writing',{questId:q.id,index:0,writing})).data.quest;
 saved=(await call('attempt',{...firstAttempt,attemptId:retryPrepared.pending.id,rating:'got-it'})).data;assert.equal(saved.trainer.progress['english:'+q.targets[0].id].promptedCorrect,1);assert.equal(saved.trainer.progress['english:'+q.targets[0].id].independentCorrect,0);
 async function answer(questId:string,index:number){const pending=(await call('writing',{questId,index,writing})).data.quest.pending;return (await call('attempt',{questId,attemptId:pending.id,index,rating:'got-it',hint:0,writing})).data;}
 for(let i=1;i<5;i++)saved=await answer(q.id,i);
 assert.equal(saved.quest.done,true);assert.equal(saved.trainer.world.mapUnlocked,false,'quick never earns full reward');
 q=(await call('quest',{mode:'full'})).data.quest;assert.equal(q.targets.length,10);
 await call('hint',{questId:q.id,index:0,level:2});
 const resumed=(await call('quest',{mode:'full'})).data.quest;assert.equal(resumed.supportLevel,2,'support persists when reopening a quest');
 for(let i=0;i<10;i++)saved=await answer(q.id,i);
 assert.ok(saved.trainer.progress['english:'+q.targets[0].id].promptedCorrect>=1);
 assert.equal(saved.quest.done,true);assert.equal(saved.trainer.world.mapUnlocked,true);
 const expected=saved.trainer.progress;
 assert.equal(saved.trainer.learningContext.school,null);assert.equal(saved.trainer.learningContext.contentPackId,'starter-language');
 await call('switch',{});assert.equal((await call('session')).data.trainer,null);
 const second=(await call('create',{name:'Same Name',pin:'135790'})).data;assert.notEqual(second.trainer.id,firstId);assert.deepEqual(second.trainer.progress,{});assert.equal(second.trainer.partner,null);
 assert.equal((await call('select',{id:firstId,pin:'000000'})).status,403);
 assert.equal((await call('select',{id:firstId,pin:'246810'})).status,200);
 assert.deepEqual((await call('session')).data.trainer.progress,expected);
 cookie='';assert.equal((await call('recover',{code:firstCode,pin:'246810'})).status,200);
 assert.equal((await call('session')).data.trainer.partner,'star');assert.equal((await call('session')).data.trainer.world.mapUnlocked,true);
 const contentDB=await database();
 const otherContext={school:'Test School B',yearGroup:'Year B',term:'Term B',curriculum:'Curriculum B',contentPackId:'test-pack-b'};
 await contentDB.query("UPDATE v2_trainers SET data=jsonb_set(data,'{learningContext}',$1::jsonb) WHERE id=$2",[JSON.stringify(otherContext),second.trainer.id]);
 await contentDB.query('INSERT INTO v2_content(id,module,status,data,pack_id) VALUES($1,$2,$3,$4,$5)',['other-week','english','published',JSON.stringify(Array.from({length:10},(_,i)=>({id:'other-'+i,word:'example',pattern:'',priority:'NORMAL'}))),'test-pack-b']);
 await call('select',{id:second.trainer.id,pin:'135790'});await call('bond',{partner:'root'});
 const otherQuest=(await call('quest',{mode:'full'})).data.quest;assert.equal(otherQuest.contentId,'other-week');assert.ok(otherQuest.targets.every((w:{id:string})=>w.id.startsWith('other-')));
 assert.deepEqual((await call('session')).data.trainer.learningContext,otherContext);
 process.env.CHLOE_INVITE_CODE='QA-INVITE-TWO';await call('invite',{code:'QA-INVITE-TWO'});assert.deepEqual((await call('session')).data.profiles,[]);
 assert.equal((await call('select',{id:firstId,pin:'246810'})).status,403);
 const db=await database();const attempts=(await db.query<{count:string}>('SELECT COUNT(*) AS count FROM v2_attempts WHERE trainer_id=$1',[firstId])).rows[0];assert.equal(Number(attempts.count),16);
 await db.query('UPDATE v2_content SET status=$1',['archived']);assert.equal(Number((await db.query<{count:string}>('SELECT COUNT(*) AS count FROM v2_attempts WHERE trainer_id=$1',[firstId])).rows[0].count),16);
 }finally{const db=await database();await db.close();await rm(dir,{recursive:true,force:true});}
});
