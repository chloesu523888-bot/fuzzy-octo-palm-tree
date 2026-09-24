import { Character } from './Character';
import type { PartnerId,CreatureId } from '@/lib/types';
export function World({partner='lili',family=true,day=0,cosmetic=null}:{partner?:PartnerId;family?:boolean;day?:number;cosmetic?:string|null}) {const scenes:CreatureId[][]=[['tuan','momo'],['popo','kaka'],['nono','fluffy'],['lili','blinky']];const guests=scenes[day%4].filter(id=>id!==partner);return <div className="world-scene">
  <svg className="landscape" viewBox="0 0 1000 410" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1000" height="410" fill="#d3edee"/><circle cx="794" cy="91" r="42" fill="#ffdc80"/>
    <g fill="#fffdf1" opacity=".85"><path d="M68 84Q80 49 107 67Q143 32 165 75Q206 65 209 90H63Z"/><path d="M557 73Q573 33 599 59Q627 47 639 79H548Z"/></g>
    <path d="M0 263Q135 143 266 236Q400 104 525 233Q684 127 805 235Q928 175 1000 236V410H0" fill="#99c5b6"/>
    <path d="M0 304Q148 215 279 289Q456 229 628 276Q815 211 1000 308V410H0" fill="#b4d4a7"/>
    <path d="M470 410Q698 337 588 308Q504 275 633 267" fill="none" stroke="#f5e7b1" strokeWidth="45"/>
    <g stroke="#729777" strokeWidth="7" strokeLinecap="round"><path d="M99 288V181M859 269V156M915 309V221"/></g>
    <g fill="#679b85"><path d="M54 217L98 114L142 217Z"/><path d="M816 192L859 89L902 192Z"/><path d="M886 250L917 167L948 250Z"/></g>
    <g fill="#80b096"><path d="M48 248L98 161L149 248Z"/><path d="M809 227L859 142L910 227Z"/></g>
    <g transform="translate(204 187)"><path d="M0 105L83 0L165 105Z" fill="#efbd78"/><path d="M83 0V106H164Z" fill="#dca363"/><path d="M47 105L83 40L117 105Z" fill="#627c69"/><path d="M83 0L69 -22" stroke="#5c7566" strokeWidth="5"/></g>
    <g fill="#fff7ca"><path d="M750 300l4 -10l4 10l10 4l-10 4l-4 10l-4 -10l-10 -4Z"/><circle cx="419" cy="296" r="4"/><circle cx="806" cy="320" r="4"/></g>
    <g stroke="#789976" strokeWidth="3" fill="none"><path d="M31 371l9 -13l2 17l11 -10M701 369l5 -17l8 14M319 371l10 -16l3 17"/></g>
  </svg>
  <span className="scene-label">THE LITTLE BIG WORLD</span>
  <Character id={partner} className="scene-main" cosmetic={cosmetic} celebrate={cosmetic==='开心表情'}/>
  {family&&guests.map((id,i)=><Character key={id} id={id} className={i===0?'scene-friend':'scene-fluffy'}/>)}
  <div className="scene-sign">下一站 · 新发现 <span>LET’S GO!</span></div>
</div>}
