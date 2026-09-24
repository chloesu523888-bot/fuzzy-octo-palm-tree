import type { ChineseWord } from '@/lib/types';
const initial = { status: 'NEW' as const, lastSeen: null, nextReview: null, independentCorrect: 0, promptedCorrect: 0, incorrectCount: 0, delayedStreak: 0, lastDelayedDate: null };
const seeds = [
  {
    "id": "zh-安静",
    "word": "安静",
    "pinyin": "ān jìng",
    "week": "REVIEW A",
    "priority": "HIGH",
    "componentHint": "青 + 争",
    "meaningHint": "没有声音，不吵闹"
  },
  {
    "id": "zh-轰响",
    "word": "轰响",
    "pinyin": "hōng xiǎng",
    "week": "REVIEW A",
    "priority": "HIGH",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "很大的响声"
  },
  {
    "id": "zh-阵雨",
    "word": "阵雨",
    "pinyin": "zhèn yǔ",
    "week": "REVIEW A",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "一阵一阵下的雨"
  },
  {
    "id": "zh-荒野",
    "word": "荒野",
    "pinyin": "huāng yě",
    "week": "REVIEW A",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "空旷的野外"
  },
  {
    "id": "zh-风笛",
    "word": "风笛",
    "pinyin": "fēng dí",
    "week": "REVIEW A",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "一种吹奏的乐器"
  },
  {
    "id": "zh-跳舞",
    "word": "跳舞",
    "pinyin": "tiào wǔ",
    "week": "REVIEW A",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "跟着节奏做动作"
  },
  {
    "id": "zh-狂欢",
    "word": "狂欢",
    "pinyin": "kuáng huān",
    "week": "REVIEW A",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "尽情欢乐"
  },
  {
    "id": "zh-功课",
    "word": "功课",
    "pinyin": "gōng kè",
    "week": "REVIEW A",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "要完成的学习任务"
  },
  {
    "id": "zh-放假",
    "word": "放假",
    "pinyin": "fàng jià",
    "week": "REVIEW A",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "暂时不用上课"
  },
  {
    "id": "zh-互相",
    "word": "互相",
    "pinyin": "hù xiāng",
    "week": "REVIEW B",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "彼此对对方"
  },
  {
    "id": "zh-碰触",
    "word": "碰触",
    "pinyin": "pèng chù",
    "week": "REVIEW B",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "碰到、接触到"
  },
  {
    "id": "zh-狂风",
    "word": "狂风",
    "pinyin": "kuáng fēng",
    "week": "REVIEW B",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "很大的风"
  },
  {
    "id": "zh-急忙",
    "word": "急忙",
    "pinyin": "jí máng",
    "week": "REVIEW B",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "非常着急地"
  },
  {
    "id": "zh-自然",
    "word": "自然",
    "pinyin": "zì rán",
    "week": "REVIEW B",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "本来就是这样；大自然"
  },
  {
    "id": "zh-能够",
    "word": "能够",
    "pinyin": "néng gòu",
    "week": "REVIEW B",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "可以做到"
  },
  {
    "id": "zh-双臂",
    "word": "双臂",
    "pinyin": "shuāng bì",
    "week": "REVIEW B",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "两条手臂"
  },
  {
    "id": "zh-放晴",
    "word": "放晴",
    "pinyin": "fàng qíng",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "雨停了，天空晴起来"
  },
  {
    "id": "zh-明朗",
    "word": "明朗",
    "pinyin": "míng lǎng",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "明亮、清楚"
  },
  {
    "id": "zh-亮晶晶",
    "word": "亮晶晶",
    "pinyin": "liàng jīng jīng",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "光亮闪动的样子"
  },
  {
    "id": "zh-金黄",
    "word": "金黄",
    "pinyin": "jīn huáng",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "像金子一样的黄色"
  },
  {
    "id": "zh-雨珠",
    "word": "雨珠",
    "pinyin": "yǔ zhū",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "一颗颗雨水"
  },
  {
    "id": "zh-院墙",
    "word": "院墙",
    "pinyin": "yuàn qiáng",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "院子的围墙"
  },
  {
    "id": "zh-落叶",
    "word": "落叶",
    "pinyin": "luò yè",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "掉落的树叶"
  },
  {
    "id": "zh-图案",
    "word": "图案",
    "pinyin": "tú àn",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "有一定形状的花纹"
  },
  {
    "id": "zh-闪闪发光",
    "word": "闪闪发光",
    "pinyin": "shǎn shǎn fā guāng",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "一闪一闪地发亮"
  },
  {
    "id": "zh-尽头",
    "word": "尽头",
    "pinyin": "jìn tóu",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "走到最后的地方"
  },
  {
    "id": "zh-平展",
    "word": "平展",
    "pinyin": "píng zhǎn",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "平平地展开"
  },
  {
    "id": "zh-排列",
    "word": "排列",
    "pinyin": "pái liè",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "按照顺序摆放"
  },
  {
    "id": "zh-规则",
    "word": "规则",
    "pinyin": "guī zé",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "大家一起遵守的要求"
  },
  {
    "id": "zh-凌乱",
    "word": "凌乱",
    "pinyin": "líng luàn",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "东西放得没有整齐的样子"
  },
  {
    "id": "zh-歌唱",
    "word": "歌唱",
    "pinyin": "gē chàng",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "用声音唱出歌曲"
  },
  {
    "id": "zh-迟到",
    "word": "迟到",
    "pinyin": "chí dào",
    "week": "REVIEW C",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "比约定的时间晚到"
  },
  {
    "id": "zh-钥匙",
    "word": "钥匙",
    "pinyin": "yào shi",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "用来开锁的东西"
  },
  {
    "id": "zh-清凉",
    "word": "清凉",
    "pinyin": "qīng liáng",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "凉爽舒服"
  },
  {
    "id": "zh-留意",
    "word": "留意",
    "pinyin": "liú yì",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "注意、关注"
  },
  {
    "id": "zh-颜料",
    "word": "颜料",
    "pinyin": "yán liào",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "用来上颜色的材料"
  },
  {
    "id": "zh-枫叶",
    "word": "枫叶",
    "pinyin": "fēng yè",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "枫树的叶子"
  },
  {
    "id": "zh-邮票",
    "word": "邮票",
    "pinyin": "yóu piào",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "寄信时贴的小纸片"
  },
  {
    "id": "zh-果树",
    "word": "果树",
    "pinyin": "guǒ shù",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "会结果实的树"
  },
  {
    "id": "zh-菊花",
    "word": "菊花",
    "pinyin": "jú huā",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "一种秋天开放的花"
  },
  {
    "id": "zh-仙子",
    "word": "仙子",
    "pinyin": "xiān zǐ",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "故事中的神仙人物"
  },
  {
    "id": "zh-气味",
    "word": "气味",
    "pinyin": "qì wèi",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "用鼻子闻到的味道"
  },
  {
    "id": "zh-香甜",
    "word": "香甜",
    "pinyin": "xiāng tián",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "又香又甜"
  },
  {
    "id": "zh-香味",
    "word": "香味",
    "pinyin": "xiāng wèi",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "好闻的味道"
  },
  {
    "id": "zh-喇叭",
    "word": "喇叭",
    "pinyin": "lǎ ba",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "可以发出声音的东西"
  },
  {
    "id": "zh-加紧",
    "word": "加紧",
    "pinyin": "jiā jǐn",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "更抓紧一些"
  },
  {
    "id": "zh-过冬",
    "word": "过冬",
    "pinyin": "guò dōng",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "度过冬天"
  },
  {
    "id": "zh-丰收",
    "word": "丰收",
    "pinyin": "fēng shōu",
    "week": "WEEK D",
    "priority": "NORMAL",
    "componentHint": "先回想每个字的结构，再按顺序写。",
    "meaningHint": "庄稼收获很多"
  },
  {
    "id": "zh-静",
    "word": "静",
    "pinyin": "jìng",
    "week": "HIGH PRIORITY",
    "priority": "HIGH",
    "componentHint": "青 + 争",
    "meaningHint": "没有声音，不吵闹"
  }
];
export const chineseWords:ChineseWord[] = seeds.map(w=>({...initial,...w,priority:w.priority as 'HIGH'|'NORMAL'}));
