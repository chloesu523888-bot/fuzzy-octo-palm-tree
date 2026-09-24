import {englishWords} from '@/data/englishWords';
import {chineseWords} from '@/data/chineseWords';
import {selectDailyWords,isDue,shuffle} from './spacedReview';
import type {Subject,Mode,EnglishWord,ChineseWord,WordProgress} from './types';
export interface WordTask{word:EnglishWord|ChineseWord;mode:Mode;}
export function makeWordSession(subject:Subject,progress:Record<string,WordProgress>,practice:Mode|'daily'='daily'):WordTask[]{
 const pool: (EnglishWord|ChineseWord)[]=subject==='english'?englishWords:chineseWords;
 if(practice==='boss')return shuffle(pool.filter(w=>progress[w.id]?.status==='RETEST'&&isDue(progress[w.id]))).slice(0,5).map(word=>({word,mode:'boss'}));
 const filtered=practice==='evolve'?pool.filter(w=>'baseWord' in w&&w.baseWord!==w.word):practice==='components'?pool.filter(w=>w.word==='静'):pool;
 if(practice!=='daily')return selectDailyWords(filtered,progress,5).map(word=>({word,mode:practice}));
 const selected=selectDailyWords(pool,progress,subject==='english'?5:6);
 const modes:Mode[]=subject==='english'?['write','write','build','evolve','bug']:['write','write','missing','components','bug','meaning'];
 return selected.map((word,i)=>{let mode=modes[i];if(mode==='evolve'&&(!('baseWord' in word)||word.word===word.baseWord)){const replacement=shuffle(englishWords.filter(w=>w.word!==w.baseWord&&!selected.some(s=>s.id===w.id)))[0];if(replacement)word=replacement;else mode='build'}if(mode==='components'&&word.word!=='静'){const special=chineseWords.find(w=>w.word==='静')!;if(!selected.some(s=>s.id===special.id))word=special;else mode='meaning'}return {word,mode}})
}
export const modeNames:Record<Mode,{en:string;zh:string}>={write:{en:'LISTEN & WRITE',zh:'听词手写'},build:{en:'BUILD THE WORD',zh:'拼出单词'},evolve:{en:'WORD EVOLUTION',zh:'单词变身'},bug:{en:'CATCH THE BUG',zh:'找出正确写法'},missing:{en:'MISSING CHARACTER',zh:'缺字挑战'},components:{en:'CHARACTER BUILDER',zh:'汉字拼装'},meaning:{en:'MEANING MATCH',zh:'词义配对'},boss:{en:'BOSS RECALL',zh:'旧词再挑战'}};
export function chunks(word:string){if(word==='clumsily')return ['clum','si','ly'];if(word.endsWith('ly')&&word.length>5)return [word.slice(0,-4),word.slice(-4,-2),'ly'];if(word.length<6)return [...word];const n=Math.ceil(word.length/3);return [word.slice(0,n),word.slice(n,n*2),word.slice(n*2)].filter(Boolean)}
export function spellingOptions(word:string){const variants=word==='messily'?['messily','messyly','mesily']:word==='凌乱'?['凌乱','陵乱','凌刮']:/[a-z]/i.test(word)?[word,word.slice(0,-1),word.length>3?word.slice(0,2)+word[1]+word.slice(2):word+word.at(-1)]:[word,word.length>1?[...word].reverse().join(''):word==='静'?'青':'争',word.length>1?word.slice(0,-1)+'青':'净'];return shuffle([...new Set(variants)])}
