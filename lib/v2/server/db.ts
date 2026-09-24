import {defaultSchoolContext} from '../context';
import {PGlite} from '@electric-sql/pglite';
import {Pool} from 'pg';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';
export interface Query {query<T=Record<string,unknown>>(sql:string,params?:unknown[]):Promise<{rows:T[]}>}
interface Database extends Query {close:()=>Promise<void>;transaction<T>(fn:(tx:Query)=>Promise<T>):Promise<T>}
const globalDB=globalThis as typeof globalThis & {chloeDB?:Promise<Database>};
export function database(){return globalDB.chloeDB??=(async()=>{
 let db:Database;
 if(process.env.DATABASE_URL){const pool=new Pool({connectionString:process.env.DATABASE_URL,max:5});db={close:()=>pool.end(),query:async <T>(s:string,p?:unknown[])=>({rows:(await pool.query(s,p)).rows as T[]}),transaction:async fn=>{const c=await pool.connect();try{await c.query('BEGIN');const r=await fn(c);await c.query('COMMIT');return r}catch(e){await c.query('ROLLBACK');throw e}finally{c.release()}}};}
 else {if(process.env.NODE_ENV==='production'&&!process.env.ALLOW_LOCAL_DATABASE)throw new Error('DATABASE_URL is required for deployment');const dir=process.env.CHLOE_DATA_DIR??path.join(process.cwd(),'.data','v2-postgres');await mkdir(dir,{recursive:true});const local=new PGlite(dir);await local.waitReady;db={close:()=>local.close(),query:(s,p)=>local.query(s,p),transaction:fn=>local.transaction(tx=>fn(tx))};}
 const schema=`CREATE TABLE IF NOT EXISTS v2_access (id UUID PRIMARY KEY, code_hash TEXT UNIQUE NOT NULL);
 CREATE TABLE IF NOT EXISTS v2_trainers (id UUID PRIMARY KEY, access_id UUID NOT NULL REFERENCES v2_access(id), name TEXT NOT NULL, pin_hash TEXT NOT NULL, recovery_hash TEXT UNIQUE NOT NULL, data JSONB NOT NULL);
 CREATE TABLE IF NOT EXISTS v2_sessions (token_hash TEXT PRIMARY KEY, access_id UUID NOT NULL REFERENCES v2_access(id), trainer_id UUID REFERENCES v2_trainers(id), expires_at TIMESTAMPTZ NOT NULL);
 CREATE TABLE IF NOT EXISTS v2_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at TIMESTAMPTZ NOT NULL);
 CREATE TABLE IF NOT EXISTS v2_content (id TEXT PRIMARY KEY, module TEXT NOT NULL, status TEXT NOT NULL, data JSONB NOT NULL, published_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
 CREATE TABLE IF NOT EXISTS v2_quests (id UUID PRIMARY KEY, trainer_id UUID NOT NULL REFERENCES v2_trainers(id), data JSONB NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
 CREATE TABLE IF NOT EXISTS v2_attempts (id UUID PRIMARY KEY, trainer_id UUID NOT NULL REFERENCES v2_trainers(id), data JSONB NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());`;
 for(const statement of schema.split(';').filter(s=>s.trim()))await db.query(statement);
 await db.query("ALTER TABLE v2_content ADD COLUMN IF NOT EXISTS pack_id TEXT NOT NULL DEFAULT 'starter-language'");
 await db.query("UPDATE v2_trainers SET data=jsonb_set(data,'{learningContext}',$1::jsonb) WHERE NOT(data ? 'learningContext')",[JSON.stringify(defaultSchoolContext())]);
 return db;
 })()}
