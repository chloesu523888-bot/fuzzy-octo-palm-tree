'use client';
import {useState} from 'react';
import {Volume2,Smile,Wind,Lock,RotateCcw,Info} from 'lucide-react';
import {Modal} from './ui/Modal';
import {useGameStore} from '@/store/useGameStore';
import {hashPin} from '@/lib/storage';
import {playSound,stopSpeech} from '@/lib/audio';
export function Settings({onClose,onLock}:{onClose:()=>void;onLock:()=>void}){const s=useGameStore(),[reset,setReset]=useState(false),[pin,setPin]=useState(''),[message,setMessage]=useState('');async function clear(){if(!s.profile)return;if(await hashPin(pin,s.profile.pinSalt)!==s.profile.pinHash){setMessage('PIN 不一致，再看一看。');return}s.reset();sessionStorage.removeItem('pika-unlocked');onClose()}
 return <Modal title="设置 SETTINGS" onClose={onClose}>{([{key:'effects',label:'音效',en:'Sound Effects',icon:Volume2},{key:'characters',label:'伙伴声音',en:'Character Sounds',icon:Smile},{key:'reducedMotion',label:'减少动画',en:'Reduced Animation',icon:Wind}] as const).map(o=><div className="setting-row" key={o.key}><o.icon size={22}/><div><strong>{o.label}</strong><span>{o.en}</span></div><button role="switch" aria-label={o.en} aria-checked={s.soundSettings[o.key]} className={`switch ${s.soundSettings[o.key]?'on':''}`} onClick={()=>{s.setSound(o.key,!s.soundSettings[o.key]);if(o.key==='effects'&&!s.soundSettings.effects)playSound('correct')}}><span/></button></div>)}
 <button className="button full" onClick={()=>{stopSpeech();onLock();onClose()}}><Lock size={18}/> 锁定本机档案</button><button className="text-button full" onClick={()=>setReset(!reset)}><RotateCcw size={17}/> Reset Local Demo Data</button>{reset&&<div className="notice"><p>这会清除这台设备的学习记录、收藏和昵称。输入本机 PIN 确认。</p><input className="input" aria-label="确认重置 PIN" type="password" inputMode="numeric" maxLength={4} value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,''))}/><div className="button-row"><button className="button" onClick={()=>setReset(false)}>保留记录</button><button className="button" onClick={clear} disabled={pin.length!==4}>清除本机数据</button></div><p role="status">{message}</p></div>}
 <div className="about"><Info size={18}/><div><strong>PIKA SCHOOL · V1</strong><p>原创伙伴陪你练习、成长、探索。手写由你自己对照，不会自动评分。记录保存在本机；清除浏览器数据也会清除档案。</p></div></div></Modal>
}
