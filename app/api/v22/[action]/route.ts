import {NextRequest,NextResponse} from 'next/server';
import {timingSafeEqual,createHash} from 'node:crypto';
import {RequestError,fail,requireTrainer,rateLimit} from '@/lib/v2/server/auth';
import {database} from '@/lib/v2/server/db';
import {startLearning,learningAction} from '@/lib/v22/server/quests';
import {homeState,worldAction,labAction} from '@/lib/v22/server/world';
import {ensureV22,content} from '@/lib/v22/server/store';
import type {ModuleId,ContentRow} from '@/lib/v22/types';
export const runtime='nodejs';export const dynamic='force-dynamic';
export async function POST(req:NextRequest,{params}:{params:Promise<{action:string}>}){try{
 const origin=req.headers.get('origin');if(origin&&(process.env.APP_ORIGIN?origin!==process.env.APP_ORIGIN:new URL(origin).host!==req.headers.get('host')))fail('请求来源无效。',403);
 const raw=await req.text();if(raw.length>650000)fail('内容过长。',413);const b=JSON.parse(raw||'{}');if(!b||typeof b!=='object'||Array.isArray(b))fail('请求格式无效。');const {action}=await params;let result:unknown;
 if(action==='admin'){
 await rateLimit(req,'admin',100);const expected=process.env.CHLOE_ADMIN_KEY;const key=req.headers.get('x-chloe-admin')??'';const digest=(s:string)=>createHash('sha256').update(s).digest();if(!expected||!timingSafeEqual(digest(expected),digest(key)))fail('教师访问码不匹配。',403);await ensureV22();const db=await database();const packId=typeof b.packId==='string'&&b.packId.length<100?b.packId:'starter-language';
 if(b.kind==='list')result={content:await content(db,packId),trainers:(await db.query("SELECT id,name,data->'learningContext' AS context FROM v2_trainers ORDER BY name")).rows};
 else if(b.kind==='context'){if(typeof b.trainerId!=='string'||!b.context||typeof b.context.contentPackId!=='string')fail('学习背景无效。');const allowed=['school','yearGroup','term','curriculum','contentPackId'];const ctx=Object.fromEntries(allowed.map(k=>[k,typeof b.context[k]==='string'?b.context[k].slice(0,150):null]));await db.query("UPDATE v2_trainers SET data=jsonb_set(data,'{learningContext}',$1::jsonb) WHERE id=$2",[JSON.stringify(ctx),b.trainerId]);result={ok:true};}
 else if(b.kind==='state'){if(!['CURRENT_WEEK','RETEST_POOL','ARCHIVE','UPCOMING'].includes(b.state))fail('内容状态无效。');result=await db.transaction(async tx=>{const rows=await content(tx,packId);const row=rows.find(c=>c.id===b.id);if(!row)fail('没有这个单元。');for(const c of rows){if(c.id===row.id)c.state=b.state;else if(b.state==='CURRENT_WEEK'&&c.module===row.module&&c.state==='CURRENT_WEEK')c.state='ARCHIVE';await tx.query('UPDATE v22_content SET data=$1 WHERE id=$2 AND pack_id=$3',[JSON.stringify(c),c.id,packId])}return {content:await content(tx,packId)}});}
 else if(b.kind==='publish'){const c=b.content as ContentRow;if(!c||!['english','chinese','maths'].includes(c.module)||!/^[a-z0-9-]{3,100}$/.test(c.id)||!c.title||!Array.isArray(c.items)||!c.items.length||c.items.length>100||c.items.some(w=>typeof w.word!=='string'||!w.word.trim()||w.word.length>100||!Array.isArray(w.provenance)))fail('词库格式无效。');const clean:ContentRow={id:c.id,module:c.module,title:String(c.title).slice(0,100),packId,state:'UPCOMING',revision:Date.now(),items:c.items.map(w=>({...w,id:`${c.module}:${w.word}`,provenance:w.provenance}))};await db.query('INSERT INTO v22_content VALUES($1,$2,$3) ON CONFLICT(id,pack_id) DO UPDATE SET data=EXCLUDED.data',[clean.id,packId,JSON.stringify(clean)]);result={content:await content(db,packId)};}
 else fail('未知教师操作。');
 }else{const id=await requireTrainer(req);if(action==='home')result=await homeState(id);else if(action==='start'){if(!['english','chinese','maths'].includes(b.module)||!['full','quick','retest'].includes(b.mode))fail('请选择训练类型。');result=await startLearning(id,b.module as ModuleId,b.mode)}else if(action==='learn')result=await learningAction(id,b);else if(action==='world')result=await worldAction(id,b);else if(action==='lab')result=await labAction(id,b);else fail('未知入口。',404)}
 return NextResponse.json(result,{headers:{'Cache-Control':'no-store'}});
 }catch(e){if(e instanceof RequestError)return NextResponse.json({error:e.message},{status:e.status});console.error('V22',e instanceof Error?e.message:e);return NextResponse.json({error:'暂时无法保存，请重试。'},{status:503})}}
