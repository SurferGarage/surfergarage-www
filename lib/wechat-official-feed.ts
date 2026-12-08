/**
 * Surfing Founders 人物访谈 · 微信专栏：横向新闻卡。
 * 常规封面来自 `public/wechat-feed`，重点文章可使用 `public/editorial` 的重构视觉。
 */

import { cleanWechatArticleUrl } from "@/lib/wechat-url";

export type WechatOfficialFeedItem = {
  id: string;
  titleZh: string;
  stageTitleZh: string;
  stageMetaZh: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  publishedAt?: string;
};

const RAW_FEED: WechatOfficialFeedItem[] = [
  {
    id: "wx-01",
    titleZh: "Surfing Founder：在时代浪潮中，感受速度、风险与机会",
    stageTitleZh: "在时代浪潮中，感受速度、风险与机会",
    stageMetaZh: "Surfing Founder · 创刊",
    href: "https://mp.weixin.qq.com/s/KD0CIVjAqbmJL8nTWcxvzw",
    imageSrc: "/wechat-feed/01.png",
    imageAlt: "Surfing Founder 创刊文章封面",
  },
  {
    id: "wx-02",
    titleZh:
      "对话 | 朱烨辉：从传统金融跳向科技金融创业，他说「稳定才是最大的风险」",
    stageTitleZh: "从传统金融跳向科技金融创业，他说「稳定才是最大的风险」",
    stageMetaZh: "朱烨辉 · 科技金融",
    href: "https://mp.weixin.qq.com/s/ALzOklzqnj2sIRlQUgOLtQ",
    imageSrc: "/wechat-feed/02.png",
    imageAlt: "朱烨辉人物访谈文章封面",
  },
  {
    id: "wx-03",
    titleZh: "对话「恒保科技」王文灿：想都是问题，做都是答案 | Surfing Founders",
    stageTitleZh: "想都是问题，做都是答案",
    stageMetaZh: "王文灿 · 恒保科技",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ==&mid=2247483725&idx=1&sn=1633e9e677861dc743e111c566065623&chksm=fec82fc8762d9f5f278f31ad081e8d55b078d9247441a9a5a05cb2119167d1362a377aefa818&scene=126&sessionid=1778737037&subscene=undefined&clicktime=1778763580&enterid=1778763580#rd",
    imageSrc: "/wechat-feed/03.png",
    imageAlt: "王文灿与恒保科技人物访谈文章封面",
  },
  {
    id: "wx-04",
    titleZh:
      "对话「旧棋新弈」李政翰：认为酷的事，必须自己做 | Surfing Founders",
    stageTitleZh: "认为酷的事，必须自己做",
    stageMetaZh: "李政翰 · 旧棋新弈",
    href: "https://mp.weixin.qq.com/s/gFv8kSmMDDD25wMIl613Qg",
    imageSrc: "/editorial/li-zhenghan-cover.png",
    imageAlt: "李政翰旧棋新弈文章的蓝白象棋系统视觉",
  },
  {
    id: "wx-05",
    titleZh:
      "对话「Citrus.AI」Sid：拒绝AI做伴侣，要做AI「监护人」 | Surfing Founders",
    stageTitleZh: "拒绝 AI 做伴侣，要做 AI「监护人」",
    stageMetaZh: "Sid · Citrus.AI",
    href: "https://mp.weixin.qq.com/s/dqk41iYHbX6zK0DA04raAw",
    imageSrc: "/wechat-feed/05.png",
    imageAlt: "Sid 与 Citrus.AI 人物访谈文章封面",
  },
  {
    id: "wx-06",
    titleZh:
      "考到专业第二后，这个大一新生决定休学 | Surfing Founders 对话「VeeVerse.AI」王仕城",
    stageTitleZh: "考到专业第二后，这个大一新生决定休学",
    stageMetaZh: "王仕城 · VeeVerse.AI",
    href: "https://mp.weixin.qq.com/s/5KnKrimRlAZ1PSGsQciiRg",
    imageSrc: "/wechat-feed/06.png",
    imageAlt: "王仕城与 VeeVerse.AI 人物访谈文章封面",
  },
  {
    id: "wx-07",
    titleZh:
      "与其讲百万融资故事，他更想做用户愿意买单的真产品 | Surfing Founders 对话「Natively」Devy Han",
    stageTitleZh: "与其讲百万融资故事，他更想做用户愿意买单的真产品",
    stageMetaZh: "Devy Han · Natively",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ==&mid=2247483780&idx=1&sn=df4ecab78a247ced20202cb05b3f0e98&chksm=fe864e69020f4152504bdc62e760164adf17a4168d2994c41b51ec3c3d7c2d0dde07c2c75643&scene=126&sessionid=1778737037&subscene=undefined&clicktime=1778763619&enterid=1778763619#rd",
    imageSrc: "/wechat-feed/07.png",
    imageAlt: "Devy Han 与 Natively 人物访谈文章封面",
  },
  {
    id: "wx-08",
    titleZh:
      "从小玩硝糖火箭的少年，现在想把世界永存进树脂里 | Surfing Founders 对话「稀树科技」曹瑞翔",
    stageTitleZh: "从小玩硝糖火箭的少年，现在想把世界永存进树脂里",
    stageMetaZh: "曹瑞翔 · 稀树科技",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ==&mid=2247483787&idx=1&sn=f59707a92d2666362207b62be4e5b4ac&chksm=fee31cabc6e05d0447ff4d6d579d1dc29d4b83a0ccf313019da48944ab2a88414fbb3579933c&scene=126&sessionid=1778737037&subscene=undefined&clicktime=1778763628&enterid=1778763628#rd",
    imageSrc: "/wechat-feed/08.png",
    imageAlt: "曹瑞翔与稀树科技人物访谈文章封面",
  },
  {
    id: "wx-09",
    titleZh: "对话尼克·兰德：逃逸、能动性与技术奇点 | 造浪之人",
    stageTitleZh: "逃逸、能动性与技术奇点",
    stageMetaZh: "尼克·兰德 · 造浪之人",
    href: "https://mp.weixin.qq.com/s/_mzUi2P013Rz4XbkK2K1Ew",
    imageSrc: "/wechat-feed/09.png",
    imageAlt: "尼克·兰德对话文章封面",
  },
  {
    id: "wx-10",
    titleZh:
      "3个月10万用户，他让你不再为「抽卡式设计」抓狂 | 浪前对话「Seede.AI」杨沐锦Muji",
    stageTitleZh: "3 个月 10 万用户，他让你不再为「抽卡式设计」抓狂",
    stageMetaZh: "杨沐锦 Muji · Seede.AI",
    href: "https://mp.weixin.qq.com/s/3Udu_QNbidBRSxU5pyKlEA",
    imageSrc: "/video-covers/muji-vol-03.jpg",
    imageAlt: "杨沐锦 Muji 与 Seede.AI 人物访谈文章封面",
  },
  {
    id: "wx-11",
    titleZh:
      "19岁成为硅谷全职工程师，他押中了Agent开发新范式 | 何介然Klein「Trellis」Surfing Founders",
    stageTitleZh: "19 岁成为硅谷全职工程师，他押中了 Agent 开发新范式",
    stageMetaZh: "何介然 Klein · Trellis",
    href: "https://mp.weixin.qq.com/s/5rcC24smfaDHC2FAoaRNjQ",
    imageSrc: "/wechat-feed/10.png",
    imageAlt: "何介然 Klein 与 Trellis 人物访谈文章封面",
  },
  {
    id: "wx-12",
    titleZh:
      "19岁做了8款产品后，她说要创业，就不要怕被抄 | Yiwei「GoGlobal.to」Surfing Founders",
    stageTitleZh: "19 岁做了 8 款产品后，她说创业就不要怕被抄",
    stageMetaZh: "Yiwei · GoGlobal.to",
    href: "https://mp.weixin.qq.com/s/6fsE2v1MGyJ0vw6qlBkd6A",
    imageSrc: "/wechat-feed/12.png",
    imageAlt: "Yiwei 与 GoGlobal.to 人物访谈文章封面",
  },
  {
    id: "wx-13",
    titleZh:
      "22岁千万营收之后，她选择按下人生重启键 | Kiana「济谦AI」Surfing Founders",
    stageTitleZh: "22 岁千万营收之后，她选择按下人生重启键",
    stageMetaZh: "Kiana · 济谦 AI",
    href: "https://mp.weixin.qq.com/s/p928ZFBxBMMiO9uQgd9UwQ",
    imageSrc: "/editorial/kiana-cover.png",
    imageAlt: "Kiana 在室外台阶前的人物照片",
  },
  {
    id: "wx-14",
    titleZh:
      "看过上千份简历后，他发现大厂与初创抢的是一种人 | 泛函 Surfing Founders",
    stageTitleZh: "看过上千份简历后，他发现大厂与初创抢的是一种人",
    stageMetaZh: "泛函 · AI Recruiting",
    href: "https://mp.weixin.qq.com/s/msFP2SiFLQTHdwnuFsBFBQ",
    imageSrc: "/editorial/fanhan-cover.png",
    imageAlt: "泛函在字节跳动活动现场分享",
  },
  {
    id: "wx-15",
    titleZh:
      "从黑客松到真创业，18岁的他想用AI关怀老人 | 刘思哲「守忆科技」Surfing Founders",
    stageTitleZh: "从黑客松到真创业，18岁的他想用AI关怀老人",
    stageMetaZh: "刘思哲 · 守忆科技",
    href: "https://mp.weixin.qq.com/s/WyQ3C3CA8mqI7J7X8JyMiQ",
    imageSrc: "/wechat-feed/15.png",
    imageAlt: "刘思哲与守忆科技人物访谈文章封面",
  },
  {
    id: "wx-16",
    publishedAt: "2026-10-23",
    titleZh:
      "秦岭脚下长大的极客，造了一副通往荒野的外骨骼 | 毛榉「无待动力」Surfing Founders",
    stageTitleZh: "秦岭脚下长大的极客，造了一副通往荒野的外骨骼",
    stageMetaZh: "毛榉 · 无待动力",
    href: "https://mp.weixin.qq.com/s/ofUQgCfM-X3M24cxEAr2UQ",
    imageSrc: "/editorial/mao-ju-wudai-cover.png",
    imageAlt: "毛榉在荒野中的人物访谈封面",
  },
  {
    id: "wx-17",
    publishedAt: "2026-10-26",
    titleZh:
      "独家 | Extra获百万级融资：一个从黑客松社区里长出的产品 | 刘雨杰 Surfing Founder",
    stageTitleZh: "Extra 获百万级融资：一个从黑客松社区里长出的产品",
    stageMetaZh: "刘雨杰 · Extra",
    href: "https://mp.weixin.qq.com/s/2C1-pUL_XVu3VUrL7BF6aw",
    imageSrc: "/editorial/liu-yujie-extra-cover.png",
    imageAlt: "刘雨杰手持麦克风分享的 Extra 人物访谈封面",
  },
  {
    id: "wx-18",
    publishedAt: "2026-10-30",
    titleZh: "从沙特到深圳：一个硬件创业者跨越7000公里做桌面级3D打印回收 | 徐翊丰「Resin Lab」Surfing Founder",
    stageTitleZh: "从沙特到深圳：一个硬件创业者跨越 7000 公里做桌面级 3D 打印回收",
    stageMetaZh: "徐翊丰 · Resin Lab",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ%3D%3D&mid=2247484091&idx=1&sn=be3d75acdc4761f595fcbba3c427e4e0",
    imageSrc: "/editorial/xu-yifeng-resin-lab.jpg",
    imageAlt: "徐翊丰与Resin Lab的浪前访谈封面",
  },
  {
    id: "wx-19",
    publishedAt: "2026-11-07",
    titleZh: "00后哲学生，想把8000万人的记忆保存一千年后 | 刘骁奔「生生科技」｜Surfing Founders",
    stageTitleZh: "00 后哲学生，想把 8000 万人的记忆保存一千年后",
    stageMetaZh: "刘骁奔 · 生生科技",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ%3D%3D&mid=2247484129&idx=1&sn=23fdf551f4c2f7663814b4699000ef39",
    imageSrc: "/editorial/liu-xiaoben-shengsheng.jpg",
    imageAlt: "刘骁奔与生生科技的浪前访谈封面",
  },
  {
    id: "wx-20",
    publishedAt: "2026-11-09",
    titleZh: "02年耶鲁创业者，他想为硅基世界定义下一代通信范式 | 郝君儒「乾径科技」Surfing Founder",
    stageTitleZh: "02 年耶鲁创业者，他想为硅基世界定义下一代通信范式",
    stageMetaZh: "郝君儒 · 乾径科技",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ%3D%3D&mid=2247484154&idx=1&sn=8a210752f5a0d521feabf9c949593967",
    imageSrc: "/editorial/hao-junru-qianjing.jpg",
    imageAlt: "郝君儒与乾径科技的浪前访谈封面",
  },
  {
    id: "wx-21",
    publishedAt: "2026-11-20",
    titleZh: "05年的硬件“试错家”，想造一台“北美版麻将机” | Link刘凯宁「Kirend」Surfing Founder",
    stageTitleZh: "05 年的硬件“试错家”，想造一台“北美版麻将机”",
    stageMetaZh: "刘凯宁 · Kirend",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ%3D%3D&mid=2247484206&idx=1&sn=cd0609c2f72a89dd761dbd6f790f7502",
    imageSrc: "/editorial/liu-kaining-kirend.jpg",
    imageAlt: "刘凯宁与Kirend的浪前访谈封面",
  },
  {
    id: "wx-22",
    publishedAt: "2026-11-23",
    titleZh: "奇绩与深科创同时押注的年轻人，做了只不会说话的AI猫 | 赵梓合「边缘创智」Surfing Founders",
    stageTitleZh: "奇绩与深科创同时押注的年轻人，做了只不会说话的 AI 猫",
    stageMetaZh: "赵梓合 · 边缘创智",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ%3D%3D&mid=2247484234&idx=1&sn=313e9fb296a9d0e0adca64a3a5d5e3b2",
    imageSrc: "/editorial/zhao-zihe-edge.jpg",
    imageAlt: "赵梓合与边缘创智的浪前访谈封面",
  },
  {
    id: "wx-23",
    publishedAt: "2026-11-30",
    titleZh: "素源矩阵获数千万天使轮融资，他想造一座AI原生材料工厂｜韩家乐「素源矩阵」Surfing Founders",
    stageTitleZh: "素源矩阵获数千万天使轮融资，他想造一座 AI 原生材料工厂",
    stageMetaZh: "韩家乐 · 素源矩阵",
    href: "https://mp.weixin.qq.com/s?__biz=MzYyMjg4NTE2NQ%3D%3D&mid=2247484278&idx=1&sn=423b1cb4dbccd2ee42b68337f268849d",
    imageSrc: "/editorial/han-jiale-suyuan.jpg",
    imageAlt: "韩家乐与素源矩阵的浪前访谈封面",
  },
  {
    id: "wx-24",
    publishedAt: "2026-12-04",
    titleZh: "独家 | 当AI开始接管科研执行后，AI4S的下一个机会在ToC | 吕浩然「BitMiracle AI Lab」Surfing Founders",
    stageTitleZh: "当 AI 开始接管科研执行后，AI4S 的下一个机会在 ToC",
    stageMetaZh: "吕浩然 · BitMiracle AI Lab",
    href: "https://mp.weixin.qq.com/s/LAYZIA6fxY6IHbR65YTwIQ",
    imageSrc: "/editorial/lv-haoran-bitmiracle.jpg",
    imageAlt: "吕浩然与BitMiracle AI Lab的浪前访谈封面",
  },
  {
    id: "wx-25",
    publishedAt: "2026-12-07",
    titleZh: "00后清华博士，在端侧让有限的算力跑出最好的智能 | 王拓为「万象智维」｜Surfing Founders",
    stageTitleZh: "00 后清华博士，在端侧让有限的算力跑出最好的智能",
    stageMetaZh: "王拓为 · 万象智维 OmniMind",
    href: "https://mp.weixin.qq.com/s/8oP5_2yir1crB05Sxvpp7A",
    imageSrc: "/editorial/wang-tuowei-omnimind.jpg",
    imageAlt: "王拓为与万象智维 OmniMind的浪前访谈封面",
  },
];

export const WECHAT_OFFICIAL_FEED: WechatOfficialFeedItem[] = RAW_FEED.map(
  (item) => ({
    ...item,
    href: cleanWechatArticleUrl(item.href),
  }),
);

/** 微信专栏默认选中最新一篇（片场右栏封面 / Vol 列表） */
export const LATEST_WECHAT_FEED_ITEM =
  WECHAT_OFFICIAL_FEED[WECHAT_OFFICIAL_FEED.length - 1]!;

export const DEFAULT_WECHAT_FEED_ID = LATEST_WECHAT_FEED_ITEM.id;

/** 公众号目录：触点区「文章」侧栏用。
 * 当前按发布顺序倒序展示（最新在上）；如未来接入真实日期可改 group by month。 */
export const WECHAT_FEED_DIRECTORY: ReadonlyArray<{
  id: string;
  titleZh: string;
  href: string;
  ordinal: string;
}> = WECHAT_OFFICIAL_FEED.slice()
  .reverse()
  .map((item, i, arr) => ({
    id: item.id,
    titleZh: item.titleZh,
    href: item.href,
    ordinal: `Vol.${String(arr.length - i).padStart(2, "0")}`,
  }));
