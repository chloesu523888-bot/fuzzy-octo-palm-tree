export const mathSkills=['addition','subtraction','multiplication','division','missingNumber','placeValue','compare','ordering','numberLine','reasoning'] as const;
export type MathSkill=typeof mathSkills[number];
export interface MathQuestion{id:string;skill:MathSkill;prompt:string;answer:string;hint:string;explanation:string;kind?:'number'|'compare'|'ordering'|'choice';choices?:string[];accept?:'digit-puzzle';line?:{min:number;max:number;target:number};}
export const mathAreas=[{id:'quick',title:'数字快跑',en:'QUICK MATHS',description:'加减乘除，六个小挑战。',time:'3–5 MIN'},{id:'place',title:'数位探险',en:'PLACE VALUE',description:'数字挪一步，会变成什么？',time:'3–5 MIN'},{id:'detective',title:'数字侦探',en:'THINK LIKE A DETECTIVE',description:'抓住线索，讲讲你的发现。',time:'1–3 MIN'}] as const;
