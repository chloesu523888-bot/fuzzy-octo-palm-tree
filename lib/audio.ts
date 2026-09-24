'use client';
import { useGameStore } from '@/store/useGameStore';
import type { PartnerId } from './types';
let ctx:AudioContext|null=null;
export function initializeAudio(){if(typeof window==='undefined')return;try{const C=window.AudioContext||(window as unknown as {webkitAudioContext:typeof AudioContext}).webkitAudioContext;if(C&&!ctx)ctx=new C();if(ctx?.state==='suspended')void ctx.resume().catch(()=>{})}catch{/* Audio unavailable: all interactions stay usable. */}}
type Sound='correct'|'neutral'|'detective'|'growth'|'mastery'|'box'|'level'|'challenge'|'victory'|'discovery';
function notes(frequencies:number[],duration=.13,type:OscillatorType='sine',volume=.055){if(!ctx||ctx.state!=='running')return;const now=ctx.currentTime;frequencies.forEach((f,i)=>{const o=ctx!.createOscillator(),g=ctx!.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,now+i*duration);g.gain.linearRampToValueAtTime(volume,now+i*duration+.012);g.gain.exponentialRampToValueAtTime(.0001,now+(i+1)*duration+.1);o.connect(g);g.connect(ctx!.destination);o.start(now+i*duration);o.stop(now+(i+1)*duration+.12)})}
export function playSound(event:Sound){if(!useGameStore.getState().soundSettings.effects)return;initializeAudio();const tones:Record<Sound,number[]>={correct:[587,784],neutral:[330,349],detective:[440,554,659],growth:[392,494,587,784],mastery:[392,494,587,784,988,1175],box:[294,370,494,740],level:[523,659,784,1047],challenge:[262,330,392],victory:[392,523,659,784],discovery:[659,784,988]};notes(tones[event],event==='mastery'?.2:.13)}
let lastVoice=0;let vocalIndex=0;
export function characterSound(id:PartnerId,force=false){if(!useGameStore.getState().soundSettings.characters||(!force&&Date.now()-lastVoice<18000))return;initializeAudio();lastVoice=Date.now();vocalIndex=(vocalIndex+1)%3;const pitches={lili:760,tuan:220,popo:430,momo:300,nono:350,kaka:900};const f=pitches[id]*(1+vocalIndex*.08);notes([f,f*1.2,f*.95],id==='tuan'?.16:.08,id==='nono'?'triangle':'sine',.035)}
export function stopSpeech(){if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel()}
export async function speak(text:string,lang:'en-GB'|'zh-CN'):Promise<boolean>{
 if(typeof window==='undefined'||!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return false;
 const synth=window.speechSynthesis;let voices=synth.getVoices();if(!voices.length)voices=await new Promise(resolve=>{const finish=()=>{synth.removeEventListener('voiceschanged',finish);resolve(synth.getVoices())};synth.addEventListener('voiceschanged',finish,{once:true});setTimeout(finish,600)});
 return new Promise(resolve=>{try{synth.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang=lang;utterance.voice=voices.find(v=>v.lang===lang)??voices.find(v=>v.lang.startsWith(lang.slice(0,2)))??voices[0]??null;utterance.rate=lang==='en-GB'?.8:.75;let finished=false;const done=(v:boolean)=>{if(finished)return;finished=true;clearTimeout(timer);resolve(v)};const timer=setTimeout(()=>{synth.cancel();done(false)},12000);utterance.onend=()=>done(true);utterance.onerror=()=>done(false);synth.speak(utterance)}catch{resolve(false)}});
}
