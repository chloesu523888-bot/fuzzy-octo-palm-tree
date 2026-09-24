'use client';
import { useId } from 'react';
import type { CreatureId } from '@/lib/types';
export function Character({id='lili',className='',celebrate=false,hat=false,cosmetic=null}:{id?:CreatureId;className?:string;celebrate?:boolean;hat?:boolean;cosmetic?:string|null}) {
  const uid=useId().replace(/:/g,'');
  const colors:Record<CreatureId,string[]>={lili:['#f3cb88','#c18a42'],tuan:['#a6e1c2','#65af98'],popo:['#ffb29a','#de785f'],momo:['#b9d4e4','#7799b5'],nono:['#ddc9ef','#a894cd'],kaka:['#ffe39a','#e5aa3e'],fluffy:['#c4e8f6','#81bad3'],ziggy:['#ffc28e','#e48962'],blinky:['#d8c5ed','#a58acb']};
  const [light,dark]=colors[id]; const bird=id==='kaka'; const jelly=id==='blinky';
  return <svg viewBox="0 0 240 240" role="img" aria-label={id.toUpperCase()} className={`character ${className} ${celebrate?'celebrate':''}`}>
    <defs><radialGradient id={uid}><stop offset="0" stopColor={light}/><stop offset="1" stopColor={dark}/></radialGradient></defs>
    <ellipse cx="120" cy="222" rx="68" ry="11" fill="#244b4520"/>
    <g className={`creature-body ${id}`}>
      {id==='momo'&&<path className="tail" d="M164 191C245 217 246 121 203 130C191 97 168 132 184 159Z" fill={light} stroke={dark} strokeWidth="3"/>}
      {cosmetic==='旅行背包'&&<g><rect x="166" y="133" width="45" height="65" rx="15" fill="#6e927e"/><path d="M178 143H201M178 156H201" stroke="#adc2a7" strokeWidth="4"/></g>}
      {id==='lili'&&<><path className="ear" d="M87 80Q48 5 78 9Q111 17 111 81" fill={`url(#${uid})`}/><path className="ear right" d="M130 81Q128 4 156 9Q181 14 153 90" fill={`url(#${uid})`}/><path d="M84 31L98 69M149 30L144 66" stroke="#f8dec1" strokeWidth="12" strokeLinecap="round"/><rect x="166" y="140" width="38" height="58" rx="15" fill="#759892"/><path d="M176 138V126" stroke="#577f77" strokeWidth="6"/></>}
      {id==='momo'&&<><path d="M66 96L58 40L109 79" fill={dark}/><path d="M132 78L179 40L173 107" fill={dark}/><path d="M72 76L69 56L89 77M149 76L169 57L166 82" fill="#edd6d5"/></>}
      {['tuan','popo'].includes(id)&&<><circle cx="72" cy="87" r="23" fill={dark}/><circle cx="166" cy="87" r="23" fill={dark}/><circle cx="72" cy="87" r="12" fill={light}/><circle cx="166" cy="87" r="12" fill={light}/></>}
      {id==='fluffy'&&<path d="M61 169C11 159 20 114 49 111C26 67 73 45 95 67C106 21 160 31 164 68C202 39 231 84 200 105C245 136 209 185 182 174Z" fill={light}/>}
      {jelly&&<><path d="M94 87L82 47M140 86L159 51" stroke={dark} strokeWidth="12" strokeLinecap="round"/><circle cx="80" cy="44" r="10" fill={light}/><circle cx="161" cy="48" r="10" fill={light}/></>}
      {bird&&<path d="M111 83Q101 39 122 60Q138 23 139 81" fill="#e9b94c"/>}
      <ellipse cx="88" cy="209" rx={bird?18:23} ry="12" fill={bird?'#df934b':dark}/><ellipse cx="154" cy="209" rx="23" ry="12" fill={bird?'#df934b':dark}/>
      <path d={id==='nono'?'M51 155Q46 64 117 70Q195 63 193 156Q210 215 120 216Q40 215 51 155':'M52 150C47 91 77 68 120 69C168 65 193 105 189 156C196 202 166 213 121 214C76 214 43 193 52 150'} fill={`url(#${uid})`}/>
      {id==='ziggy'&&<path d="M57 114L86 123M169 104L184 113M53 152L80 161M154 187L181 173" stroke="#cd714f" strokeWidth="12" strokeLinecap="round"/>}
      <ellipse cx="119" cy="175" rx="48" ry="34" fill="#fffae7" opacity=".65"/>
      {jelly?<><ellipse cx="120" cy="117" rx="34" ry="37" fill="#fffdf4"/><circle cx="124" cy="121" r="17" fill="#344940"/><circle cx="130" cy="112" r="6" fill="white"/></>:<g className="eyes"><ellipse cx="94" cy="119" rx="12" ry="17" fill="#fffdf4"/><ellipse cx="147" cy="119" rx="12" ry="17" fill="#fffdf4"/><ellipse cx="96" cy="123" rx="7" ry="11" fill="#354a43"/><ellipse cx="145" cy="123" rx="7" ry="11" fill="#354a43"/><circle cx="99" cy="117" r="3" fill="white"/><circle cx="148" cy="117" r="3" fill="white"/></g>}
      <ellipse cx="76" cy="141" rx="12" ry="7" fill="#ed967f" opacity=".55"/><ellipse cx="164" cy="141" rx="12" ry="7" fill="#ed967f" opacity=".55"/>
      {bird?<path d="M106 143Q120 126 133 143L120 156Z" fill="#e9914c"/>:<><path d="M114 139Q120 135 126 139L120 146Z" fill="#6b5643"/><path d="M110 151Q120 162 131 150" fill="none" stroke="#5e5144" strokeWidth="3" strokeLinecap="round"/></>}
      {id==='popo'&&<><path d="M61 142L84 145M59 151L83 150M157 146L181 141M157 151L181 154" stroke="#875e4c" strokeWidth="2.5" strokeLinecap="round"/><path d="M69 165Q119 184 176 162L171 176Q125 197 73 179Z" fill="#668aa8"/><path d="M154 177L175 211L156 214L141 180" fill="#668aa8"/></>}
      <ellipse className="arm" cx="58" cy="174" rx="14" ry="26" fill={light} transform="rotate(25 58 174)"/><ellipse className="arm right" cx="181" cy="169" rx="14" ry="26" fill={light} transform="rotate(-25 181 169)"/>
      {id==='tuan'&&<><path d="M85 168L148 168L161 199Q119 219 78 199Z" fill="#d5aa70"/><path d="M94 168Q117 157 142 168" stroke="#947653" strokeWidth="4" fill="none"/><path d="M116 183L124 179L130 188L121 197L111 191Z" fill="#f9e6b5"/></>}
      {id==='lili'&&<path d="M157 151L106 207" stroke="#7b9380" strokeWidth="8"/>}
      {cosmetic==='暖暖围巾'&&<g><path d="M68 163Q120 181 176 162L174 179Q122 197 70 180Z" fill="#b16c60"/><path d="M143 179L163 210L181 201L164 172" fill="#bd7a68"/></g>}
      {cosmetic==='探索家徽章'&&<g transform="translate(157 184)"><circle r="17" fill="#f5d682" stroke="#be9a4c" strokeWidth="2"/><path d="M0 -11L3 -3L11 -3L5 3L7 10L0 6L-7 10L-5 3L-11 -3L-3 -3Z" fill="#7b9470"/></g>}
      {cosmetic==='房间绿植'&&<g transform="translate(203 192)"><path d="M-12 0H14L10 28H-8Z" fill="#cf9d77"/><path d="M0 0V-29M0 -12Q-28 -42 -20 -17Q-10 -7 0 -12M0 -22Q25 -47 19 -23Q9 -14 0 -22" fill="#6fa879" stroke="#4e7c5e" strokeWidth="3"/></g>}
      {id==='nono'&&<g transform="rotate(-19 151 88)"><rect x="132" y="81" width="38" height="15" rx="5" fill="#fff0c5"/><path d="M148 84V94M154 84V94" stroke="#d5b574" strokeWidth="2"/></g>}
      {(hat||cosmetic==='探险帽')&&<g><path d="M73 73Q117 49 164 74L158 50Q120 14 82 49Z" fill="#638878"/><ellipse cx="119" cy="75" rx="61" ry="9" fill="#496c5c"/><path d="M137 49L147 26" stroke="#fff2b2" strokeWidth="4"/></g>}
    </g>
  </svg>;
}
