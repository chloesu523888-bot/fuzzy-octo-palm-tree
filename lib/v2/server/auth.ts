import {randomBytes,randomUUID,createHash,scryptSync,timingSafeEqual} from 'node:crypto';
import type {NextRequest} from 'next/server';
import {database,type Query} from './db';
import type {Trainer,AccessState} from '../types';
export const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
export class RequestError extends Error{constructor(message:string,public status=400){super(message)}}
export function fail(message:string,status=400):never {throw new RequestError(message,status)}
export function pinHash(pin:string){const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(pin,salt,32).toString('hex')}
export function pinMatches(pin:string,encoded:string){const [salt,h]=encoded.split(':');return timingSafeEqual(scryptSync(pin,salt,32),Buffer.from(h,'hex'))}
export function stringField(v:unknown,min:number,max:number){if(typeof v!=='string'||v.trim().length<min||v.trim().length>max)fail('请检查填写的内容。');return (v as string).trim()}
export const uuid=(v:unknown)=>{if(typeof v!=='string'||! /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(v))fail('档案编号无效。');return v as string};
export const cookieName='chloe-session';
export async function session(req:NextRequest){const db=await database();const token=req.cookies.get(cookieName)?.value;if(!token)return null;return (await db.query<{access_id:string;trainer_id:string|null}>('SELECT access_id, trainer_id FROM v2_sessions WHERE token_hash=$1 AND expires_at>NOW()',[hash(token)])).rows[0]??null}
export async function createSession(db:Query,accessId:string,trainerId:string|null){const token=randomBytes(32).toString('hex');await db.query("INSERT INTO v2_sessions VALUES ($1,$2,$3,NOW()+INTERVAL '30 days')",[hash(token),accessId,trainerId]);return token}
export async function accessState(req:NextRequest):Promise<AccessState>{const s=await session(req);if(!s)return{access:false,profiles:[],trainer:null};const db=await database();const profiles=(await db.query<{id:string;trainerName:string}>('SELECT id,name AS "trainerName" FROM v2_trainers WHERE access_id=$1 ORDER BY id',[s.access_id])).rows;const trainer=s.trainer_id?(await db.query<{data:Trainer}>('SELECT data FROM v2_trainers WHERE id=$1 AND access_id=$2',[s.trainer_id,s.access_id])).rows[0]?.data??null:null;return {access:true,profiles,trainer}}
export async function requireTrainer(req:NextRequest){const s=await session(req);if(!s?.trainer_id)fail('请先打开你的 Trainer 档案。',401);return s!.trainer_id!}
export async function rateLimit(req:NextRequest,scope:string,limit=20){const db=await database();const address=process.env.TRUST_PROXY==='true'?(req.headers.get('x-forwarded-for')?.split(',')[0]??'unknown'):'local';const key=hash(scope+address);const r=await db.query<{count:number}>(`INSERT INTO v2_limits VALUES($1,1,NOW()+INTERVAL '15 minutes') ON CONFLICT(key) DO UPDATE SET count=CASE WHEN v2_limits.expires_at<NOW() THEN 1 ELSE v2_limits.count+1 END, expires_at=CASE WHEN v2_limits.expires_at<NOW() THEN NOW()+INTERVAL '15 minutes' ELSE v2_limits.expires_at END RETURNING count`,[key]);if(r.rows[0].count>limit)fail('尝试次数较多，请稍后再试。',429)}
export async function seedInvite(){const code=process.env.CHLOE_INVITE_CODE;if(!code)fail('邀请入口尚未配置，请联系 Chloe。',503);const db=await database();await db.query('INSERT INTO v2_access VALUES($1,$2) ON CONFLICT(code_hash) DO NOTHING',[randomUUID(),hash(code!.trim().toUpperCase())])}
