import {database,type Query} from '@/lib/v2/server/db';
import {dictationBanks} from '@/data/v22/dictation';
import {mathsBlocks} from '@/data/v22/curriculum';
import {memoryLabels} from '@/data/v22/world';
import type {Adventure,ContentRow} from '../types';
import type {Trainer} from '@/lib/v2/types';
const globals=globalThis as typeof globalThis&{v22Ready?:Promise<void>};
export async function ensureV22(){await (globals.v22Ready??=(async()=>{const db=await database();for(const sql of [
 'CREATE TABLE IF NOT EXISTS v22_content (id TEXT NOT NULL, pack_id TEXT NOT NULL, data JSONB NOT NULL, PRIMARY KEY(id,pack_id))',
 'CREATE TABLE IF NOT EXISTS v22_learning (id UUID PRIMARY KEY,trainer_id UUID NOT NULL REFERENCES v2_trainers(id),data JSONB NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())',
 'CREATE TABLE IF NOT EXISTS v22_evidence (id UUID PRIMARY KEY,trainer_id UUID NOT NULL REFERENCES v2_trainers(id),quest_id UUID,data JSONB NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())',
 'CREATE TABLE IF NOT EXISTS v22_adventure (trainer_id UUID PRIMARY KEY REFERENCES v2_trainers(id),data JSONB NOT NULL)',
 'CREATE TABLE IF NOT EXISTS v22_requests (trainer_id UUID NOT NULL,request_id UUID NOT NULL,response JSONB NOT NULL,PRIMARY KEY(trainer_id,request_id))',
 'CREATE TABLE IF NOT EXISTS v22_labs (id UUID PRIMARY KEY,trainer_id UUID NOT NULL REFERENCES v2_trainers(id),data JSONB NOT NULL)'
 ])await db.query(sql);
 for(const b of [...dictationBanks,...mathsBlocks.map(b=>({...b,module:'maths' as const}))]){const row:ContentRow={...b,packId:'starter-language',revision:1,state:('week' in b&&b.week===1)?'CURRENT_WEEK':b.state};await db.query('INSERT INTO v22_content VALUES($1,$2,$3) ON CONFLICT DO NOTHING',[row.id,row.packId,JSON.stringify(row)])}
})());}
export function newAdventure():Adventure{return {coins:0,ledger:[],memories:[],treats:{'glow-berry':1,'cloud-biscuit':1,'moon-slice':1},accessories:[],equipped:null,chapters:0,discovery:[],dialogueHistory:[],fullQuests:0,careRequests:[]}}
export function remember(a:Adventure,id:string,detail?:string,at=new Date().toISOString()){if(!a.memories.some(m=>m.id===id))a.memories.push({id,title:memoryLabels[id]??id,at,detail})}
export function award(a:Adventure,key:string,amount:number,reason:string){if(a.ledger.some(e=>e.key===key))return false;a.coins+=amount;a.ledger.push({key,amount,reason,at:new Date().toISOString()});return true}
export async function load(tx:Query,id:string){const t=(await tx.query<{data:Trainer}>('SELECT data FROM v2_trainers WHERE id=$1 FOR UPDATE',[id])).rows[0].data;const row=(await tx.query<{data:Adventure}>('SELECT data FROM v22_adventure WHERE trainer_id=$1',[id])).rows[0];const a=row?.data??newAdventure();if(t.partner)remember(a,'bond',t.partner.toUpperCase(),t.bondDate??undefined);return {t,a}}
export async function persist(tx:Query,t:Trainer,a:Adventure){await tx.query('UPDATE v2_trainers SET data=$1 WHERE id=$2',[JSON.stringify(t),t.id]);await tx.query('INSERT INTO v22_adventure VALUES($1,$2) ON CONFLICT(trainer_id) DO UPDATE SET data=EXCLUDED.data',[t.id,JSON.stringify(a)])}
export async function content(tx:Query,packId:string){return (await tx.query<{data:ContentRow}>('SELECT data FROM v22_content WHERE pack_id=$1 ORDER BY id',[packId])).rows.map(r=>r.data)}
export const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
