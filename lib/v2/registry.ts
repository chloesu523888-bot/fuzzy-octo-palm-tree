export type PartnerKey = 'star' | 'root' | 'flame';
export type PartnerStage = 'egg' | 'lv1' | 'lv2';
export const partnersV2 = {
 star: {id:'star',name:'STAR',theme:'Exploration',zh:'探索',description:'从好奇开始，慢慢学会观察、提问和发现。',message:'一起看得更仔细一点。'},
 root: {id:'root',name:'ROOT',theme:'Resilience',zh:'韧性',description:'一条路走不通时，调整方向，重新扎根，再出发。',message:'我们可以换一种方法，再试一次。'},
 flame: {id:'flame',name:'FLAME',theme:'Courage',zh:'勇气',description:'勇敢不是没有害怕，而是仍然迈出有意义的下一步。',message:'有点害怕，也可以试着走下一步。'},
} as const;
export const partnerKeys: PartnerKey[] = ['root','star','flame'];
export function partnerAsset(id:PartnerKey,stage:PartnerStage){return `/v2/partners/${id}/${stage==='egg'?'egg':stage==='lv1'?'web-hero':'lv2-web-hero'}.png`}
export const scenes={clearing:'/v2/scenes/clearing.png',home:'/v2/scenes/home.png'};
export const referenceImages={clearing:'docs/v2/references/first-clearing-v2.png',home:'docs/v2/references/home-v2.png',training:'docs/v2/references/training-v2.png'};
export const learningModules=[{id:'english',title:'English',subtitle:'Spelling · 英文听写',fullCount:10},{id:'chinese',title:'Chinese',subtitle:'识字 · 默写',fullCount:20},{id:'maths',title:'Mathematics',subtitle:'数字与推理',fullCount:12},{id:'reading',title:'Reading',subtitle:'阅读与思考',fullCount:null}];
