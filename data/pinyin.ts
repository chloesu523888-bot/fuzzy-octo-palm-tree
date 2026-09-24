export interface PinyinItem{id:string;word:string;pinyin:string;family:'ie'|'ei'|'ui'|'iu'|'üe'|'mixed';confusion:string;}
const groups:[PinyinItem['family'],string][]=[['ie','别|bié,写|xiě,谢|xiè,铁|tiě'],['ei','被|bèi,北|běi,美|měi,妹|mèi'],['ui','水|shuǐ,回|huí,对|duì,最|zuì'],['iu','六|liù,秋|qiū,球|qiú,牛|niú'],['üe','月|yuè,雪|xuě,学|xué,绝|jué'],['mixed','留意|liú yì,排列|pái liè,规则|guī zé,雨珠|yǔ zhū,枫叶|fēng yè']];
const mistakes:Record<string,string>={别:'béi',写:'xěi',谢:'xèi',铁:'těi',被:'biè',北:'biě',美:'miě',妹:'miè',水:'shǐu',回:'hiú',对:'diù',最:'ziù',六:'luì',秋:'quī',球:'quí',牛:'nuí',月:'yiè',雪:'xiě',学:'xié',绝:'jié',留意:'luí yì',排列:'pái lèi',规则:'giū zé',雨珠:'yǔ zū',枫叶:'fēn yè'};
export const pinyinItems:PinyinItem[]=groups.flatMap(([family,text])=>text.split(',').map(row=>{const [word,pinyin]=row.split('|');return {id:'py-'+word,word,pinyin,family,confusion:mistakes[word]}}));
export const pinyinNote='在 j / q / x / y 后，üe 常写作 ue。';
