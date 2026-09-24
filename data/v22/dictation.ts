/** Chloe's canonical bank. Lexical identity and weekly provenance are separate. */
export type ContentState='CURRENT_WEEK'|'RETEST_POOL'|'ARCHIVE'|'UPCOMING';
export type Language='english'|'chinese';
export interface BankItem {id:string;word:string;family?:string[];provenance:string[];components?:Record<string,string[]>}
export interface Bank {id:string;module:Language;title:string;week?:number;state:ContentState;items:BankItem[]}
const lexical=(module:Language,word:string)=>`${module}:${word}`;
function items(module:Language,words:string[],source:string):BankItem[]{const map=new Map<string,BankItem>();words.forEach((word,i)=>{const old=map.get(word);if(old)old.provenance.push(`${source}:${i+1}`);else map.set(word,{id:lexical(module,word),word,provenance:[`${source}:${i+1}`]})});return [...map.values()]}
const families=[['patient','patiently'],['messy','messily'],['wise','wisely'],['instant','instantly'],['strange','strangely'],['clumsy','clumsily'],['lazy','lazily'],['fussy','fussily'],['occasion','occasional','occasionally']];
export const wordFamilies=families;
const enWeeks=[['interrupted','conferred','forgetting','offered','focused','referring','transmitter','accidentally','frightening','actually'],families.flatMap(f=>f.slice(1)),['giggly','bubbly','crumbly','grizzly','optically','physically','poetically','wholly','believe','question']];
const zhWeeks=[['早晨','安静','穿戴','鲜艳','服装','打扮','校园','国旗','敬礼','树枝','好奇','孔雀','招引','粗壮','枝干','影子'],['互相','碰触','狂风','急忙','自然','能够','双臂','轰响','阵雨','荒野','风笛','跳舞','狂欢','功课','放假'],['放晴','明朗','亮晶晶','金黄','雨珠','院墙','落叶','图案','闪闪发光','尽头','平展','排列','规则','凌乱','歌唱','迟到'],['钥匙','清凉','留意','颜料','枫叶','邮票','果树','菊花','仙子','气味','香甜','香味','喇叭','加紧','过冬','丰收']];
export const components:Record<string,string[]>={'静':['青','争'],'轰':['车','双'],'明':['日','月'],'树':['木','对'],'枫':['木','风'],'相':['木','目'],'枝':['木','支'],'晴':['日','青'],'味':['口','未'],'院':['阝','完'],'墙':['土','啬'],'珠':['王','朱'],'规':['夫','见'],'凉':['冫','京']};
export const dictationBanks:Bank[]=[...enWeeks.map((words,i)=>({id:`english-week-${i+1}`,module:'english' as const,title:`English · Week ${i+1}`,week:i+1,state:'UPCOMING' as const,items:items('english',words,`english-week-${i+1}`).map(w=>({...w,...(i===1?{family:families.find(f=>f.includes(w.word))}: {})}))})),{id:'english-retest',module:'english',title:'English · Retest Pool',state:'RETEST_POOL',items:items('english',['accident','accidental','accidentally','elephant','daughter','young','yellow','interrupted','transmitter','patiently','clumsily','lazily','occasionally','cousin','aunt','daughter','away','always','flower','scared'],'english-retest')},...zhWeeks.map((words,i)=>({id:`chinese-week-${i+1}`,module:'chinese' as const,title:`中文 · 第 ${i+1} 周`,week:i+1,state:'UPCOMING' as const,items:items('chinese',words,`chinese-week-${i+1}`).map(w=>({...w,components:Object.fromEntries([...w.word].filter(c=>components[c]).map(c=>[c,components[c]]))}))})),{id:'chinese-retest',module:'chinese',title:'中文 · 复测池',state:'RETEST_POOL',items:items('chinese',['安静','静','轰响'],'chinese-retest')}];
export const pinyinBank=[
 {group:'ie',pairs:[['别','bié'],['写','xiě'],['谢','xiè'],['铁','tiě']]},
 {group:'ei',pairs:[['被','bèi'],['北','běi'],['美','měi'],['妹','mèi']]},
 {group:'ui',pairs:[['水','shuǐ'],['回','huí'],['对','duì'],['最','zuì']]},
 {group:'iu',pairs:[['六','liù'],['秋','qiū'],['球','qiú'],['牛','niú']]},
 {group:'üe / ue',pairs:[['月','yuè'],['雪','xuě'],['学','xué'],['绝','jué']]},
 {group:'mixed',pairs:[['留意','liú yì'],['排列','pái liè'],['规则','guī zé'],['雨珠','yǔ zhū'],['枫叶','fēng yè']]}
];
