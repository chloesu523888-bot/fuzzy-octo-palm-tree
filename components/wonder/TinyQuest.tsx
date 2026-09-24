'use client';
import {useState} from 'react';
import {Feather,ArrowRight,Check,RefreshCw} from 'lucide-react';
import {journalPrompts} from '@/data/journalPrompts';
import {useGameStore} from '@/store/useGameStore';
import {playSound} from '@/lib/audio';
import {Modal} from '../ui/Modal';
import {Character} from '../characters/Character';
export function TinyQuest({onClose,initialPrompt}:{onClose:()=>void;initialPrompt?:number}){const s=useGameStore(),[index,setIndex]=useState(initialPrompt??s.journalEntries.length%journalPrompts.length),[text,setText]=useState(''),[saved,setSaved]=useState(false);return <Modal title="小小手记 TINY QUEST" onClose={onClose}><div className="tiny-quest"><Character id="momo"/><span className="eyebrow">30 SEC – 3 MIN · 1–3 句话</span><h2>{journalPrompts[index]}</h2>{saved?<><div className="journal-saved"><Check/> 已放进你的成长手记</div><blockquote>{text}</blockquote><button className="button primary" onClick={onClose}>带着发现继续走 <ArrowRight size={18}/></button></>:<><label className="field"><span className="sr-only">我的小小手记</span><textarea aria-label="我的小小手记" maxLength={300} rows={4} value={text} onChange={e=>setText(e.target.value)} placeholder="写下一点点，就够了。"/></label><div className="button-row"><button className="button primary" disabled={!text.trim()} onClick={()=>{s.addJournal(journalPrompts[index],text);setSaved(true);playSound('discovery')}}><Feather size={18}/> 保存这份发现</button><button className="text-button" onClick={()=>{setIndex((index+1)%journalPrompts.length);setText('')}}><RefreshCw size={17}/> 换个问题</button></div><span className="micro">只保存在本机，不会分享给好友。</span></>}</div></Modal>}
