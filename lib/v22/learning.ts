import {updateReview} from '@/lib/spacedReview';
import type {WordProgress} from '@/lib/types';
import type {ModuleId,Target,RunRound} from './types';
export function normalise(value:string,module:ModuleId){const s=value.normalize('NFKC').trim();if(module==='maths'){// commas separate ordered lists, but may also be thousands separators in a scalar
 return s.replace(/\s/g,'').replace(/，|；|;/g,',');
}return module==='english'?s.toLowerCase():s;}
export function objectiveCheck(answer:string,target:Target,module:ModuleId){const actual=normalise(answer,module);return (target.answers??[target.word]).some(expected=>{const e=normalise(expected,module);return actual===e||(module==='maths'&&!e.includes(',')&&actual.replace(/,/g,'')===e)})}
export function retrievalEvidence(previous:WordProgress|undefined,correct:boolean,support:number,retries:number,date:string){return updateReview(previous,correct?(support||retries?'prompted':'independent'):'incorrect',date,true)}
export function errorAnalysis(answer:string,target:string,module:ModuleId){if(module==='maths')return '检查数位、运算与题意';if(module==='chinese')return '对照字形、偏旁与词序';if(answer.length<target.length)return '可能漏写：逐段比较字母';if(answer.length>target.length)return '可能多写：检查重复字母或后缀';return '检查字母顺序、元音与词尾变化'}
export function runRounds(targets:Target[],module:ModuleId):RunRound[]{const rounds:RunRound[]=[];for(const t of targets){if(module==='chinese'){const entry=Object.entries(t.components??{}).find(([,bits])=>bits.length===2);if(entry){const [c,bits]=entry;rounds.push({prompt:`${c} = ${bits[0]} + ?`,answer:bits[1],options:[bits[1],...['月','日','寸','目'].filter(x=>x!==bits[1]).slice(0,2)],source:t.id})}else rounds.push({prompt:`听词后选出：${t.word}`,answer:t.word,options:[t.word,...targets.filter(x=>x.word!==t.word).slice(0,2).map(x=>x.word)],source:t.id});}else {const end=t.word.endsWith('ally')?'ally':t.word.endsWith('ly')?'ly':t.word.slice(-3);const options=[end,...['aly','ely','ley','ing','red'].filter(x=>x!==end).slice(0,2)];rounds.push({prompt:`${t.word.slice(0,-end.length)}____`,answer:end,options,source:t.id})}}
 return Array.from({length:6},(_,i)=>{const r=rounds[i%rounds.length];const shift=i%3;return {...r,options:[...r.options.slice(shift),...r.options.slice(0,shift)]}})
}
