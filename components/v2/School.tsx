'use client';
import {useEffect,useState,useRef} from 'react';
import {ArrowLeft,ArrowRight,BookOpen,Compass,Leaf,Settings,Users,Volume2,X,Check,KeyRound} from 'lucide-react';
import {enableV2Audio,setAudioScene,setAudioPreferences,partnerCue,stopV2Audio} from '@/lib/v2/audio-manager';
import {api} from '@/lib/v2/client';
import type {AccessState,Trainer} from '@/lib/v2/types';
import {partnersV2,partnerKeys,type PartnerKey,learningModules} from '@/lib/v2/registry';
import {Partner} from './Partner';
import {LearningQuest as Quest} from '@/components/v22/LearningQuest';
import {Home} from '@/components/v22/Home';
import type {LearningQuest as QuestData} from '@/lib/v22/types';
import {Modal} from '@/components/ui/Modal';
const blank:AccessState={access:false,profiles:[],trainer:null};
export function School(){
 const [state,setState]=useState<AccessState>(blank),[ready,setReady]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false),[screen,setScreen]=useState('entry'),[chosen,setChosen]=useState<PartnerKey|null>(null),[hatch,setHatch]=useState<'egg'|'light'|'born'>('egg'),[code,setCode]=useState(''),[name,setName]=useState(''),[pin,setPin]=useState(''),[profileId,setProfileId]=useState(''),[adventure,setAdventure]=useState(''),[settings,setSettings]=useState(false),[notice,setNotice]=useState(''),[reaction,setReaction]=useState(false);
 const [quest,setQuest]=useState<QuestData|null>(null);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const t=state.trainer;
 useEffect(()=>{window.scrollTo(0,0);setAudioScene(screen==='home'?'home':screen==='quest'?'training':'clearing')},[screen]);
 useEffect(()=>{if(t)setAudioPreferences(t.settings)},[t]);
 async function refresh(){const next=await api<AccessState>('session');setState(next);setScreen(next.trainer?(next.trainer.partner?'home':'clearing'):next.access?'profiles':'entry');setReady(true);return next}
 useEffect(()=>{void refresh().catch(e=>{setError(e.message);setReady(true)});if('serviceWorker' in navigator)void navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>void r.unregister()));return()=>{if(timer.current)clearTimeout(timer.current);stopV2Audio()}},[]);
 async function run(fn:()=>Promise<void>){if(busy)return;setBusy(true);setError('');try{await fn()}catch(e){setError(e instanceof Error?e.message:'请重试。')}finally{setBusy(false)}}
 async function submit(e:React.FormEvent){e.preventDefault();await run(async()=>{if(screen==='entry'){await api('invite',{code});await refresh();setCode('')}else if(screen==='new'){const r=await api<{trainer:Trainer;adventureCode:string}>('create',{name,pin});setAdventure(r.adventureCode);await refresh();setScreen('recovery-code');setPin('')}else if(screen==='recover'){await api('recover',{code,pin});await refresh();setCode('');setPin('')}else if(screen==='unlock'){await api('select',{id:profileId,pin});await refresh();setPin('')}})}
 async function choose(){if(!chosen)return;await run(async()=>{const r=await api<{trainer:Trainer}>('bond',{partner:chosen});setState(s=>({...s,trainer:r.trainer}));partnerCue(chosen,'hatch');setHatch('light');timer.current=setTimeout(()=>setHatch('born'),window.matchMedia('(prefers-reduced-motion: reduce)').matches?100:1600)})}
 function meet(){partnerCue(t!.partner!);setReaction(true);setNotice(partnersV2[t!.partner!].message);timer.current=setTimeout(()=>setReaction(false),1000)}
 const scene=screen==='home'||screen==='quest'?'home':'clearing';
 return <div className={`v2-world v2-${scene}`} onPointerDownCapture={enableV2Audio} onKeyDownCapture={enableV2Audio}><header className="v2-header"><a href="/home/" className="v2-brand"><Leaf aria-hidden="true"/><span>CHLOE SU SCHOOL<small>Learn · Explore · Grow · Together</small></span></a>{t&&<div className="v2-header-actions"><button onClick={()=>void run(async()=>{await api('switch',{});setChosen(null);setHatch('egg');await refresh()})} disabled={busy} aria-label="切换 Trainer"><Users/><span>{t.trainerName}</span></button><button aria-label="声音设置" onClick={()=>setSettings(true)}><Settings/></button></div>}</header>
 {!ready?<main className="v2-entry"><p role="status">正在打开学习世界…</p></main>:<>
 {['entry','new','recover','profiles','unlock','recovery-code'].includes(screen)&&<main className="v2-entry"><section className="v2-paper v2-entry-panel">
 <span className="v2-kicker">CHLOE SU SCHOOL</span>
 {screen==='profiles'?<><h1>Who’s learning today?</h1><p>今天，谁来一起探索？</p><div className="v2-profiles">{state.profiles.map(p=><button key={p.id} onClick={()=>{setProfileId(p.id);setName(p.trainerName);setScreen('unlock');setError('')}}><span>{p.trainerName.slice(0,1)}</span>{p.trainerName}<ArrowRight size={18}/></button>)}</div><button className="v2-button gold" onClick={()=>{setName('');setPin('');setScreen('new');setError('')}}>New Trainer · 新建档案 <ArrowRight size={18}/></button><button className="v2-text" onClick={()=>void run(async()=>{await api('logout',{});await refresh()})}>返回邀请入口</button></>:screen==='recovery-code'?<><KeyRound className="v2-emblem"/><h1>Your Adventure Code</h1><p>请和 Chloe 一起保存这张冒险码。换一台设备时，用它和 PIN 找回自己的伙伴与记录。</p><code className="v2-recovery">{adventure}</code><button className="v2-button gold" onClick={()=>{setAdventure('');setScreen('clearing')}}>已保存，进入 First Clearing <ArrowRight size={18}/></button></>:<form onSubmit={submit}>
 <h1>{screen==='entry'?'Your adventure begins.':screen==='new'?'What shall we call you?':screen==='recover'?'Welcome back.':`Hi, ${name}!`}</h1>
 <p>{screen==='entry'?'输入 Chloe 给你的邀请码，进入学习世界。':screen==='new'?'名字或昵称都可以。这是属于你的冒险档案。':screen==='recover'?'输入你的冒险码和 PIN，接着上次的旅程。':'输入你的 PIN，打开学习档案。'}</p>
 {(screen==='entry'||screen==='recover')&&<label>{screen==='entry'?'Invite Code · 邀请码':'Adventure Code · 冒险码'}<input autoComplete="off" required maxLength={screen==='entry'?100:40} value={code} onChange={e=>setCode(e.target.value)} placeholder={screen==='entry'?'你的邀请码':'XXXX-XXXX-…'}/></label>}
 {screen==='new'&&<label>Trainer name · 名字或昵称<input autoComplete="nickname" required maxLength={24} value={name} onChange={e=>setName(e.target.value)}/></label>}
 {screen!=='entry'&&<label>{screen==='new'?'Create a PIN · 设置 6 位数字':'Your PIN · 6 位数字'}<input type="password" inputMode="numeric" autoComplete={screen==='new'?'new-password':'current-password'} required pattern="[0-9]{6}" maxLength={6} value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,''))}/></label>}
 <button className="v2-button gold" disabled={busy}>{busy?'正在连接…':screen==='entry'?'Enter CHLOE SU SCHOOL':screen==='new'?'Create Trainer · 创建档案':'Continue · 继续'}<ArrowRight size={18}/></button>
 {screen==='entry'?<button type="button" className="v2-text" onClick={()=>{setScreen('recover');setCode('');setError('')}}>已有冒险码？找回我的档案</button>:<button type="button" className="v2-text" onClick={()=>{setScreen(state.access?'profiles':'entry');setPin('');setCode('');setError('')}}>返回</button>}
 </form>}
 {error&&<p className="v2-error" role="alert">{error}</p>}
 </section></main>}
 {screen==='clearing'&&<main className={`v2-clearing-stage ${chosen?'focused':''} ${hatch==='light'?'hatching':''}`}>
 {!chosen?<><div className="v2-clearing-title"><span className="v2-kicker">FIRST CLEARING</span><h1>Who would you like beside you?</h1><p>你想和谁一起出发？</p></div><div className="v2-eggs">{partnerKeys.map(id=><button key={id} className={`v2-egg-place ${id}`} onClick={()=>{setChosen(id);setError('')}} aria-label={`认识 ${partnersV2[id].name}`}><Partner id={id} stage="egg"/><span className="v2-egg-label"><strong>{partnersV2[id].name}</strong><small>{partnersV2[id].theme} · {partnersV2[id].zh}</small></span></button>)}</div><p className="v2-clearing-note">轻轻点一下，认识你的同行伙伴。</p></>:<section className="v2-focus">
 <div className={`v2-hatch-asset ${hatch}`}><Partner key={hatch==='born'?'partner':'egg'} id={chosen} stage={hatch==='born'?'lv1':'egg'}/></div>
 <div className="v2-focus-copy"><span className="v2-kicker">{hatch==='born'?'YOUR PARTNER':partnersV2[chosen].theme}</span><h1>{partnersV2[chosen].name}</h1><p>{hatch==='born'?`${t?.trainerName}，从今天起，一起学习、探索和成长。`:partnersV2[chosen].description}</p>
 {hatch==='born'?<><p className="v2-bond-date">结伴于 {new Date(t!.bondDate!).toLocaleDateString('zh-CN')}</p><button className="v2-button gold" onClick={()=>{setScreen('home');setChosen(null);setHatch('egg')}}>Enter Home · 回到树屋 <ArrowRight size={18}/></button></>:hatch==='light'?<p role="status">新的同行，正在开始…</p>:<><p className="v2-choice-note">选择后，这位 Partner 会一直与你同行。</p><div className="v2-row"><button className="v2-button ghost" disabled={busy} onClick={()=>setChosen(null)}><ArrowLeft size={18}/> 返回</button><button className="v2-button gold" disabled={busy} onClick={()=>void choose()}>{busy?'正在结伴…':'Choose · 确认结伴'}<ArrowRight size={18}/></button></div></>}{error&&<p role="alert">{error}</p>}</div>
 </section>}
 </main>}
 {screen==='quest'&&quest&&t&&<Quest key={quest.id} initial={quest} trainer={t} onTrainer={trainer=>setState(s=>({...s,trainer}))} onExit={()=>{setScreen('home');setQuest(null)}}/>}
 {screen==='home'&&t?.partner&&<Home trainer={t} onTrainer={trainer=>setState(s=>({...s,trainer}))} onQuest={q=>{setQuest(q);setScreen('quest')}}/>}
 </>}
 {settings&&t&&<AudioSettings trainer={t} onClose={()=>setSettings(false)} onSave={next=>setState(s=>({...s,trainer:next}))}/>}
 </div>
}
function AudioSettings({trainer,onClose,onSave}:{trainer:Trainer;onClose:()=>void;onSave:(t:Trainer)=>void}){const [s,setS]=useState(trainer.settings),[error,setError]=useState(''),[saving,setSaving]=useState(false);return <Modal title="声音设置" onClose={onClose}><div className="v2-settings"><p>轻一点，也可以安静一点。声音偏好会随你的档案保存。</p><label>Music · 音乐 {Math.round(s.music*100)}%<input aria-label="Music volume" type="range" min="0" max="1" step=".01" value={s.music} onChange={e=>setS({...s,music:Number(e.target.value)})}/></label><label>SFX · 音效 {Math.round(s.sfx*100)}%<input aria-label="SFX volume" type="range" min="0" max="1" step=".01" value={s.sfx} onChange={e=>setS({...s,sfx:Number(e.target.value)})}/></label><label><input type="checkbox" checked={s.mute} onChange={e=>setS({...s,mute:e.target.checked})}/> Mute All · 全部静音</label><button className="v2-button gold" disabled={saving} onClick={async()=>{setSaving(true);try{const r=await api<{trainer:Trainer}>('settings',s);onSave(r.trainer);onClose()}catch(e){setError((e as Error).message)}finally{setSaving(false)}}}>保存设置 <Check size={18}/></button><p role="status">{error}</p></div></Modal>}
