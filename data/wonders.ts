export type WonderCategory = 'ANIMALS'|'SPACE'|'NATURE'|'HUMAN'|'WORLD'|'INVENTIONS'|'HISTORY'|'ART'|'BIG QUESTIONS';
export interface Wonder {id:string; category:WonderCategory; zone:string; title:string; answer:string; followUp:string;}
export const wonders:Wonder[] = [
  {
    "id": "wonder-01",
    "category": "NATURE",
    "zone": "forest",
    "title": "为什么天空看起来是蓝色？",
    "answer": "太阳光进入大气以后，蓝光比红光更容易被空气分子向不同方向散射。所以我们从很多方向都能看到蓝光。",
    "followUp": "日落时天空为什么常常变成橙红色？"
  },
  {
    "id": "wonder-02",
    "category": "NATURE",
    "zone": "forest",
    "title": "为什么冰会浮在水面？",
    "answer": "水结冰以后会形成比较疏松的晶体结构，所以冰的密度比液态水低，因此会浮起来。",
    "followUp": "如果冰沉到湖底，冬天的湖泊会有什么不同？"
  },
  {
    "id": "wonder-03",
    "category": "INVENTIONS",
    "zone": "inventor",
    "title": "为什么鸟站在一根电线上通常不会触电？",
    "answer": "如果鸟的两只脚几乎处在相同电势上，身体两端没有明显电压差，就不会有很大的电流通过身体。",
    "followUp": "如果同时碰到两个不同电势的位置呢？"
  },
  {
    "id": "wonder-04",
    "category": "ANIMALS",
    "zone": "forest",
    "title": "章鱼有几个心脏？",
    "answer": "三个。\n其中一个负责把血液送到身体，另外两个主要帮助血液流过鳃。",
    "followUp": "章鱼的血液为什么不是鲜红色？"
  },
  {
    "id": "wonder-05",
    "category": "NATURE",
    "zone": "forest",
    "title": "为什么雨后有时会出现彩虹？",
    "answer": "阳光进入水滴时会发生折射、内部反射和色散，不同颜色的光因此被分开。",
    "followUp": "为什么彩虹通常是弯的？"
  },
  {
    "id": "wonder-06",
    "category": "INVENTIONS",
    "zone": "inventor",
    "title": "为什么爆米花会突然“爆”开？",
    "answer": "玉米粒里面含有少量水。加热以后水变成水蒸气，内部压力越来越高，最后把外壳撑破。",
    "followUp": "普通玉米为什么不一定能爆成爆米花？"
  },
  {
    "id": "wonder-07",
    "category": "INVENTIONS",
    "zone": "inventor",
    "title": "为什么金属摸起来经常比木头冷？",
    "answer": "金属导热很快，会更快带走手上的热量，所以我们感觉它更冷。",
    "followUp": "如果金属和木头其实在同一个房间，它们的温度一定差很多吗？"
  },
  {
    "id": "wonder-08",
    "category": "SPACE",
    "zone": "cosmic",
    "title": "太空里能像地球上一样听见声音吗？",
    "answer": "声音需要物质传播。太空接近真空，所以普通声音无法像在空气中一样传播。",
    "followUp": "那宇航员为什么还能互相说话？"
  },
  {
    "id": "wonder-09",
    "category": "SPACE",
    "zone": "cosmic",
    "title": "为什么白天有时候也能看到月亮？",
    "answer": "月亮会反射太阳光。只要月亮在白天地平线上方，而且亮度足够，我们就可能看到它。",
    "followUp": "月亮是不是只在晚上升起？"
  },
  {
    "id": "wonder-10",
    "category": "NATURE",
    "zone": "forest",
    "title": "为什么树叶到了秋天会变色？",
    "answer": "叶绿素逐渐减少以后，原来被绿色遮住的黄色和橙色色素会变得更加明显。",
    "followUp": "为什么不同树的秋叶颜色不同？"
  },
  {
    "id": "wonder-11",
    "category": "INVENTIONS",
    "zone": "inventor",
    "title": "为什么肥皂泡喜欢变成圆形？",
    "answer": "表面张力会让液体表面尽量缩小。在相同体积下，球形的表面积比较小。",
    "followUp": "两个泡泡碰到一起会发生什么？"
  },
  {
    "id": "wonder-12",
    "category": "HUMAN",
    "zone": "human",
    "title": "为什么切洋葱会流眼泪？",
    "answer": "洋葱被切开以后会产生刺激性的挥发物。它们接触眼睛时，会让泪腺分泌更多泪水。",
    "followUp": "为什么把洋葱冷藏以后有时会没那么刺激？"
  },
  {
    "id": "wonder-13",
    "category": "NATURE",
    "zone": "port",
    "title": "海水为什么是咸的？",
    "answer": "雨水和河流会把岩石中的一些矿物离子带进海洋。海水不断蒸发，但盐不会一起蒸发，因此海水含有大量盐类。",
    "followUp": "所有海洋的盐度都完全一样吗？"
  },
  {
    "id": "wonder-14",
    "category": "SPACE",
    "zone": "cosmic",
    "title": "星星为什么会“闪”，但行星通常没那么明显？",
    "answer": "星星距离非常远，看起来像很小的光点。它们的光经过不断运动的大气时，更容易产生明显闪烁。",
    "followUp": "如果到了太空，星星还会这样闪吗？"
  },
  {
    "id": "wonder-15",
    "category": "SPACE",
    "zone": "cosmic",
    "title": "为什么月亮会有圆缺变化？",
    "answer": "月亮有一半一直被太阳照亮。月亮绕地球运动时，我们看到它被照亮部分的角度不断变化，所以出现不同月相。",
    "followUp": "新月时月亮是不是消失了？"
  },
  {
    "id": "wonder-16",
    "category": "SPACE",
    "zone": "cosmic",
    "title": "为什么会有白天和黑夜？",
    "answer": "地球一直在自转。面对太阳的一边是白天，背向太阳的一边是黑夜。",
    "followUp": "地球转一圈大约需要多久？"
  },
  {
    "id": "wonder-17",
    "category": "SPACE",
    "zone": "cosmic",
    "title": "为什么一年会有季节变化？",
    "answer": "地球的自转轴是倾斜的。地球绕太阳运行时，不同地区接受阳光的角度和时间会发生变化。",
    "followUp": "季节主要是因为地球离太阳忽远忽近吗？"
  },
  {
    "id": "wonder-18",
    "category": "SPACE",
    "zone": "cosmic",
    "title": "宇航员为什么会漂浮？",
    "answer": "轨道上的宇航员和飞船都在不断向地球自由下落，但同时速度很快，所以一直“绕着地球掉”，形成失重感。",
    "followUp": "太空里真的完全没有重力吗？"
  },
  {
    "id": "wonder-19",
    "category": "HUMAN",
    "zone": "human",
    "title": "为什么运动以后心跳会变快？",
    "answer": "运动时肌肉需要更多氧气和能量。心脏加快工作，可以更快把血液送到身体各处。",
    "followUp": "休息以后心跳为什么又会慢下来？"
  },
  {
    "id": "wonder-20",
    "category": "HUMAN",
    "zone": "human",
    "title": "为什么辣椒会让嘴巴感觉“热”？",
    "answer": "辣椒中的辣椒素会刺激与热感有关的感觉受体，所以大脑会收到类似“很热”的信号。",
    "followUp": "辣椒真的把嘴巴烫伤了吗？"
  },
  {
    "id": "wonder-21",
    "category": "HUMAN",
    "zone": "human",
    "title": "为什么薄荷让嘴巴感觉凉？",
    "answer": "薄荷中的薄荷醇会刺激与冷感有关的感觉受体，所以我们会产生清凉感。",
    "followUp": "它真的让嘴巴温度下降很多了吗？"
  },
  {
    "id": "wonder-22",
    "category": "HUMAN",
    "zone": "human",
    "title": "为什么我们会起鸡皮疙瘩？",
    "answer": "皮肤下面的小肌肉收缩时，会把毛发拉起来。对毛比较多的动物来说，这可能帮助保暖或让身体看起来更大。",
    "followUp": "人类为什么还保留这种反应？"
  },
  {
    "id": "wonder-23",
    "category": "INVENTIONS",
    "zone": "inventor",
    "title": "为什么拱桥可以承受很大的重量？",
    "answer": "拱形能够把上方的压力沿着弧线传向两侧的桥墩，让力量被更好地分散。",
    "followUp": "为什么很多古桥会使用拱形？"
  },
  {
    "id": "wonder-24",
    "category": "INVENTIONS",
    "zone": "inventor",
    "title": "为什么闪电总是比雷声先被看到？",
    "answer": "光传播得比声音快得多，所以我们先看到闪电，随后才听到雷声。",
    "followUp": "能不能用闪电和雷声之间的时间估计距离？"
  },
  {
    "id": "wonder-25",
    "category": "NATURE",
    "zone": "forest",
    "title": "水坑为什么慢慢消失？",
    "answer": "水会从液体变成水蒸气进入空气，这个过程叫蒸发。",
    "followUp": "太阳很晒和天气凉爽时，哪个更容易蒸发？"
  },
  {
    "id": "wonder-26",
    "category": "INVENTIONS",
    "zone": "inventor",
    "title": "面包为什么会变得蓬松？",
    "answer": "做酵母面包时，酵母会产生二氧化碳气体。气泡被面团包住，让面包慢慢膨胀。",
    "followUp": "如果没有这些气泡，面包会有什么不同？"
  },
  {
    "id": "wonder-27",
    "category": "INVENTIONS",
    "zone": "inventor",
    "title": "肥皂为什么能帮助洗掉油？",
    "answer": "肥皂分子的一端喜欢水，另一端更容易和油脂结合，因此可以帮助油污分散在水里并被冲走。",
    "followUp": "只用清水为什么比较难洗掉油？"
  },
  {
    "id": "wonder-28",
    "category": "ANIMALS",
    "zone": "forest",
    "title": "壁虎为什么能爬墙？",
    "answer": "壁虎脚上有大量非常细小的结构，可以和表面产生很微弱但数量巨大的分子间作用力，帮助它抓住墙面。",
    "followUp": "壁虎是不是靠“胶水”粘在墙上的？"
  }
];
export const wonderCategories:WonderCategory[]=['ANIMALS','SPACE','NATURE','HUMAN','WORLD','INVENTIONS','HISTORY','ART','BIG QUESTIONS'];
export const zones = [
{id:'forest',name:'迷雾森林',en:'MYSTERY FOREST',description:'树叶、动物与自然的小秘密',color:'mint'},
{id:'cosmic',name:'宇宙空间站',en:'COSMIC STATION',description:'抬头看，问题比星星还多',color:'lavender'},
{id:'human',name:'身体实验室',en:'HUMAN LAB',description:'你的身体，是奇妙的世界',color:'coral'},
{id:'time',name:'时光之门',en:'TIME GATE',description:'带着问题，想象过去的生活',color:'yellow'},
{id:'inventor',name:'发明家之城',en:'INVENTOR CITY',description:'看看东西为什么这样工作',color:'sky'},
{id:'port',name:'世界港口',en:'WORLD PORT',description:'向大海与远方出发',color:'sky'},
{id:'idea',name:'点子山',en:'IDEA MOUNTAIN',description:'奇怪问题，脑洞大开',color:'lavender'}
];
