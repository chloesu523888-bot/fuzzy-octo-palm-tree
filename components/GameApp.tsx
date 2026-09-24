'use client';
import {useEffect,useState,Suspense} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {AnimatePresence,motion,MotionConfig} from 'framer-motion';
import {Compass,Home,Tent,Map,BookOpen,Users,TrendingUp,Settings as SettingsIcon,Leaf,Lock,WifiOff,ArrowRight} from 'lucide-react';
import {useGameStore,partnerLevel} from '@/store/useGameStore';
import {hashPin} from '@/lib/storage';
import {initializeAudio} from '@/lib/audio';
import {Welcome} from './Welcome';
import {Settings} from './Settings';
import {Character} from './characters/Character';
import {HomePage} from './pages/HomePage';
import {TrainingPage} from './pages/TrainingPage';
import {ExplorePage} from './pages/ExplorePage';
import {WonderBookPage} from './pages/WonderBookPage';
import {FriendsPage} from './pages/FriendsPage';
import {GrowthPage} from './pages/GrowthPage';
const navigation=[{id:'home',zh:'首页',en:'HOME',icon:Home},{id:'training',zh:'训练',en:'TRAINING',icon:Tent},{id:'explore',zh:'探索',en:'EXPLORE',icon:Map},{id:'wonder-book',zh:'奇妙手册',en:'WONDER BOOK',icon:BookOpen},{id:'friends',zh:'好友',en:'FRIENDS',icon:Users},{id:'growth',zh:'我的成长',en:'MY GROWTH',icon:TrendingUp}];
export type PageId='home'|'training'|'explore'|'wonder-book'|'friends'|'growth'|'onboarding';
export function GameApp({page}:{page:PageId}){
 const s=useGameStore(),[ready,setReady]=useState(false),[locked,setLocked]=useState(false),[pin,setPin]=useState(''),[error,setError]=useState(''),[settings,setSettings]=useState(false),[offline,setOffline]=useState(false),[storageError,setStorageError]=useState(false);const pathname=usePathname();
 useEffect(()=>{let mounted=true;Promise.resolve(useGameStore.persist.rehydrate()).then(()=>{if(!mounted)return;const p=useGameStore.getState().profile;setLocked(!!p&&sessionStorage.getItem('pika-unlocked')!==p.id);useGameStore.getState().rollover();setReady(true)}).catch(()=>{setStorageError(true);setReady(true)});const network=()=>setOffline(!navigator.onLine);network();window.addEventListener('online',network);window.addEventListener('offline',network);const refresh=()=>useGameStore.getState().rollover();const timer=setInterval(refresh,30000);document.addEventListener('visibilitychange',refresh);const audio=()=>initializeAudio();document.addEventListener('pointerdown',audio,{once:true});document.addEventListener('keydown',audio,{once:true});if('serviceWorker' in navigator&&process.env.NODE_ENV==='production')void navigator.serviceWorker.register('/sw.js').catch(()=>{});return()=>{mounted=false;clearInterval(timer);window.removeEventListener('online',network);window.removeEventListener('offline',network);document.removeEventListener('visibilitychange',refresh);document.removeEventListener('pointerdown',audio);document.removeEventListener('keydown',audio)}},[]);
 useEffect(()=>{window.scrollTo({top:0});},[pathname]);
 async function unlock(e:React.FormEvent){e.preventDefault();if(!s.profile)return;if(await hashPin(pin,s.profile.pinSalt)===s.profile.pinHash){sessionStorage.setItem('pika-unlocked',s.profile.id);setLocked(false);setPin('');setError('')}else setError('这四个数字还不太对，再试一次。')}
 if(!ready)return <main className="loading"><Compass size={40}/><strong>正在打开小世界…</strong></main>;
 if(!s.profile)return <MotionConfig reducedMotion="user"><Welcome/></MotionConfig>;
 if(locked)return <main className="lock-screen"><Character id={s.selectedPartner}/><span className="eyebrow">WELCOME BACK</span><h1>{s.profile.nickname}，回来啦</h1><p>输入你在这台设备设置的 4 位 PIN。</p><form onSubmit={unlock}><label className="field"><span className="sr-only">本机 PIN</span><input aria-label="本机 PIN" type="password" inputMode="numeric" autoComplete="off" value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,''))} maxLength={4}/></label><button className="button primary full" disabled={pin.length!==4}><Lock size={17}/> 打开我的小世界 <ArrowRight size={18}/></button></form><p role="status">{error}</p><span className="micro">PIN 只保护本机入口，不会上传。</span></main>;
 const Page={home:HomePage,onboarding:HomePage,training:TrainingPage,explore:ExplorePage,'wonder-book':WonderBookPage,friends:FriendsPage,growth:GrowthPage}[page];
 return <MotionConfig reducedMotion={s.soundSettings.reducedMotion?'always':'user'}><div className={`app-shell ${s.soundSettings.reducedMotion?'reduce-motion':''}`}>
 <aside className="sidebar"><Link className="side-brand" href="/home"><Compass size={35}/><strong>PIKA<br/>SCHOOL<span>TRAIN · GROW · EXPLORE</span></strong></Link><div className="sidebar-label">YOUR LITTLE BIG WORLD</div><nav aria-label="主导航">{navigation.map(n=><Link key={n.id} href={`/${n.id}`} className={`nav-item ${page===n.id?'active':''}`} aria-current={page===n.id?'page':undefined}><n.icon size={22}/><span>{n.zh}<small>{n.en}</small></span>{page===n.id&&<span className="nav-dot"/>}</Link>)}</nav><div className="side-partner"><Character id={s.selectedPartner} cosmetic={s.equippedCosmetic}/><strong>一起，慢慢变厉害。</strong><span>LEVEL {partnerLevel(s.growthEnergy)} · {s.selectedPartner.toUpperCase()}</span></div><div className="sidebar-footer"><span className="status-dot"/> {s.groupState.mode==='online'?'FRIEND GROUP CONNECTED':'LOCAL DEMO MODE'}</div></aside>
 <div className="app-content"><header className="topbar"><Link href="/home" className="mobile-brand"><Compass size={25}/><strong>PIKA SCHOOL</strong></Link><span className="desktop-breadcrumb">冒险手记 <span>/</span> {navigation.find(n=>n.id===page)?.zh??'首页'}</span><div className="topbar-right">{offline&&<span className="offline-label"><WifiOff size={15}/> 离线探索中</span>}<div className="energy-pill"><Leaf size={17}/><strong>{s.growthEnergy}</strong><span>成长能量</span></div><button aria-label="设置" className="icon-button" onClick={()=>setSettings(true)}><SettingsIcon size={21}/></button><span className="avatar">{s.profile.nickname.slice(0,1)}</span></div></header>
 {storageError&&<div className="notice">浏览器暂时不能保存本机记录。可继续试玩，离开后记录可能不会保留。</div>}
 <AnimatePresence mode="wait"><motion.main key={page} className="page-content" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.16}}><Suspense fallback={<p>准备冒险中…</p>}><Page/></Suspense></motion.main></AnimatePresence></div>
 <nav className="bottom-nav" aria-label="移动端主导航">{navigation.map(n=><Link key={n.id} href={`/${n.id}`} className={page===n.id?'active':''} aria-current={page===n.id?'page':undefined}><n.icon size={21}/><span>{n.zh}</span></Link>)}</nav>
 {settings&&<Settings onClose={()=>setSettings(false)} onLock={()=>{sessionStorage.removeItem('pika-unlocked');setLocked(true)}}/>}</div></MotionConfig>
}
