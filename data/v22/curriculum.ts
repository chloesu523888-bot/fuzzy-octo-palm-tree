import type {Target} from '@/lib/v22/types';
// Context only: supplied 2026–2027 Year 4 Michaelmas Overview, pp. 4–10.
export const curriculumContext={id:'wellington-y4-michaelmas-2026',school:'Wellington Shanghai',yearGroup:'Year 4',term:'Michaelmas',curriculum:'2026–2027 Year 4 Michaelmas Overview',source:'sources/2026-2027 Year 4 Michaelmas Overview(1).pdf',pages:{maths:[4,5,6,7],humanities:8,science:9,digestion:10}};
const q=(id:string,prompt:string,answer:string,dimensions:string[],extra:Partial<Target>={}):Target=>({id:`maths:${id}`,word:answer,prompt,answers:[answer],dimensions,provenance:[`${curriculumContext.id}:teacher-authored-aligned-task:${id}`],...extra});
export const mathsBlocks=[
 {id:'maths-place-value',title:'Place Value · 数位与数感',state:'CURRENT_WEEK' as const,items:[
 q('pv1','4,306 中的 3 表示多少？','300',['Concept']),
 q('pv2','6,000 + 80 + 9 = ?','6089',['Concept','Procedure']),
 q('pv3','5,472 = 5,000 + ? + 70 + 2','400',['Concept']),
 q('pv4','3,405 和 3,450，哪个更大？写出这个数。','3450',['Reading','Concept']),
 q('pv5','从小到大排列：2,410；2,104；2,401（用逗号隔开）','2104,2401,2410',['Concept','Procedure']),
 q('pv6','把 4,376 四舍五入到最接近的整百数。','4400',['Concept','Calculation']),
 q('pv7','7,249 四舍五入到最接近的整十数。','7250',['Procedure']),
 q('pv8','比 6,020 少 1,000 的数是多少？','5020',['Calculation']),
 q('pv9','数轴每格相等。问号处是多少？','2500',['Concept'],{numberLine:[2000,2250,2500,2750,3000]}),
 q('pv10','估一估：6,880 最接近的整千数是多少？','7000',['Concept','Calculation']),
 q('pv11','THINK LIKE A DETECTIVE：一个数四舍五入到整百是 3,500。最小可能的整数是多少？','3450',['Reasoning','Expression','Self-check'],{reasoning:true,explanation:'3,450 开始进到 3,500；3,449 仍会到 3,400。用边界前后两个数检查。'}),
 q('pv12','THINK LIKE A DETECTIVE：用 0、2、5、8 各一次组成最小的四位偶数。','2058',['Reasoning','Expression','Self-check'],{reasoning:true,explanation:'千位不能为 0。先放最小非零数字 2，再比较百位、十位；末位 8 是偶数。'})]},
 {id:'maths-add-subtract',title:'Addition & Subtraction · 加减',state:'UPCOMING' as const,items:[
 ...[['as1','3,405 + 2,170 = ?','5575'],['as2','7,000 − 2,684 = ?','4316'],['as3','? + 350 = 920','570'],['as4','2,996 + 1,005 = ?','4001'],['as5','把两数各自取最接近整百数，估算 2,891 + 1,120。','4000'],['as6','5,600 − 900 = ?','4700'],['as7','8,062 − 1,038 = ?','7024'],['as8','4,390 + 100 = ?','4490']].map(([id,p,a])=>q(id,p,a,['Calculation','Procedure'])),
 q('as9','THINK LIKE A DETECTIVE：8,003 − 3,998，把两个数都加 2 后再算。答案是多少？','4005',['Reasoning','Expression'],{reasoning:true,explanation:'差不变：8,005 − 4,000 = 4,005。'}),q('as10','THINK LIKE A DETECTIVE：图书馆原有 1,450 本书，借出 275 本，又收到 180 本。现在有多少本？','1355',['Reading','Reasoning','Self-check'],{reasoning:true,explanation:'1,450 − 275 + 180 = 1,355。'})]},
 {id:'maths-area',title:'Area · 面积',state:'UPCOMING' as const,items:Array.from({length:10},(_,i)=>q(`area${i+1}`,i<8?'每格是 1 平方单位。图形面积是多少？':'THINK LIKE A DETECTIVE：把这些格子重新拼成长条，面积是多少？',String((i%3+2)*2),['Concept',...(i>=8?['Reasoning','Expression']:[])],{area:Array.from({length:2},()=>Array(i%3+2).fill(1)),reasoning:i>=8,explanation:'数完整的单位方格。重新排列不改变方格的总数。'}))},
 {id:'maths-multiply-divide',title:'Multiplication & Division · 乘除',state:'UPCOMING' as const,items:[...Array.from({length:8},(_,i)=>q(`md${i+1}`,i%2?`${(i+3)*6} ÷ 6 = ?`:`${i+3} × 6 = ?`,String(i%2?i+3:(i+3)*6),['Calculation','Procedure'])),q('md9','THINK LIKE A DETECTIVE：每盒 8 个，共 12 盒。取走 4 盒后剩多少个？','64',['Reading','Reasoning','Expression'],{reasoning:true,explanation:'先找剩下的盒数：12 − 4 = 8，再算 8 × 8。'}),q('md10','THINK LIKE A DETECTIVE：某数乘 10 后是 2,400。这个数除以 10 后是多少？','24',['Concept','Reasoning','Self-check'],{reasoning:true,explanation:'原数是 240；240 ÷ 10 = 24。'})]}
];
export const discoveryContexts=[{id:'shang',title:'Ancient China · 商朝的线索',state:'CURRENT_WEEK',page:8},{id:'circuits',title:'Electrical Circuits · 电路实验',state:'CURRENT_WEEK',page:9},{id:'digestion',title:'Digestion · 消化',state:'UPCOMING',page:10}];
