export const sourceCards=[
 {id:'museum',title:'A · 博物馆藏品记录',text:'一件商朝甲骨上保留着刻写文字。记录把它归为占卜用的甲骨。它是来自当时的实物，但不能代表每个人的生活。',url:'https://www.britishmuseum.org/collection/object/A_1911-1111-2'},
 {id:'interpretation',title:'B · 研究说明',text:'研究者用甲骨和青铜器等证据，解释商朝的信仰与社会。解释需要与更多材料互相核对。',url:'https://searchcollection.asianart.org/objects/6788/fragment-of-oracle-bone'},
 {id:'imagined',title:'C · 想象故事（教学用虚构）',text:'“商朝每一个人，每天都过着完全相同的生活。”故事没有说明证据从哪里来。',url:''}
];
export const shangSteps=[
 {title:'Timeline Builder',prompt:'这些时间标签应该怎样排列？从最早走到今天。',answer:'商朝,周朝,今天',type:'timeline'},
 {title:'Source Detective',prompt:'哪一张卡直接描述来自商朝当时的实物？',answer:'museum',options:['museum','interpretation','imagined'],type:'source'},
 {title:'Evidence or Opinion?',prompt:'“一件实物就能证明所有人的生活相同。”这个结论证据够吗？',answer:'不够',options:['足够','不够','只看谁说得响亮'],type:'evidence'},
 {title:'Cause → Effect',prompt:'一处聚落靠近水源。哪一种解释最需要进一步寻找遗址证据来检验？',answer:'水源可能帮助人们生活与耕作',options:['水源可能帮助人们生活与耕作','靠水就证明每个人都富裕','靠水就不需要领导或贸易'],type:'cause'},
 {title:'Museum Label Challenge',prompt:'写一张小展签：它是什么证据？它让你推测什么？还不能知道什么？',answer:'',type:'label'}
];
export type CircuitConfig={cell:boolean;wire:boolean;closed:boolean;material:'copper'|'plastic'|'wood'};
export function circuitWorks(c:CircuitConfig){return c.cell&&c.wire&&c.closed&&c.material==='copper'}
export const circuitTrials:[string,CircuitConfig][]=[['把完整电路接起来',{cell:true,wire:true,closed:true,material:'copper'}],['打开开关会怎样？',{cell:true,wire:true,closed:false,material:'copper'}],['只把连接材料换成塑料',{cell:true,wire:true,closed:true,material:'plastic'}]];
