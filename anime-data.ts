import type { Language } from "./src/i18n"

type AnimeItem = {
  titleZh: string
  titleEn: string
  titleJa: string
  score: number
  commentCount: number
}

type Data = {
  [key: string]: AnimeItem[]
}

const data: Data = {
  "2001": [
    {
      "titleZh": "数码宝贝驯兽师之王",
      "titleEn": "Digimon Tamers",
      "titleJa": "デジモンテイマーズ",
      "score": 8,
      "commentCount": 2592
    },
    {
      "titleZh": "热带雨林的爆笑生活",
      "titleEn": "ジャングルはいつもハレのちグゥ",
      "titleJa": "ジャングルはいつもハレのちグゥ",
      "score": 7.8,
      "commentCount": 2344
    },
    {
      "titleZh": "大～集合！小魔女DoReMi",
      "titleEn": "Mo~tto! Ojamajo Doremi",
      "titleJa": "も〜っと!おジャ魔女どれみ",
      "score": 7.8,
      "commentCount": 283
    },
    {
      "titleZh": "星界的战旗II",
      "titleEn": "Pennon Of The Stars 2",
      "titleJa": "星界の戦旗II",
      "score": 7.6,
      "commentCount": 415
    },
    {
      "titleZh": "水果篮子",
      "titleEn": "Fruits Basket",
      "titleJa": "フルーツバスケット",
      "score": 7.5,
      "commentCount": 2462
    },
    {
      "titleZh": "魔力女管家",
      "titleEn": "Mahoromatic",
      "titleJa": "まほろまてぃっく",
      "score": 7.3,
      "commentCount": 1158
    },
    {
      "titleZh": "人造人009",
      "titleEn": "Cyborg 009",
      "titleJa": "サイボーグ009 THE CYBORG SOLDIER",
      "score": 7.4,
      "commentCount": 56
    },
    {
      "titleZh": "通灵王",
      "titleEn": "SHAMAN KING",
      "titleJa": "シャーマンキング",
      "score": 7.3,
      "commentCount": 1498
    },
    {
      "titleZh": "小小雪精灵",
      "titleEn": "ちっちゃな雪使いシュガー",
      "titleJa": "ちっちゃな雪使いシュガー",
      "score": 7.2,
      "commentCount": 182
    },
    {
      "titleZh": "银河天使",
      "titleEn": "GA",
      "titleJa": "ギャラクシーエンジェル",
      "score": 7.2,
      "commentCount": 281
    },
    {
      "titleZh": "代号17",
      "titleEn": "figure17",
      "titleJa": "フィギュア17 つばさ&ヒカル",
      "score": 7.2,
      "commentCount": 171
    },
    {
      "titleZh": "逮捕令 第二季",
      "titleEn": "Taiho Shichau zo: Second Season",
      "titleJa": "逮捕しちゃうぞ Second Season",
      "score": 7.1,
      "commentCount": 460
    },
    {
      "titleZh": "黑街二人组",
      "titleEn": "NOIR",
      "titleJa": "ノワール",
      "score": 7.1,
      "commentCount": 1030
    },
    {
      "titleZh": "分身战士",
      "titleEn": "s.CRY.ed",
      "titleJa": "スクライド",
      "score": 7.1,
      "commentCount": 395
    },
    {
      "titleZh": "彗星公主",
      "titleEn": "Cosmic Baton Girl",
      "titleJa": "Cosmic Baton Girl コメットさん☆",
      "score": 7.1,
      "commentCount": 122
    },
    {
      "titleZh": "X战记",
      "titleEn": "X -エックス-",
      "titleJa": "X -エックス-",
      "score": 7,
      "commentCount": 812
    },
    {
      "titleZh": "青春草莓蛋",
      "titleEn": "I My Me! Strawberry Egg",
      "titleJa": "あぃまぃみぃ! ストロベリー・エッグ",
      "score": 7,
      "commentCount": 266
    },
    {
      "titleZh": "足球小将GOAL!",
      "titleEn": "キャプテン翼",
      "titleJa": "キャプテン翼",
      "score": 7,
      "commentCount": 249
    },
    {
      "titleZh": "烤焦面包",
      "titleEn": "Kogepan",
      "titleJa": "こげぱん",
      "score": 6.9,
      "commentCount": 112
    },
    {
      "titleZh": "终极地带ZOE",
      "titleEn": "Zone of the Enders: Dolores, I",
      "titleJa": "Z.O.E Dolores, i",
      "score": 6.8,
      "commentCount": 56
    }
  ],
  "2002": [
    {
      "titleZh": "十二国记",
      "titleEn": "Juuni Kokuki",
      "titleJa": "十二国記",
      "score": 8.2,
      "commentCount": 4074
    },
    {
      "titleZh": "小魔女DoReMi 大合奏",
      "titleEn": "Ojamajo Doremi Dokka~n!",
      "titleJa": "おジャ魔女どれみドッカ～ン!",
      "score": 8.2,
      "commentCount": 374
    },
    {
      "titleZh": "萩萩公主",
      "titleEn": "Princess Tutu",
      "titleJa": "プリンセスチュチュ",
      "score": 8,
      "commentCount": 675
    },
    {
      "titleZh": "笑园漫画大王",
      "titleEn": "あずまんが大王 THE ANIMATION",
      "titleJa": "あずまんが大王 THE ANIMATION",
      "score": 7.9,
      "commentCount": 2527
    },
    {
      "titleZh": "花田少年史",
      "titleEn": "花田少年史",
      "titleJa": "花田少年史",
      "score": 7.7,
      "commentCount": 445
    },
    {
      "titleZh": "灰羽联盟",
      "titleEn": "灰羽連盟",
      "titleJa": "灰羽連盟",
      "score": 7.6,
      "commentCount": 2271
    },
    {
      "titleZh": "火影忍者",
      "titleEn": "NARUTO -ナルト-",
      "titleJa": "NARUTO -ナルト-",
      "score": 7.6,
      "commentCount": 8708
    },
    {
      "titleZh": "全金属狂潮",
      "titleEn": "Full Metal Panic!",
      "titleJa": "フルメタル・パニック!",
      "score": 7.6,
      "commentCount": 5743
    },
    {
      "titleZh": "人形电脑天使心",
      "titleEn": "Chobits",
      "titleJa": "ちょびっツ",
      "score": 7.5,
      "commentCount": 5269
    },
    {
      "titleZh": "翼神传说",
      "titleEn": "RahXephon",
      "titleJa": "ラーゼフォン",
      "score": 7.5,
      "commentCount": 1518
    },
    {
      "titleZh": "宝可梦 超世代",
      "titleEn": "Pokemon Advanced Generation Series",
      "titleJa": "ポケットモンスター アドバンスジェネレーション",
      "score": 7.5,
      "commentCount": 1571
    },
    {
      "titleZh": "机动战士高达SEED",
      "titleEn": "機動戦士ガンダムSEED",
      "titleJa": "機動戦士ガンダムSEED",
      "score": 7.3,
      "commentCount": 4600
    },
    {
      "titleZh": "鲁邦三世 Episode:0 初次交锋",
      "titleEn": "ルパン三世 EPISODE:0 ファーストコンタクト",
      "titleJa": "ルパン三世 EPISODE:0 ファーストコンタクト",
      "score": 7.4,
      "commentCount": 175
    },
    {
      "titleZh": "数码宝贝无限地带",
      "titleEn": "Digimon Frontier",
      "titleJa": "デジモンフロンティア",
      "score": 7.3,
      "commentCount": 1574
    },
    {
      "titleZh": "我们这一家",
      "titleEn": "あたしンち",
      "titleJa": "あたしンち",
      "score": 7.4,
      "commentCount": 267
    },
    {
      "titleZh": "银河天使Z",
      "titleEn": "Galaxy Angel Z",
      "titleJa": "ギャラクシーエンジェルZ",
      "score": 7.3,
      "commentCount": 179
    },
    {
      "titleZh": "银河天使A",
      "titleEn": "ギャラクシーエンジェルA",
      "titleJa": "ギャラクシーエンジェルA",
      "score": 7.3,
      "commentCount": 147
    },
    {
      "titleZh": "安倍桥魔法☆商店街",
      "titleEn": "アベノ橋魔法☆商店街",
      "titleJa": "アベノ橋魔法☆商店街",
      "score": 7.2,
      "commentCount": 746
    },
    {
      "titleZh": "魔力女管家～更美丽的事物～",
      "titleEn": "まほろまてぃっく 〜もっと美しいもの〜",
      "titleJa": "まほろまてぃっく 〜もっと美しいもの〜",
      "score": 7.2,
      "commentCount": 699
    },
    {
      "titleZh": "天使特警",
      "titleEn": "Kiddy Grade",
      "titleJa": "キディ・グレイド",
      "score": 7.2,
      "commentCount": 317
    }
  ],
  "2003": [
    {
      "titleZh": "钢之炼金术师",
      "titleEn": "Hagane no Renkinjutsushi",
      "titleJa": "鋼の錬金術師",
      "score": 8.2,
      "commentCount": 9734
    },
    {
      "titleZh": "星空清理者",
      "titleEn": "ΠΛΑΝΗΤΕΣ",
      "titleJa": "プラネテス",
      "score": 8.2,
      "commentCount": 3670
    },
    {
      "titleZh": "全金属狂潮 校园篇",
      "titleEn": "Full Metal Panic? Fumoffu",
      "titleJa": "フルメタル・パニック? ふもっふ",
      "score": 8.1,
      "commentCount": 6335
    },
    {
      "titleZh": "奇诺之旅",
      "titleEn": "Kino no Tabi",
      "titleJa": "キノの旅 -the Beautiful World-",
      "score": 8.1,
      "commentCount": 5191
    },
    {
      "titleZh": "神枪少女",
      "titleEn": "GUNSLINGER GIRL",
      "titleJa": "GUNSLINGER GIRL",
      "score": 7.8,
      "commentCount": 2415
    },
    {
      "titleZh": "铳墓",
      "titleEn": "GUNGRAVE",
      "titleJa": "ガングレイヴ",
      "score": 7.7,
      "commentCount": 1148
    },
    {
      "titleZh": "最终流放",
      "titleEn": "LAST EXILE",
      "titleJa": "LAST EXILE",
      "score": 7.7,
      "commentCount": 2298
    },
    {
      "titleZh": "明日的娜嘉",
      "titleEn": "Tomorrow's nadja",
      "titleJa": "明日のナージャ",
      "score": 7.5,
      "commentCount": 312
    },
    {
      "titleZh": "金色的卡修",
      "titleEn": "金色のガッシュベル!!",
      "titleJa": "金色のガッシュベル!!",
      "score": 7.4,
      "commentCount": 424
    },
    {
      "titleZh": "魁！！库洛马迪高校",
      "titleEn": "Cromartie High School",
      "titleJa": "魁!!クロマティ高校",
      "score": 7.4,
      "commentCount": 444
    },
    {
      "titleZh": "狼雨",
      "titleEn": "WOLF'S RAIN",
      "titleJa": "WOLF'S RAIN",
      "score": 7.4,
      "commentCount": 890
    },
    {
      "titleZh": "圣枪修女",
      "titleEn": "CHRONO CRUSADE",
      "titleJa": "クロノクルセイド",
      "score": 7.4,
      "commentCount": 1167
    },
    {
      "titleZh": "第一神拳 冠军之路",
      "titleEn": "はじめの一歩 Champion Road",
      "titleJa": "はじめの一歩 Champion Road",
      "score": 7.5,
      "commentCount": 79
    },
    {
      "titleZh": "机魂末世录",
      "titleEn": "TEXHNOLYZE",
      "titleJa": "TEXHNOLYZE",
      "score": 7.4,
      "commentCount": 426
    },
    {
      "titleZh": "铁臂阿童木",
      "titleEn": "ASTRO BOY 鉄腕アトム",
      "titleJa": "ASTRO BOY 鉄腕アトム",
      "score": 7.4,
      "commentCount": 736
    },
    {
      "titleZh": "人鱼之森",
      "titleEn": "Mermaid's Forest",
      "titleJa": "高橋留美子劇場 人魚の森",
      "score": 7.2,
      "commentCount": 643
    },
    {
      "titleZh": "宇宙星路",
      "titleEn": "Stellvia Of The Universe",
      "titleJa": "宇宙のステルヴィア",
      "score": 7.2,
      "commentCount": 302
    },
    {
      "titleZh": "废弃公主",
      "titleEn": "Scrapped Princess",
      "titleJa": "スクラップド・プリンセス",
      "score": 7.2,
      "commentCount": 966
    },
    {
      "titleZh": "鲁邦三世 宝物返还大作战",
      "titleEn": "ルパン三世 お宝返却大作戦!!",
      "titleJa": "ルパン三世 お宝返却大作戦!!",
      "score": 7.2,
      "commentCount": 119
    },
    {
      "titleZh": "新撰组异闻录 铁",
      "titleEn": "PEACE MAKER 鐵",
      "titleJa": "PEACE MAKER 鐵",
      "score": 7.2,
      "commentCount": 693
    }
  ],
  "2004": [
    {
      "titleZh": "混沌武士",
      "titleEn": "SAMURAI CHAMPLOO",
      "titleJa": "サムライチャンプルー",
      "score": 8.5,
      "commentCount": 10760
    },
    {
      "titleZh": "怪物",
      "titleEn": "MONSTER",
      "titleJa": "MONSTER",
      "score": 8.2,
      "commentCount": 4364
    },
    {
      "titleZh": "妄想代理人",
      "titleEn": "Paranoia Agent",
      "titleJa": "妄想代理人",
      "score": 8,
      "commentCount": 4681
    },
    {
      "titleZh": "校园迷糊大王",
      "titleEn": "School Rumble",
      "titleJa": "スクールランブル",
      "score": 8,
      "commentCount": 4357
    },
    {
      "titleZh": "现视研",
      "titleEn": "THE SOCIETY FOR THE STUDY OF MODERN VISUAL CULTURE",
      "titleJa": "げんしけん",
      "score": 7.8,
      "commentCount": 3782
    },
    {
      "titleZh": "圣母在上 春",
      "titleEn": "マリア様がみてる 〜春〜",
      "titleJa": "マリア様がみてる 〜春〜",
      "score": 7.8,
      "commentCount": 1122
    },
    {
      "titleZh": "摇滚新乐团",
      "titleEn": "BECK: Mongolian Chop Squad",
      "titleJa": "BECK",
      "score": 7.7,
      "commentCount": 1440
    },
    {
      "titleZh": "圣母在上",
      "titleEn": "マリア様がみてる",
      "titleJa": "マリア様がみてる",
      "score": 7.7,
      "commentCount": 1620
    },
    {
      "titleZh": "棋魂特别篇 迈向北斗杯之路",
      "titleEn": "ヒカルの碁スペシャル 北斗杯への道",
      "titleJa": "ヒカルの碁スペシャル 北斗杯への道",
      "score": 7.6,
      "commentCount": 926
    },
    {
      "titleZh": "风人物语",
      "titleEn": "Fūjin Monogatari",
      "titleJa": "風人物語",
      "score": 7.6,
      "commentCount": 748
    },
    {
      "titleZh": "苍穹之法芙娜",
      "titleEn": "蒼穹のファフナー",
      "titleJa": "蒼穹のファフナー",
      "score": 7.5,
      "commentCount": 2005
    },
    {
      "titleZh": "怪医黑杰克",
      "titleEn": "Black Jack TV",
      "titleJa": "ブラック・ジャック",
      "score": 7.5,
      "commentCount": 650
    },
    {
      "titleZh": "头文字D Fourth Stage",
      "titleEn": "Initial D Fourth Stage",
      "titleJa": "頭文字D Fourth Stage",
      "score": 7.4,
      "commentCount": 1123
    },
    {
      "titleZh": "Keroro军曹",
      "titleEn": "Keroro Gunsō",
      "titleJa": "ケロロ軍曹",
      "score": 7.4,
      "commentCount": 1504
    },
    {
      "titleZh": "魔法少女奈叶",
      "titleEn": "魔法少女リリカルなのは",
      "titleJa": "魔法少女リリカルなのは",
      "score": 7.4,
      "commentCount": 3516
    },
    {
      "titleZh": "棒球大联盟 第一季",
      "titleEn": "MAJOR 1st season",
      "titleJa": "メジャー 第1シリーズ",
      "score": 7.4,
      "commentCount": 301
    },
    {
      "titleZh": "岩窟王",
      "titleEn": "Gankutsuou",
      "titleJa": "巖窟王",
      "score": 7.3,
      "commentCount": 726
    },
    {
      "titleZh": "妖精的旋律",
      "titleEn": "Elfen Lied",
      "titleJa": "エルフェンリート",
      "score": 7.3,
      "commentCount": 6032
    },
    {
      "titleZh": "蔷薇少女",
      "titleEn": "Rozen Maiden",
      "titleJa": "ローゼンメイデン",
      "score": 7.3,
      "commentCount": 4595
    },
    {
      "titleZh": "舞-HiME",
      "titleEn": "舞-HiME",
      "titleJa": "舞-HiME",
      "score": 7.3,
      "commentCount": 1826
    }
  ],
  "2005": [
    {
      "titleZh": "哆啦A梦",
      "titleEn": "Doraemon (2005)",
      "titleJa": "ドラえもん",
      "score": 8.5,
      "commentCount": 5825
    },
    {
      "titleZh": "蜂蜜与四叶草",
      "titleEn": "Honey and Clover",
      "titleJa": "ハチミツとクローバー",
      "score": 8.4,
      "commentCount": 5634
    },
    {
      "titleZh": "水星领航员",
      "titleEn": "ARIA The ANIMATION",
      "titleJa": "ARIA The ANIMATION",
      "score": 8.2,
      "commentCount": 4417
    },
    {
      "titleZh": "交响诗篇",
      "titleEn": "Eureka Seven",
      "titleJa": "交響詩篇エウレカセブン",
      "score": 8,
      "commentCount": 4059
    },
    {
      "titleZh": "AIR",
      "titleEn": "AIR",
      "titleJa": "AIR",
      "score": 8,
      "commentCount": 13054
    },
    {
      "titleZh": "勇者王GaoGaiGar Final Grand Glorious Gathering",
      "titleEn": "勇者王ガオガイガーFINAL GRAND GLORIOUS GATHERING",
      "titleJa": "勇者王ガオガイガーFINAL GRAND GLORIOUS GATHERING",
      "score": 8,
      "commentCount": 335
    },
    {
      "titleZh": "搞笑漫画日和",
      "titleEn": "Gyagu Manga Biyori",
      "titleJa": "ギャグマンガ日和",
      "score": 7.8,
      "commentCount": 6381
    },
    {
      "titleZh": "全金属狂潮 The Second Raid",
      "titleEn": "Full Metal Panic! The Second Raid",
      "titleJa": "フルメタル・パニック! The Second Raid",
      "score": 7.8,
      "commentCount": 4634
    },
    {
      "titleZh": "草莓棉花糖",
      "titleEn": "Strawberry Marshmallow",
      "titleJa": "苺ましまろ",
      "score": 7.8,
      "commentCount": 3772
    },
    {
      "titleZh": "AIR 夏季篇",
      "titleEn": "AIR IN SUMMER",
      "titleJa": "AIR IN SUMMER",
      "score": 7.8,
      "commentCount": 4410
    },
    {
      "titleZh": "斗牌传说",
      "titleEn": "闘牌伝説アカギ 〜闇に舞い降りた天才〜",
      "titleJa": "闘牌伝説アカギ 〜闇に舞い降りた天才〜",
      "score": 7.8,
      "commentCount": 2784
    },
    {
      "titleZh": "魔法少女奈叶A's",
      "titleEn": "魔法少女リリカルなのはA's",
      "titleJa": "魔法少女リリカルなのはA's",
      "score": 7.7,
      "commentCount": 2938
    },
    {
      "titleZh": "苍穹之法芙娜 RIGHT OF LEFT",
      "titleEn": "蒼穹のファフナー RIGHT OF LEFT",
      "titleJa": "蒼穹のファフナー RIGHT OF LEFT",
      "score": 7.7,
      "commentCount": 1198
    },
    {
      "titleZh": "甲贺忍法帖",
      "titleEn": "バジリスク ～甲賀忍法帖～",
      "titleJa": "バジリスク ～甲賀忍法帖～",
      "score": 7.6,
      "commentCount": 2268
    },
    {
      "titleZh": "玻璃假面",
      "titleEn": "ガラスの仮面",
      "titleJa": "ガラスの仮面",
      "score": 7.6,
      "commentCount": 358
    },
    {
      "titleZh": "不可思议的教室",
      "titleEn": "Pani Poni Dash!",
      "titleJa": "ぱにぽにだっしゅ!",
      "score": 7.6,
      "commentCount": 1197
    },
    {
      "titleZh": "双恋 Alternative",
      "titleEn": "Twin Love 2",
      "titleJa": "フタコイ オルタナティブ",
      "score": 7.5,
      "commentCount": 1466
    },
    {
      "titleZh": "神是中学生",
      "titleEn": "kamichu",
      "titleJa": "かみちゅ!",
      "score": 7.4,
      "commentCount": 1191
    },
    {
      "titleZh": "蔷薇少女 梦之终结",
      "titleEn": "Rozen Maiden träumend",
      "titleJa": "ローゼンメイデン・トロイメント",
      "score": 7.3,
      "commentCount": 2878
    },
    {
      "titleZh": "我的女神",
      "titleEn": "ああっ女神さまっ",
      "titleJa": "ああっ女神さまっ",
      "score": 7.2,
      "commentCount": 1178
    }
  ],
  "2006": [
    {
      "titleZh": "蜂蜜与四叶草II",
      "titleEn": "ハチミツとクローバー II",
      "titleJa": "ハチミツとクローバー II",
      "score": 8.5,
      "commentCount": 4369
    },
    {
      "titleZh": "死亡笔记",
      "titleEn": "DEATH NOTE",
      "titleJa": "DEATH NOTE",
      "score": 8.4,
      "commentCount": 24411
    },
    {
      "titleZh": "攻壳机动队 S.A.C. Solid State Society",
      "titleEn": "攻殻機動隊 STAND ALONE COMPLEX Solid State Society",
      "titleJa": "攻殻機動隊 STAND ALONE COMPLEX Solid State Society",
      "score": 8.4,
      "commentCount": 3751
    },
    {
      "titleZh": "Code Geass 反叛的鲁路修",
      "titleEn": "Code Geass: Lelouch of the Rebellion",
      "titleJa": "コードギアス 反逆のルルーシュ",
      "score": 8.3,
      "commentCount": 21416
    },
    {
      "titleZh": "水星领航员 第二季",
      "titleEn": "ARIA The NATURAL",
      "titleJa": "ARIA The NATURAL",
      "score": 8.3,
      "commentCount": 2658
    },
    {
      "titleZh": "欢迎加入NHK！",
      "titleEn": "N・H・Kにようこそ！",
      "titleJa": "N・H・Kにようこそ！",
      "score": 8.2,
      "commentCount": 8552
    },
    {
      "titleZh": "凉宫春日的忧郁",
      "titleEn": "涼宮ハルヒの憂鬱",
      "titleJa": "涼宮ハルヒの憂鬱",
      "score": 8.2,
      "commentCount": 18388
    },
    {
      "titleZh": "寒蝉鸣泣之时",
      "titleEn": "When They Cry",
      "titleJa": "ひぐらしのなく頃に",
      "score": 8,
      "commentCount": 14736
    },
    {
      "titleZh": "黑礁 The Second Barrage",
      "titleEn": "BLACK LAGOON The Second Barrage",
      "titleJa": "BLACK LAGOON The Second Barrage",
      "score": 7.9,
      "commentCount": 4970
    },
    {
      "titleZh": "娜娜",
      "titleEn": "NANA－ナナ－",
      "titleJa": "NANA－ナナ－",
      "score": 7.9,
      "commentCount": 3823
    },
    {
      "titleZh": "校园迷糊大王 二学期",
      "titleEn": "School Rumble 2",
      "titleJa": "スクールランブル 二学期",
      "score": 7.8,
      "commentCount": 2881
    },
    {
      "titleZh": "监狱兔 第一季",
      "titleEn": "Усавич",
      "titleJa": "Usavich",
      "score": 7.8,
      "commentCount": 4525
    },
    {
      "titleZh": "黑礁",
      "titleEn": "BLACK LAGOON",
      "titleJa": "BLACK LAGOON",
      "score": 7.8,
      "commentCount": 5868
    },
    {
      "titleZh": "HOLiC",
      "titleEn": "HOLiC",
      "titleJa": "HOLiC",
      "score": 7.8,
      "commentCount": 4223
    },
    {
      "titleZh": "Kanon",
      "titleEn": "Kanon",
      "titleJa": "Kanon",
      "score": 7.7,
      "commentCount": 7204
    },
    {
      "titleZh": "搞笑漫画日和2",
      "titleEn": "Gyagu Manga Biyori Season 2",
      "titleJa": "ギャグマンガ日和2",
      "score": 7.7,
      "commentCount": 3240
    },
    {
      "titleZh": "宝可梦 钻石&珍珠",
      "titleEn": "Pokemon Diamond & Pearl",
      "titleJa": "ポケットモンスター ダイヤモンド&パール",
      "score": 7.7,
      "commentCount": 1520
    },
    {
      "titleZh": "樱兰高校男公关部",
      "titleEn": "Ouran High School Host Club",
      "titleJa": "桜蘭高校ホスト部",
      "score": 7.6,
      "commentCount": 5580
    },
    {
      "titleZh": "兽爪",
      "titleEn": "Kemonozume",
      "titleJa": "ケモノヅメ",
      "score": 7.6,
      "commentCount": 1165
    },
    {
      "titleZh": "西蒙",
      "titleEn": "Simoun",
      "titleJa": "シムーン",
      "score": 7.6,
      "commentCount": 648
    }
  ],
  "2007": [
    {
      "titleZh": "CLANNAD",
      "titleEn": "CLANNAD -クラナド-",
      "titleJa": "CLANNAD -クラナド-",
      "score": 8.4,
      "commentCount": 27085
    },
    {
      "titleZh": "幸运星",
      "titleEn": "Lucky Star",
      "titleJa": "らき☆すた",
      "score": 8.3,
      "commentCount": 18181
    },
    {
      "titleZh": "物怪",
      "titleEn": "Mononoke",
      "titleJa": "モノノ怪",
      "score": 8.2,
      "commentCount": 4189
    },
    {
      "titleZh": "永生之酒",
      "titleEn": "BACCANO!",
      "titleJa": "BACCANO! -バッカーノ!-",
      "score": 8.2,
      "commentCount": 11339
    },
    {
      "titleZh": "寒蝉鸣泣之时 解",
      "titleEn": "ひぐらしのなく頃に解",
      "titleJa": "ひぐらしのなく頃に解",
      "score": 8.1,
      "commentCount": 12452
    },
    {
      "titleZh": "电脑线圈",
      "titleEn": "Den-noh Coil",
      "titleJa": "電脳コイル",
      "score": 8.1,
      "commentCount": 4711
    },
    {
      "titleZh": "王牌投手 振臂高挥",
      "titleEn": "おおきく振りかぶって",
      "titleJa": "おおきく振りかぶって",
      "score": 8.1,
      "commentCount": 2096
    },
    {
      "titleZh": "交响情人梦",
      "titleEn": "Nodame Cantabile",
      "titleJa": "のだめカンタービレ",
      "score": 8,
      "commentCount": 2779
    },
    {
      "titleZh": "DARKER THAN BLACK -黑之契约者-",
      "titleEn": "Darker Than Black: Kuro no Keiyakusha",
      "titleJa": "DARKER THAN BLACK -黒の契約者-",
      "score": 7.9,
      "commentCount": 9741
    },
    {
      "titleZh": "悠久之翼",
      "titleEn": "ef1",
      "titleJa": "ef - a tale of memories.",
      "score": 7.9,
      "commentCount": 6808
    },
    {
      "titleZh": "赌博默示录",
      "titleEn": "逆境無頼カイジ Ultimate Survivor",
      "titleJa": "逆境無頼カイジ Ultimate Survivor",
      "score": 7.9,
      "commentCount": 6343
    },
    {
      "titleZh": "精灵守护者",
      "titleEn": "Moribito: Guardian of the Spirit",
      "titleJa": "精霊の守り人",
      "score": 7.9,
      "commentCount": 1800
    },
    {
      "titleZh": "剑豪生死斗",
      "titleEn": "Shigurui",
      "titleJa": "シグルイ",
      "score": 7.8,
      "commentCount": 1636
    },
    {
      "titleZh": "现视研2",
      "titleEn": "げんしけん2",
      "titleJa": "げんしけん2",
      "score": 7.8,
      "commentCount": 2843
    },
    {
      "titleZh": "再见绝望先生",
      "titleEn": "Sayonara Zetsubou-sensei",
      "titleJa": "さよなら絶望先生",
      "score": 7.8,
      "commentCount": 5795
    },
    {
      "titleZh": "机动战士高达00",
      "titleEn": "機動戦士ガンダム00",
      "titleJa": "機動戦士ガンダム00",
      "score": 7.6,
      "commentCount": 6162
    },
    {
      "titleZh": "南家三姐妹",
      "titleEn": "みなみけ",
      "titleJa": "みなみけ",
      "score": 7.6,
      "commentCount": 6710
    },
    {
      "titleZh": "火影忍者疾风传",
      "titleEn": "Naruto Shippuden",
      "titleJa": "NARUTO -ナルト- 疾風伝",
      "score": 7.6,
      "commentCount": 7668
    },
    {
      "titleZh": "悲惨世界 少女珂赛特",
      "titleEn": "Les Miserables",
      "titleJa": "レ･ミゼラブル 少女コゼット",
      "score": 7.6,
      "commentCount": 335
    },
    {
      "titleZh": "向阳素描",
      "titleEn": "Hidamari Sketch",
      "titleJa": "ひだまりスケッチ",
      "score": 7.5,
      "commentCount": 1993
    }
  ],
  "2008": [
    {
      "titleZh": "水星领航员 第三季",
      "titleEn": "ARIA The ORIGINATION",
      "titleJa": "ARIA The ORIGINATION",
      "score": 8.7,
      "commentCount": 2771
    },
    {
      "titleZh": "Code Geass 反叛的鲁路修R2",
      "titleEn": "Code Geass: Lelouch of the Rebellion R2",
      "titleJa": "コードギアス 反逆のルルーシュR2",
      "score": 8.3,
      "commentCount": 17884
    },
    {
      "titleZh": "悠久之翼2",
      "titleEn": "ef2",
      "titleJa": "ef - a tale of melodies.",
      "score": 8.1,
      "commentCount": 5828
    },
    {
      "titleZh": "龙与虎",
      "titleEn": "TIGER×DRAGON！",
      "titleJa": "とらドラ！",
      "score": 8,
      "commentCount": 26675
    },
    {
      "titleZh": "夏目友人帐",
      "titleEn": "Natsume's Book of Friends",
      "titleJa": "夏目友人帳",
      "score": 8,
      "commentCount": 11640
    },
    {
      "titleZh": "海马",
      "titleEn": "Kaiba",
      "titleJa": "カイバ",
      "score": 8,
      "commentCount": 2321
    },
    {
      "titleZh": "游戏王5D's",
      "titleEn": "遊☆戯☆王5D's",
      "titleJa": "遊☆戯☆王5D's",
      "score": 7.9,
      "commentCount": 2178
    },
    {
      "titleZh": "×××HOLiC◆继",
      "titleEn": "×××HOLiC◆継",
      "titleJa": "×××HOLiC◆継",
      "score": 7.9,
      "commentCount": 3105
    },
    {
      "titleZh": "狼与香辛料",
      "titleEn": "Spice and Wolf",
      "titleJa": "狼と香辛料",
      "score": 7.8,
      "commentCount": 11608
    },
    {
      "titleZh": "天体战士",
      "titleEn": "天体戦士サンレッド",
      "titleJa": "天体戦士サンレッド",
      "score": 7.9,
      "commentCount": 1321
    },
    {
      "titleZh": "俗・再见绝望先生",
      "titleEn": "Zoku Sayonara Zetsubou-sensei",
      "titleJa": "俗・さよなら絶望先生",
      "score": 7.8,
      "commentCount": 3742
    },
    {
      "titleZh": "超智游戏",
      "titleEn": "ONE OUTS Nobody wins, but I!",
      "titleJa": "ONE OUTS -ワンナウツ-",
      "score": 7.8,
      "commentCount": 1887
    },
    {
      "titleZh": "搞笑漫画日和3",
      "titleEn": "Gyagu Manga Biyori Season 3",
      "titleJa": "ギャグマンガ日和3",
      "score": 7.7,
      "commentCount": 3173
    },
    {
      "titleZh": "向阳素描×365",
      "titleEn": "ひだまりスケッチ×365",
      "titleJa": "ひだまりスケッチ×365",
      "score": 7.7,
      "commentCount": 1497
    },
    {
      "titleZh": "交响情人梦 巴黎篇",
      "titleEn": "のだめカンタービレ 巴里編",
      "titleJa": "のだめカンタービレ 巴里編",
      "score": 7.7,
      "commentCount": 1750
    },
    {
      "titleZh": "原罪的卡辛",
      "titleEn": "CASSHERN Sins",
      "titleJa": "キャシャーンSins",
      "score": 7.6,
      "commentCount": 699
    },
    {
      "titleZh": "食灵-零-",
      "titleEn": "GA-REI -zero-",
      "titleJa": "喰霊-零-",
      "score": 7.6,
      "commentCount": 4821
    },
    {
      "titleZh": "机动战士高达00 第二季",
      "titleEn": "Mobile Suit Gundam 00 Second Season",
      "titleJa": "機動戦士ガンダム00 セカンドシーズン",
      "score": 7.5,
      "commentCount": 5381
    },
    {
      "titleZh": "甜甜私房猫",
      "titleEn": "チーズスイートホーム",
      "titleJa": "チーズスイートホーム",
      "score": 7.5,
      "commentCount": 996
    },
    {
      "titleZh": "闪电十一人",
      "titleEn": "イナズマイレブン",
      "titleJa": "イナズマイレブン",
      "score": 7.5,
      "commentCount": 657
    }
  ],
  "2009": [
    {
      "titleZh": "化物语",
      "titleEn": "Bakemonogatari",
      "titleJa": "化物語",
      "score": 8.4,
      "commentCount": 23987
    },
    {
      "titleZh": "轻音少女",
      "titleEn": "K-ON!",
      "titleJa": "けいおん！",
      "score": 8.3,
      "commentCount": 29193
    },
    {
      "titleZh": "四叶游戏",
      "titleEn": "CROSS GAME",
      "titleJa": "クロスゲーム",
      "score": 8.1,
      "commentCount": 1409
    },
    {
      "titleZh": "凉宫春日的忧郁 2009",
      "titleEn": "The Melancholy of Haruhi Suzumiya (2009)",
      "titleJa": "涼宮ハルヒの憂鬱",
      "score": 8,
      "commentCount": 19242
    },
    {
      "titleZh": "续 夏目友人帐",
      "titleEn": "Natsume's Book of Friends Season 2",
      "titleJa": "続 夏目友人帳",
      "score": 8,
      "commentCount": 7798
    },
    {
      "titleZh": "天体战士 第2期",
      "titleEn": "天体戦士サンレッド 第2期",
      "titleJa": "天体戦士サンレッド 第2期",
      "score": 7.9,
      "commentCount": 893
    },
    {
      "titleZh": "狼与香辛料 第二季",
      "titleEn": "Spice and Wolf II",
      "titleJa": "狼と香辛料Ⅱ",
      "score": 7.8,
      "commentCount": 8218
    },
    {
      "titleZh": "圣母在上 第4季",
      "titleEn": "マリア様がみてる 4thシーズン",
      "titleJa": "マリア様がみてる 4thシーズン",
      "score": 7.8,
      "commentCount": 998
    },
    {
      "titleZh": "忏・再见绝望先生",
      "titleEn": "Zan Sayonara Zetsubou-sensei",
      "titleJa": "懺・さよなら絶望先生",
      "score": 7.8,
      "commentCount": 2998
    },
    {
      "titleZh": "第一神拳 New Challenger",
      "titleEn": "はじめの一歩 New Challenger",
      "titleJa": "はじめの一歩 New Challenger",
      "score": 7.8,
      "commentCount": 239
    },
    {
      "titleZh": "空中秋千",
      "titleEn": "Kuuchuu Buranko",
      "titleJa": "空中ブランコ",
      "score": 7.6,
      "commentCount": 873
    },
    {
      "titleZh": "龙珠改",
      "titleEn": "ドラゴンボール改",
      "titleJa": "ドラゴンボール改",
      "score": 7.6,
      "commentCount": 1555
    },
    {
      "titleZh": "好想告诉你",
      "titleEn": "Kimi ni Todoke: From Me to You",
      "titleJa": "君に届け",
      "score": 7.6,
      "commentCount": 5820
    },
    {
      "titleZh": "来来猫",
      "titleEn": "くるねこ",
      "titleJa": "くるねこ",
      "score": 7.7,
      "commentCount": 306
    },
    {
      "titleZh": "犬夜叉 完结篇",
      "titleEn": "InuYasha: The Final Act",
      "titleJa": "犬夜叉 完結編",
      "score": 7.6,
      "commentCount": 2803
    },
    {
      "titleZh": "甜甜私房猫 第二季",
      "titleEn": "Chi's New Address",
      "titleJa": "チーズスイートホーム あたらしいおうち",
      "score": 7.6,
      "commentCount": 506
    },
    {
      "titleZh": "某科学的超电磁炮",
      "titleEn": "Toaru Kagaku no Railgun",
      "titleJa": "とある科学の超電磁砲",
      "score": 7.5,
      "commentCount": 22376
    },
    {
      "titleZh": "天才麻将少女",
      "titleEn": "咲-Saki-",
      "titleJa": "咲-Saki-",
      "score": 7.5,
      "commentCount": 6683
    },
    {
      "titleZh": "东之伊甸",
      "titleEn": "Eden of The East",
      "titleJa": "東のエデン",
      "score": 7.5,
      "commentCount": 5155
    },
    {
      "titleZh": "青之文学",
      "titleEn": "Blue Literature Series",
      "titleJa": "青い文学シリーズ",
      "score": 7.5,
      "commentCount": 2436
    }
  ],
  "2010": [
    {
      "titleZh": "轻音少女 第二季",
      "titleEn": "K-ON!!",
      "titleJa": "けいおん！！",
      "score": 8.4,
      "commentCount": 23723
    },
    {
      "titleZh": "战斗之魂Brave",
      "titleEn": "Battle Spirits Brave",
      "titleJa": "バトルスピリッツ ブレイヴ",
      "score": 8.3,
      "commentCount": 247
    },
    {
      "titleZh": "王牌投手 振臂高挥～夏日大会篇～",
      "titleEn": "Big Windup! The Summer Tournament",
      "titleJa": "おおきく振りかぶって～夏の大会編～",
      "score": 8.1,
      "commentCount": 1557
    },
    {
      "titleZh": "Heart Catch 光之美少女！",
      "titleEn": "Heart Catch Precure!",
      "titleJa": "ハートキャッチプリキュア!",
      "score": 8.1,
      "commentCount": 1336
    },
    {
      "titleZh": "吊带袜天使",
      "titleEn": "Panty＆Stocking with Garterbelt",
      "titleJa": "Panty & Stocking with Garterbelt",
      "score": 8,
      "commentCount": 13513
    },
    {
      "titleZh": "爆漫王。",
      "titleEn": "BAKUMAN。",
      "titleJa": "バクマン。",
      "score": 8,
      "commentCount": 6940
    },
    {
      "titleZh": "无头骑士异闻录",
      "titleEn": "DRRR!!",
      "titleJa": "デュラララ!!",
      "score": 7.9,
      "commentCount": 13811
    },
    {
      "titleZh": "交响情人梦Finale",
      "titleEn": "のだめカンタービレ フィナーレ",
      "titleJa": "のだめカンタービレ フィナーレ",
      "score": 7.9,
      "commentCount": 1902
    },
    {
      "titleZh": "女仆咖啡厅",
      "titleEn": "Soredemo Machi wa Mawatteiru",
      "titleJa": "それでも町は廻っている",
      "score": 7.8,
      "commentCount": 5465
    },
    {
      "titleZh": "向阳素描×☆☆☆",
      "titleEn": "Hidamari Sketch x Hoshimittsu",
      "titleJa": "ひだまりスケッチ×☆☆☆",
      "score": 7.7,
      "commentCount": 1398
    },
    {
      "titleZh": "刀语",
      "titleEn": "刀語",
      "titleJa": "刀語",
      "score": 7.6,
      "commentCount": 4360
    },
    {
      "titleZh": "来来猫 第二季",
      "titleEn": "くるねこ Season2",
      "titleJa": "くるねこ Season2",
      "score": 7.7,
      "commentCount": 233
    },
    {
      "titleZh": "江户盗贼团五叶",
      "titleEn": "Sarai-ya Goyou",
      "titleJa": "さらい屋 五葉",
      "score": 7.6,
      "commentCount": 1581
    },
    {
      "titleZh": "搞笑漫画日和＋",
      "titleEn": "Gyagu Manga Biyori+",
      "titleJa": "ギャグマンガ日和＋",
      "score": 7.6,
      "commentCount": 2691
    },
    {
      "titleZh": "天使的心跳！",
      "titleEn": "AB",
      "titleJa": "Angel Beats!",
      "score": 7.6,
      "commentCount": 22643
    },
    {
      "titleZh": "荒川爆笑团2",
      "titleEn": "AUtB2, Arakawa2",
      "titleJa": "荒川アンダー ザ ブリッジ×ブリッジ",
      "score": 7.6,
      "commentCount": 5605
    },
    {
      "titleZh": "妄想学生会",
      "titleEn": "Seitokai Yakuindomo",
      "titleJa": "生徒会役員共",
      "score": 7.5,
      "commentCount": 10158
    },
    {
      "titleZh": "荒川爆笑团",
      "titleEn": "Arakawa Under the Bridge",
      "titleJa": "荒川アンダー ザ ブリッジ",
      "score": 7.5,
      "commentCount": 8046
    },
    {
      "titleZh": "迷糊餐厅",
      "titleEn": "WORKING!!",
      "titleJa": "WORKING!!",
      "score": 7.5,
      "commentCount": 6955
    },
    {
      "titleZh": "RAINBOW 少年犯之七人",
      "titleEn": "RAINBOW 二舎六房の七人",
      "titleJa": "RAINBOW 二舎六房の七人",
      "score": 7.5,
      "commentCount": 1331
    }
  ],
  "2011": [
    {
      "titleZh": "银魂'",
      "titleEn": "GINTAMA(season2)",
      "titleJa": "銀魂'",
      "score": 8.7,
      "commentCount": 13309
    },
    {
      "titleZh": "魔法少女小圆",
      "titleEn": "Puella Magi Madoka Magica",
      "titleJa": "魔法少女まどか☆マギカ",
      "score": 8.6,
      "commentCount": 37058
    },
    {
      "titleZh": "日常",
      "titleEn": "Nichijou",
      "titleJa": "日常",
      "score": 8.5,
      "commentCount": 24582
    },
    {
      "titleZh": "偶像大师",
      "titleEn": "THE IDOLM@STER",
      "titleJa": "THE IDOLM@STER",
      "score": 8.3,
      "commentCount": 8377
    },
    {
      "titleZh": "猎人",
      "titleEn": "Hunter X Hunter",
      "titleJa": "HUNTER×HUNTER",
      "score": 8.2,
      "commentCount": 6244
    },
    {
      "titleZh": "夏目友人帐 叁",
      "titleEn": "Natsume's Book of Friends Season 3",
      "titleJa": "夏目友人帳 参",
      "score": 8.1,
      "commentCount": 8904
    },
    {
      "titleZh": "Fate/Zero",
      "titleEn": "FZ",
      "titleJa": "Fate/Zero",
      "score": 8.1,
      "commentCount": 29944
    },
    {
      "titleZh": "爆漫王。2",
      "titleEn": "Bakuman. 2",
      "titleJa": "バクマン。2",
      "score": 8.1,
      "commentCount": 5245
    },
    {
      "titleZh": "回转企鹅罐",
      "titleEn": "Penguindrum",
      "titleJa": "輪るピングドラム",
      "score": 8,
      "commentCount": 11709
    },
    {
      "titleZh": "歌牌情缘",
      "titleEn": "ちはやふる",
      "titleJa": "ちはやふる",
      "score": 8,
      "commentCount": 5232
    },
    {
      "titleZh": "白兔糖",
      "titleEn": "usagi drop",
      "titleJa": "うさぎドロップ",
      "score": 8,
      "commentCount": 8479
    },
    {
      "titleZh": "战国鬼才传",
      "titleEn": "Hyouge Mono",
      "titleJa": "へうげもの",
      "score": 7.9,
      "commentCount": 549
    },
    {
      "titleZh": "灵异E接触",
      "titleEn": "LEVEL E",
      "titleJa": "レベルE",
      "score": 7.8,
      "commentCount": 3835
    },
    {
      "titleZh": "少年同盟",
      "titleEn": "君と僕。",
      "titleJa": "君と僕。",
      "score": 7.8,
      "commentCount": 2943
    },
    {
      "titleZh": "赌博默示录 破戒录篇",
      "titleEn": "逆境無頼カイジ 破戒録篇",
      "titleJa": "逆境無頼カイジ 破戒録篇",
      "score": 7.8,
      "commentCount": 4375
    },
    {
      "titleZh": "TIGER & BUNNY",
      "titleEn": "TIGER & BUNNY",
      "titleJa": "TIGER & BUNNY",
      "score": 7.7,
      "commentCount": 2893
    },
    {
      "titleZh": "放浪男孩",
      "titleEn": "Wandering Son",
      "titleJa": "放浪息子",
      "score": 7.7,
      "commentCount": 3089
    },
    {
      "titleZh": "摇曳百合",
      "titleEn": "Yuruyuri",
      "titleJa": "ゆるゆり",
      "score": 7.7,
      "commentCount": 8808
    },
    {
      "titleZh": "好想告诉你 第二季",
      "titleEn": "Kimi ni Todoke: From Me to You Season 2",
      "titleJa": "君に届け 2ND SEASON",
      "score": 7.6,
      "commentCount": 4324
    },
    {
      "titleZh": "监狱兔 第四季",
      "titleEn": "Usavich Season 4",
      "titleJa": "Usavich Season 4",
      "score": 7.6,
      "commentCount": 2156
    }
  ],
  "2012": [
    {
      "titleZh": "爆漫王。3",
      "titleEn": "Bakuman. 3",
      "titleJa": "バクマン。3",
      "score": 8.3,
      "commentCount": 5010
    },
    {
      "titleZh": "冰菓",
      "titleEn": "Hyouka",
      "titleJa": "氷菓",
      "score": 8.2,
      "commentCount": 31912
    },
    {
      "titleZh": "日常 ETV版",
      "titleEn": "Nichijou Director's Cut",
      "titleJa": "日常 Eテレ版",
      "score": 8.2,
      "commentCount": 2489
    },
    {
      "titleZh": "来自新世界",
      "titleEn": "From the New World",
      "titleJa": "新世界より",
      "score": 8.1,
      "commentCount": 14805
    },
    {
      "titleZh": "宇宙兄弟",
      "titleEn": "Space Brothers",
      "titleJa": "宇宙兄弟",
      "score": 8.1,
      "commentCount": 1732
    },
    {
      "titleZh": "夏目友人帐 肆",
      "titleEn": "Natsume's Book of Friends Season 4",
      "titleJa": "夏目友人帳 肆",
      "score": 8,
      "commentCount": 6505
    },
    {
      "titleZh": "心理测量者",
      "titleEn": "PP",
      "titleJa": "PSYCHO-PASS サイコパス",
      "score": 7.9,
      "commentCount": 14248
    },
    {
      "titleZh": "男子高中生的日常",
      "titleEn": "Danshi Koukousei no Nichijou",
      "titleJa": "男子高校生の日常",
      "score": 7.9,
      "commentCount": 21934
    },
    {
      "titleZh": "伪物语",
      "titleEn": "Nisemonogatari",
      "titleJa": "偽物語",
      "score": 7.9,
      "commentCount": 14645
    },
    {
      "titleZh": "少年同盟 2",
      "titleEn": "君と僕。2",
      "titleJa": "君と僕。2",
      "score": 7.9,
      "commentCount": 2111
    },
    {
      "titleZh": "人类衰退之后",
      "titleEn": "Humanity Has Declined",
      "titleJa": "人類は衰退しました",
      "score": 7.9,
      "commentCount": 8882
    },
    {
      "titleZh": "向阳素描×蜂窝",
      "titleEn": "hidaske s4, honeycomb",
      "titleJa": "ひだまりスケッチ×ハニカム",
      "score": 7.8,
      "commentCount": 1208
    },
    {
      "titleZh": "JOJO的奇妙冒险",
      "titleEn": "JoJo`s Bizarre Adventure (2012)",
      "titleJa": "ジョジョの奇妙な冒険",
      "score": 7.8,
      "commentCount": 17914
    },
    {
      "titleZh": "摇曳百合♪♪",
      "titleEn": "ゆるゆり♪♪",
      "titleJa": "ゆるゆり♪♪",
      "score": 7.7,
      "commentCount": 7307
    },
    {
      "titleZh": "猫物语（黑）",
      "titleEn": "Cat Story (Black), Nekomonogatari (Kuro), Nekomonogatari Black: Tsubasa Family, Tsubasa Family, 고양이 이야기 (흑)",
      "titleJa": "猫物語（黒）",
      "score": 7.7,
      "commentCount": 10682
    },
    {
      "titleZh": "少女与战车",
      "titleEn": "GIRLS und PANZER",
      "titleJa": "ガールズ＆パンツァー",
      "score": 7.6,
      "commentCount": 8009
    },
    {
      "titleZh": "偶像活动 第一年",
      "titleEn": "Aikatsu!",
      "titleJa": "アイカツ!1年目",
      "score": 7.6,
      "commentCount": 573
    },
    {
      "titleZh": "鲁邦三世 -名为峰不二子的女人-",
      "titleEn": "LUPIN the Third ～Mine Fujiko Toiu Ona～",
      "titleJa": "LUPIN the Third -峰不二子という女-",
      "score": 7.6,
      "commentCount": 2028
    },
    {
      "titleZh": "境界线上的地平线 第二季",
      "titleEn": "Horizon on the Middle of Nowhere Ⅱ",
      "titleJa": "境界線上のホライゾンII",
      "score": 7.5,
      "commentCount": 3245
    },
    {
      "titleZh": "战斗之魂 Sword Eyes",
      "titleEn": "Battle Spirits Sword Eyes",
      "titleJa": "バトルスピリッツ ソードアイズ",
      "score": 7.8,
      "commentCount": 64
    }
  ],
  "2013": [
    {
      "titleZh": "进击的巨人",
      "titleEn": "Shingeki no Kyojin",
      "titleJa": "進撃の巨人",
      "score": 8.2,
      "commentCount": 29948
    },
    {
      "titleZh": "歌牌情缘 第二季",
      "titleEn": "ちはやふる2",
      "titleJa": "ちはやふる2",
      "score": 8.2,
      "commentCount": 3998
    },
    {
      "titleZh": "斩服少女",
      "titleEn": "KILL la KILL",
      "titleJa": "キルラキル",
      "score": 8.1,
      "commentCount": 17185
    },
    {
      "titleZh": "悠哉日常大王",
      "titleEn": "Non Non Biyori",
      "titleJa": "のんのんびより",
      "score": 8,
      "commentCount": 11014
    },
    {
      "titleZh": "银之匙 Silver Spoon",
      "titleEn": "銀の匙 Silver Spoon",
      "titleJa": "銀の匙 Silver Spoon",
      "score": 7.9,
      "commentCount": 5489
    },
    {
      "titleZh": "宇宙战舰大和号2199",
      "titleEn": "Uchuu Senkan Yamato 2199",
      "titleJa": "宇宙戦艦ヤマト2199",
      "score": 7.9,
      "commentCount": 1844
    },
    {
      "titleZh": "有顶天家族",
      "titleEn": "The Eccentric Family",
      "titleJa": "有頂天家族",
      "score": 7.8,
      "commentCount": 6016
    },
    {
      "titleZh": "美妙旋律 Rainbow Live",
      "titleEn": "Pretty Rhythm: Rainbow Live",
      "titleJa": "プリティーリズム・レインボーライブ",
      "score": 8,
      "commentCount": 270
    },
    {
      "titleZh": "Little Busters! 〜Refrain〜",
      "titleEn": "Little Busters! ～Refrain～",
      "titleJa": "リトルバスターズ! 〜Refrain〜",
      "score": 7.8,
      "commentCount": 4752
    },
    {
      "titleZh": "剧场版 空之境界",
      "titleEn": "劇場版 空の境界",
      "titleJa": "劇場版 空の境界",
      "score": 7.7,
      "commentCount": 3757
    },
    {
      "titleZh": "南家三姐妹 我回来了",
      "titleEn": "みなみけ ただいま",
      "titleJa": "みなみけ ただいま",
      "score": 7.6,
      "commentCount": 4273
    },
    {
      "titleZh": "第一神拳 Rising",
      "titleEn": "hni s3, hni3",
      "titleJa": "はじめの一歩 Rising",
      "score": 7.7,
      "commentCount": 247
    },
    {
      "titleZh": "钻石王牌",
      "titleEn": "Ace of Diamond",
      "titleJa": "ダイヤのA",
      "score": 7.6,
      "commentCount": 1292
    },
    {
      "titleZh": "某科学的超电磁炮S",
      "titleEn": "とある科学の超電磁砲S",
      "titleJa": "とある科学の超電磁砲S",
      "score": 7.6,
      "commentCount": 17383
    },
    {
      "titleZh": "高达创战者",
      "titleEn": "GUNDAM BUILD FIGHTERS",
      "titleJa": "ガンダムビルドファイターズ",
      "score": 7.5,
      "commentCount": 2138
    },
    {
      "titleZh": "我的青春恋爱物语果然有问题",
      "titleEn": "My Teenage RomCom SNAFU",
      "titleJa": "やはり俺の青春ラブコメはまちがっている。",
      "score": 7.5,
      "commentCount": 23311
    },
    {
      "titleZh": "来自风平浪静的明天",
      "titleEn": "nagi no asukara",
      "titleJa": "凪のあすから",
      "score": 7.5,
      "commentCount": 8699
    },
    {
      "titleZh": "恶魔阿萨谢尔在召唤你Z",
      "titleEn": "Yondemasuyo, Azazel-san.Z",
      "titleJa": "よんでますよ、アザゼルさん。Z",
      "score": 7.5,
      "commentCount": 3034
    },
    {
      "titleZh": "玉响～more aggressive～",
      "titleEn": "たまゆら～もあぐれっしぶ～",
      "titleJa": "たまゆら～もあぐれっしぶ～",
      "score": 7.5,
      "commentCount": 1309
    },
    {
      "titleZh": "现视研 二代目",
      "titleEn": "げんしけん 二代目",
      "titleJa": "げんしけん 二代目",
      "score": 7.4,
      "commentCount": 2262
    }
  ],
  "2014": [
    {
      "titleZh": "乒乓",
      "titleEn": "Ping Pong The Animation",
      "titleJa": "ピンポン THE ANIMATION",
      "score": 8.7,
      "commentCount": 16668
    },
    {
      "titleZh": "虫师 续章 第2部分",
      "titleEn": "Mushi-Shi The Next Passage (2014)",
      "titleJa": "蟲師 続章 第2クール",
      "score": 8.6,
      "commentCount": 4244
    },
    {
      "titleZh": "虫师 续章",
      "titleEn": "Mushishi Zoku Shou",
      "titleJa": "蟲師 続章",
      "score": 8.5,
      "commentCount": 4682
    },
    {
      "titleZh": "虫师 特別篇 蚀日之翳",
      "titleEn": "蟲師 特別篇 日蝕む翳",
      "titleJa": "蟲師 特別篇 日蝕む翳",
      "score": 8.2,
      "commentCount": 3061
    },
    {
      "titleZh": "太空丹迪 第二季",
      "titleEn": "SPACE☆DANDY 2",
      "titleJa": "スペース☆ダンディ シーズン2",
      "score": 8.2,
      "commentCount": 3665
    },
    {
      "titleZh": "排球少年",
      "titleEn": "Haikyu!!",
      "titleJa": "ハイキュー!!",
      "score": 8.1,
      "commentCount": 9033
    },
    {
      "titleZh": "JOJO的奇妙冒险 星尘斗士",
      "titleEn": "ジョジョの奇妙な冒険 スターダストクルセイダース",
      "titleJa": "ジョジョの奇妙な冒険 スターダストクルセイダース",
      "score": 8,
      "commentCount": 17006
    },
    {
      "titleZh": "银之匙 Silver Spoon 第二季",
      "titleEn": "銀の匙 Silver Spoon 第2期",
      "titleJa": "銀の匙 Silver Spoon 第2期",
      "score": 8,
      "commentCount": 4233
    },
    {
      "titleZh": "四月是你的谎言",
      "titleEn": "Your Lie in April",
      "titleJa": "四月は君の嘘",
      "score": 8,
      "commentCount": 22327
    },
    {
      "titleZh": "寄生兽 生命的准则",
      "titleEn": "Parasyte: The Maxim",
      "titleJa": "寄生獣 セイの格率",
      "score": 8,
      "commentCount": 15952
    },
    {
      "titleZh": "太空丹迪",
      "titleEn": "SPACE☆DANDY",
      "titleJa": "スペース☆ダンディ",
      "score": 7.9,
      "commentCount": 4643
    },
    {
      "titleZh": "月刊少女野崎君",
      "titleEn": "Monthly Girls` Nozaki-kun",
      "titleJa": "月刊少女野崎くん",
      "score": 7.8,
      "commentCount": 21506
    },
    {
      "titleZh": "游戏人生",
      "titleEn": "NGNL",
      "titleJa": "ノーゲーム・ノーライフ",
      "score": 7.7,
      "commentCount": 24193
    },
    {
      "titleZh": "希德尼娅的骑士",
      "titleEn": "Knights of Sidonia",
      "titleJa": "シドニアの騎士",
      "score": 7.7,
      "commentCount": 5352
    },
    {
      "titleZh": "心理测量者 新编集版",
      "titleEn": "PP",
      "titleJa": "PSYCHO-PASS サイコパス 新編集版",
      "score": 7.7,
      "commentCount": 2457
    },
    {
      "titleZh": "元气囝仔",
      "titleEn": "Barakamon",
      "titleJa": "ばらかもん",
      "score": 7.7,
      "commentCount": 4913
    },
    {
      "titleZh": "妄想学生会＊",
      "titleEn": "Seitokai Yakuindomo *",
      "titleJa": "生徒会役員共*",
      "score": 7.6,
      "commentCount": 8052
    },
    {
      "titleZh": "向山进发 第二季",
      "titleEn": "Yama no Susume 2",
      "titleJa": "ヤマノススメ セカンドシーズン",
      "score": 7.6,
      "commentCount": 4072
    },
    {
      "titleZh": "美妙天堂",
      "titleEn": "Pripara",
      "titleJa": "プリパラ",
      "score": 7.6,
      "commentCount": 403
    },
    {
      "titleZh": "Fate/stay night [Unlimited Blade Works]",
      "titleEn": "Fate/stay night Unlimited Blade Works",
      "titleJa": "Fate/stay night [Unlimited Blade Works]",
      "score": 7.5,
      "commentCount": 19020
    }
  ],
  "2015": [
    {
      "titleZh": "排球少年 第二季",
      "titleEn": "Haikyu!! 2nd Season",
      "titleJa": "ハイキュー!! セカンドシーズン",
      "score": 8.3,
      "commentCount": 6972
    },
    {
      "titleZh": "JOJO的奇妙冒险 星尘斗士 埃及篇",
      "titleEn": "JoJo`s Bizarre Adventure: Stardust Crusaders - Battle in Egypt",
      "titleJa": "ジョジョの奇妙な冒険 スターダストクルセイダース エジプト編",
      "score": 8.2,
      "commentCount": 17145
    },
    {
      "titleZh": "银魂°",
      "titleEn": "Gintama°",
      "titleJa": "銀魂°",
      "score": 8.2,
      "commentCount": 4604
    },
    {
      "titleZh": "一拳超人",
      "titleEn": "One-Punch Man",
      "titleJa": "ワンパンマン",
      "score": 8,
      "commentCount": 20914
    },
    {
      "titleZh": "悠哉日常大王 Repeat",
      "titleEn": "Non Non Biyori Repeat",
      "titleJa": "のんのんびより  りぴーと",
      "score": 8,
      "commentCount": 7288
    },
    {
      "titleZh": "鲁邦三世",
      "titleEn": "Lupin III: L’avventura italiana",
      "titleJa": "ルパン三世",
      "score": 7.9,
      "commentCount": 1131
    },
    {
      "titleZh": "苍穹之法芙娜 EXODUS",
      "titleEn": "蒼穹のファフナー EXODUS",
      "titleJa": "蒼穹のファフナー EXODUS",
      "score": 7.9,
      "commentCount": 1495
    },
    {
      "titleZh": "苍穹之法芙娜 EXODUS 第2部分",
      "titleEn": "蒼穹のファフナー EXODUS 第2クール",
      "titleJa": "蒼穹のファフナー EXODUS 第2クール",
      "score": 7.8,
      "commentCount": 1164
    },
    {
      "titleZh": "希德尼娅的骑士 第九惑星战役",
      "titleEn": "Knights of Sidonia: Battle for Planet Nine",
      "titleJa": "シドニアの騎士 第九惑星戦役",
      "score": 7.8,
      "commentCount": 4199
    },
    {
      "titleZh": "Go! Princess 光之美少女",
      "titleEn": "Go! PRINCESS PRECURE",
      "titleJa": "Go! プリンセスプリキュア",
      "score": 7.8,
      "commentCount": 631
    },
    {
      "titleZh": "终物语",
      "titleEn": "終物語",
      "titleJa": "終物語",
      "score": 7.8,
      "commentCount": 8442
    },
    {
      "titleZh": "摇曳百合 3☆High!",
      "titleEn": "ゆるゆり さん☆ハイ！",
      "titleJa": "ゆるゆり さん☆ハイ！",
      "score": 7.6,
      "commentCount": 4470
    },
    {
      "titleZh": "钻石王牌 第二季",
      "titleEn": "Ace of Diamond- SECOND SEASON -",
      "titleJa": "ダイヤのA -SECOND SEASON-",
      "score": 7.7,
      "commentCount": 793
    },
    {
      "titleZh": "迷糊餐厅 第三季",
      "titleEn": "Working!! 3",
      "titleJa": "WORKING!!!",
      "score": 7.5,
      "commentCount": 4120
    },
    {
      "titleZh": "Fate/stay night [Unlimited Blade Works] 第二季",
      "titleEn": "Fate/stay night [Unlimited Blade Works] 2nd Season",
      "titleJa": "Fate/stay night [Unlimited Blade Works] 2ndシーズン",
      "score": 7.5,
      "commentCount": 17943
    },
    {
      "titleZh": "请问您今天要来点兔子吗？？",
      "titleEn": "ご注文はうさぎですか？？",
      "titleJa": "ご注文はうさぎですか？？",
      "score": 7.5,
      "commentCount": 8078
    },
    {
      "titleZh": "摇曳百合 夏日时光！+",
      "titleEn": "ゆるゆり なちゅやちゅみ!+",
      "titleJa": "ゆるゆり なちゅやちゅみ!+",
      "score": 7.5,
      "commentCount": 2689
    },
    {
      "titleZh": "Concrete Revolutio 超人幻想",
      "titleEn": "Concrete Revolutio: Superhuman Phantasmagoria",
      "titleJa": "コンクリート・レボルティオ～超人幻想～",
      "score": 7.5,
      "commentCount": 3283
    },
    {
      "titleZh": "血界战线",
      "titleEn": "KEKKAI SENSEN",
      "titleJa": "血界戦線",
      "score": 7.4,
      "commentCount": 9331
    },
    {
      "titleZh": "我的青春恋爱物语果然有问题 续",
      "titleEn": "My Teen Romantic Comedy: SNAFU Too!",
      "titleJa": "やはり俺の青春ラブコメはまちがっている。続",
      "score": 7.4,
      "commentCount": 18448
    }
  ],
  "2016": [
    {
      "titleZh": "排球少年 乌野高校 VS 白鸟泽学园高校",
      "titleEn": "Haikyu!! Karasuno High School vs Shiratorizawa Academy",
      "titleJa": "ハイキュー!! 烏野高校 VS 白鳥沢学園高校",
      "score": 8.4,
      "commentCount": 6409
    },
    {
      "titleZh": "3月的狮子",
      "titleEn": "March Comes In Like a Lion",
      "titleJa": "3月のライオン",
      "score": 8.3,
      "commentCount": 10730
    },
    {
      "titleZh": "昭和元禄落语心中",
      "titleEn": "Shouwa Genroku Rakugo Shinjuu",
      "titleJa": "昭和元禄落語心中",
      "score": 8.1,
      "commentCount": 3641
    },
    {
      "titleZh": "灵能百分百",
      "titleEn": "Mob Psycho 100",
      "titleJa": "モブサイコ100",
      "score": 7.8,
      "commentCount": 16300
    },
    {
      "titleZh": "JOJO的奇妙冒险 不灭钻石",
      "titleEn": "JOJO4",
      "titleJa": "ジョジョの奇妙な冒険 ダイヤモンドは砕けない",
      "score": 7.8,
      "commentCount": 14800
    },
    {
      "titleZh": "齐木楠雄的灾难",
      "titleEn": "斉木楠雄のΨ難",
      "titleJa": "斉木楠雄のΨ難",
      "score": 7.7,
      "commentCount": 15385
    },
    {
      "titleZh": "暗杀教室 第二季",
      "titleEn": "暗殺教室 第2期",
      "titleJa": "暗殺教室 第2期",
      "score": 7.7,
      "commentCount": 7799
    },
    {
      "titleZh": "为美好的世界献上祝福！",
      "titleEn": "Kono Subarashii Sekai ni Shukufuku o!",
      "titleJa": "この素晴らしい世界に祝福を！",
      "score": 7.7,
      "commentCount": 22075
    },
    {
      "titleZh": "ReLIFE",
      "titleEn": "ReLIFE",
      "titleJa": "ReLIFE",
      "score": 7.7,
      "commentCount": 11872
    },
    {
      "titleZh": "夏目友人帐 伍",
      "titleEn": "Natsume's Book of Friends Season 5",
      "titleJa": "夏目友人帳 伍",
      "score": 7.7,
      "commentCount": 3859
    },
    {
      "titleZh": "只有我不存在的城市",
      "titleEn": "Erased",
      "titleJa": "僕だけがいない街",
      "score": 7.6,
      "commentCount": 13757
    },
    {
      "titleZh": "编舟记",
      "titleEn": "The Great Passage",
      "titleJa": "舟を編む",
      "score": 7.6,
      "commentCount": 3080
    },
    {
      "titleZh": "忍者杀手 特别编辑版",
      "titleEn": "NINJA SLAYER SPECIAL EDITION",
      "titleJa": "ニンジャスレイヤー フロムアニメイシヨン （スペシャル・エディシヨン）",
      "score": 7.6,
      "commentCount": 845
    },
    {
      "titleZh": "飞翔的魔女",
      "titleEn": "Flying Witch",
      "titleJa": "ふらいんぐうぃっち",
      "score": 7.5,
      "commentCount": 4829
    },
    {
      "titleZh": "宝可梦 太阳&月亮",
      "titleEn": "Poketto Monsutā San & mūn",
      "titleJa": "ポケットモンスター サン＆ムーン",
      "score": 7.5,
      "commentCount": 1483
    },
    {
      "titleZh": "灰与幻想的格林姆迦尔",
      "titleEn": "Grimgar: Ashes and Illusions",
      "titleJa": "灰と幻想のグリムガル",
      "score": 7.5,
      "commentCount": 8241
    },
    {
      "titleZh": "魔法使光之美少女！",
      "titleEn": "Maho Girls Precure",
      "titleJa": "魔法つかいプリキュア!",
      "score": 7.5,
      "commentCount": 680
    },
    {
      "titleZh": "轻拍翻转小魔女",
      "titleEn": "Flip Flappers",
      "titleJa": "フリップフラッパーズ",
      "score": 7.5,
      "commentCount": 4220
    },
    {
      "titleZh": "Re：从零开始的异世界生活",
      "titleEn": "Re: Life a Different World from Zero",
      "titleJa": "Re:ゼロから始める異世界生活",
      "score": 7.4,
      "commentCount": 22942
    },
    {
      "titleZh": "宇宙巡警露露子",
      "titleEn": "Uchuu Patrol Luluco",
      "titleJa": "宇宙パトロールルル子",
      "score": 7.4,
      "commentCount": 5127
    }
  ],
  "2017": [
    {
      "titleZh": "昭和元禄落语心中 -助六再临篇-",
      "titleEn": "昭和元禄落語心中 -助六再び篇-",
      "titleJa": "昭和元禄落語心中 -助六再び篇-",
      "score": 8.3,
      "commentCount": 2577
    },
    {
      "titleZh": "来自深渊",
      "titleEn": "Made in Abyss",
      "titleJa": "メイドインアビス",
      "score": 8.2,
      "commentCount": 18299
    },
    {
      "titleZh": "少女终末旅行",
      "titleEn": "Girls' Last Tour",
      "titleJa": "少女終末旅行",
      "score": 8.1,
      "commentCount": 16200
    },
    {
      "titleZh": "终物语（下）",
      "titleEn": "Owarimonogatari Second Season",
      "titleJa": "終物語(下)",
      "score": 8.1,
      "commentCount": 7651
    },
    {
      "titleZh": "进击的巨人 第二季",
      "titleEn": "Attack on Titan Season 2",
      "titleJa": "進撃の巨人 Season 2",
      "score": 8.1,
      "commentCount": 20786
    },
    {
      "titleZh": "重启咲良田",
      "titleEn": "SAGRADA RESET",
      "titleJa": "サクラダリセット",
      "score": 7.9,
      "commentCount": 8503
    },
    {
      "titleZh": "月色真美",
      "titleEn": "Tsuki ga Kirei",
      "titleJa": "月がきれい",
      "score": 7.9,
      "commentCount": 16033
    },
    {
      "titleZh": "有顶天家族 第二季",
      "titleEn": "Uchouten Kazoku S2",
      "titleJa": "有頂天家族2",
      "score": 7.8,
      "commentCount": 3198
    },
    {
      "titleZh": "兽娘动物园",
      "titleEn": "けものフレンズ",
      "titleJa": "けものフレンズ",
      "score": 7.7,
      "commentCount": 6211
    },
    {
      "titleZh": "为美好的世界献上祝福！ 第二季",
      "titleEn": "Kono Subarashii Sekai ni Shukufuku o! 2",
      "titleJa": "この素晴らしい世界に祝福を！2",
      "score": 7.7,
      "commentCount": 18079
    },
    {
      "titleZh": "银魂.",
      "titleEn": "銀魂.",
      "titleJa": "銀魂.",
      "score": 7.7,
      "commentCount": 2385
    },
    {
      "titleZh": "小魔女学园",
      "titleEn": "Little Witch Academia",
      "titleJa": "リトルウィッチアカデミア",
      "score": 7.7,
      "commentCount": 9871
    },
    {
      "titleZh": "夏目友人帐 陆",
      "titleEn": "Natsume's Book of Friends Season 6",
      "titleJa": "夏目友人帳 陸",
      "score": 7.7,
      "commentCount": 3323
    },
    {
      "titleZh": "宝石之国",
      "titleEn": "Houseki no Kuni (2017)",
      "titleJa": "宝石の国",
      "score": 7.6,
      "commentCount": 11327
    },
    {
      "titleZh": "末日时在做什么？有没有空？可以来拯救吗？",
      "titleEn": "World End: What Do You Do at the End of the World? Are You Busy? Will You Save Us?",
      "titleJa": "終末なにしてますか？ 忙しいですか？ 救ってもらっていいですか？",
      "score": 7.6,
      "commentCount": 13139
    },
    {
      "titleZh": "血界战线 & BEYOND",
      "titleEn": "Blood Blockade Battlefront & Beyond",
      "titleJa": "血界戦線 & BEYOND",
      "score": 7.5,
      "commentCount": 6553
    },
    {
      "titleZh": "此花绮谭",
      "titleEn": "Konohana Kitan",
      "titleJa": "このはな綺譚",
      "score": 7.5,
      "commentCount": 4846
    },
    {
      "titleZh": "银魂. 走光篇",
      "titleEn": "銀魂. ポロリ篇",
      "titleJa": "銀魂. ポロリ篇",
      "score": 7.5,
      "commentCount": 1548
    },
    {
      "titleZh": "小林家的龙女仆",
      "titleEn": "Miss Kobayashi's Dragon Maid",
      "titleJa": "小林さんちのメイドラゴン",
      "score": 7.4,
      "commentCount": 21741
    },
    {
      "titleZh": "NEW GAME!!",
      "titleEn": "NEW GAME!!",
      "titleJa": "NEW GAME!!",
      "score": 7.4,
      "commentCount": 7424
    }
  ],
  "2018": [
    {
      "titleZh": "进击的巨人 第三季",
      "titleEn": "Attack on Titan Season 3",
      "titleJa": "進撃の巨人 Season 3",
      "score": 8.3,
      "commentCount": 19742
    },
    {
      "titleZh": "摇曳露营△",
      "titleEn": "Laid-Back Camp",
      "titleJa": "ゆるキャン△",
      "score": 8.2,
      "commentCount": 16725
    },
    {
      "titleZh": "命运石之门 0",
      "titleEn": "STEINS;GATE 0",
      "titleJa": "シュタインズ・ゲート ゼロ",
      "score": 8.2,
      "commentCount": 15284
    },
    {
      "titleZh": "比宇宙更远的地方",
      "titleEn": "A Place Further Than the Universe",
      "titleJa": "宇宙よりも遠い場所",
      "score": 8.2,
      "commentCount": 15180
    },
    {
      "titleZh": "JOJO的奇妙冒险 黄金之风",
      "titleEn": "JOJO5",
      "titleJa": "ジョジョの奇妙な冒険 黄金の風",
      "score": 8,
      "commentCount": 14973
    },
    {
      "titleZh": "少女☆歌剧 Revue Starlight",
      "titleEn": "Revue Starlight",
      "titleJa": "少女☆歌劇 レヴュースタァライト",
      "score": 7.9,
      "commentCount": 15862
    },
    {
      "titleZh": "高分少女",
      "titleEn": "Hi Score Girl",
      "titleJa": "ハイスコアガール",
      "score": 7.9,
      "commentCount": 6159
    },
    {
      "titleZh": "妖精森林的小不点",
      "titleEn": "Hakumei & Mikochi",
      "titleJa": "ハクメイとミコチ",
      "score": 7.9,
      "commentCount": 3553
    },
    {
      "titleZh": "碧蓝之海",
      "titleEn": "GRAND BLUE",
      "titleJa": "ぐらんぶる",
      "score": 7.9,
      "commentCount": 16998
    },
    {
      "titleZh": "终将成为你",
      "titleEn": "Bloom into You",
      "titleJa": "やがて君になる",
      "score": 7.8,
      "commentCount": 10293
    },
    {
      "titleZh": "佐贺偶像是传奇",
      "titleEn": "ZOMBIE LAND SAGA",
      "titleJa": "ゾンビランドサガ",
      "score": 7.8,
      "commentCount": 14251
    },
    {
      "titleZh": "向山进发 第三季",
      "titleEn": "Encouragement of Climb: Season 3",
      "titleJa": "ヤマノススメ サードシーズン",
      "score": 7.7,
      "commentCount": 3669
    },
    {
      "titleZh": "黄金神威 第二季",
      "titleEn": "Golden Kamuy (2018)",
      "titleJa": "ゴールデンカムイ 第2期",
      "score": 7.7,
      "commentCount": 3343
    },
    {
      "titleZh": "拥抱！光之美少女",
      "titleEn": "Hug! Pretty Cure",
      "titleJa": "HUGっと! プリキュア",
      "score": 7.7,
      "commentCount": 676
    },
    {
      "titleZh": "齐木楠雄的灾难 第二季",
      "titleEn": "斉木楠雄のΨ難 第2期",
      "titleJa": "斉木楠雄のΨ難 第2期",
      "score": 7.7,
      "commentCount": 10930
    },
    {
      "titleZh": "MEGALO BOX",
      "titleEn": "メガロボクス",
      "titleJa": "メガロボクス",
      "score": 7.6,
      "commentCount": 9149
    },
    {
      "titleZh": "来玩游戏吧",
      "titleEn": "あそびあそばせ",
      "titleJa": "あそびあそばせ",
      "score": 7.6,
      "commentCount": 5960
    },
    {
      "titleZh": "紫罗兰永恒花园",
      "titleEn": "Violet Evergarden",
      "titleJa": "ヴァイオレット・エヴァーガーデン",
      "score": 7.6,
      "commentCount": 21347
    },
    {
      "titleZh": "新干线变形机器人",
      "titleEn": "新幹線変形ロボ シンカリオン",
      "titleJa": "新幹線変形ロボ シンカリオン",
      "score": 7.7,
      "commentCount": 137
    },
    {
      "titleZh": "齐木楠雄的灾难 完结篇",
      "titleEn": "斉木楠雄のΨ難 完結編",
      "titleJa": "斉木楠雄のΨ難 完結編",
      "score": 7.5,
      "commentCount": 7281
    }
  ],
  "2019": [
    {
      "titleZh": "冰海战记",
      "titleEn": "Vinland Saga",
      "titleJa": "ヴィンランド・サガ",
      "score": 8.3,
      "commentCount": 12571
    },
    {
      "titleZh": "高分少女 第二季",
      "titleEn": "Hi Score Girl II",
      "titleJa": "ハイスコアガールⅡ",
      "score": 8.1,
      "commentCount": 5084
    },
    {
      "titleZh": "灵能百分百 第二季",
      "titleEn": "Mob Psycho 100 Ⅱ",
      "titleJa": "モブサイコ100 Ⅱ",
      "score": 8.1,
      "commentCount": 14552
    },
    {
      "titleZh": "辉夜大小姐想让我告白～天才们的恋爱头脑战～",
      "titleEn": "Kaguya-sama: Love Is War",
      "titleJa": "かぐや様は告らせたい～天才たちの恋愛頭脳戦～",
      "score": 7.8,
      "commentCount": 26375
    },
    {
      "titleZh": "擅长捉弄的高木同学 第二季",
      "titleEn": "Teasing Master Takagi-san: Season 2",
      "titleJa": "からかい上手の高木さん②",
      "score": 7.7,
      "commentCount": 8811
    },
    {
      "titleZh": "女高中生的无所事事",
      "titleEn": "Joshikousei no Mudazukai",
      "titleJa": "女子高生の無駄づかい",
      "score": 7.6,
      "commentCount": 11535
    },
    {
      "titleZh": "约定的梦幻岛",
      "titleEn": "The Promised Neverland",
      "titleJa": "約束のネバーランド",
      "score": 7.6,
      "commentCount": 11801
    },
    {
      "titleZh": "机动战士高达 THE ORIGIN 前夜 红色彗星",
      "titleEn": "機動戦士ガンダム THE ORIGIN 前夜 赤い彗星",
      "titleJa": "機動戦士ガンダム THE ORIGIN 前夜 赤い彗星",
      "score": 7.5,
      "commentCount": 701
    },
    {
      "titleZh": "街角魔族",
      "titleEn": "Machikado Mazoku",
      "titleJa": "まちカドまぞく",
      "score": 7.5,
      "commentCount": 11020
    },
    {
      "titleZh": "歌牌情缘 第三季",
      "titleEn": "ちはやふる3",
      "titleJa": "ちはやふる3",
      "score": 7.4,
      "commentCount": 1511
    },
    {
      "titleZh": "烟草",
      "titleEn": "Kemurikusa",
      "titleJa": "ケムリクサ",
      "score": 7.4,
      "commentCount": 3346
    },
    {
      "titleZh": "MIX：明青故事",
      "titleEn": "MIX MEISEI STORY",
      "titleJa": "MIX MEISEI STORY",
      "score": 7.4,
      "commentCount": 863
    },
    {
      "titleZh": "彼方的阿斯特拉",
      "titleEn": "Astra Lost in Space",
      "titleJa": "彼方のアストラ",
      "score": 7.4,
      "commentCount": 3249
    },
    {
      "titleZh": "钻石王牌 act2",
      "titleEn": "Ace of Diamond actⅡ",
      "titleJa": "ダイヤのA actⅡ",
      "score": 7.4,
      "commentCount": 571
    },
    {
      "titleZh": "战姬绝唱SYMPHOGEAR XV",
      "titleEn": "Senki Zesshō Symphogear XV",
      "titleJa": "戦姫絶唱シンフォギアXV",
      "score": 7.3,
      "commentCount": 960
    },
    {
      "titleZh": "动物狂想曲",
      "titleEn": "BEASTARS",
      "titleJa": "BEASTARS",
      "score": 7.3,
      "commentCount": 8828
    },
    {
      "titleZh": "天使降临到了我身边！",
      "titleEn": "Wataten! An Angel Flew Down to Me",
      "titleJa": "私に天使が舞い降りた！",
      "score": 7.3,
      "commentCount": 11506
    },
    {
      "titleZh": "BanG Dream! 第二季",
      "titleEn": "BanG Dream! 2nd Season",
      "titleJa": "BanG Dream! 2nd Season",
      "score": 7.3,
      "commentCount": 4087
    },
    {
      "titleZh": "玛纳利亚的密友",
      "titleEn": "Mysteria Friends",
      "titleJa": "マナリアフレンズ",
      "score": 7.3,
      "commentCount": 3371
    },
    {
      "titleZh": "不吉波普不笑",
      "titleEn": "Boogiepop and Others",
      "titleJa": "ブギーポップは笑わない",
      "score": 7.3,
      "commentCount": 5898
    }
  ],
  "2020": [
    {
      "titleZh": "别对映像研出手！",
      "titleEn": "Keep Your Hands Off Eizouken!",
      "titleJa": "映像研には手を出すな！",
      "score": 8.1,
      "commentCount": 8730
    },
    {
      "titleZh": "辉夜大小姐想让我告白?～天才们的恋爱头脑战～",
      "titleEn": "Kaguya-sama: Love is War? Season 2",
      "titleJa": "かぐや様は告らせたい?～天才たちの恋愛頭脳戦～",
      "score": 7.9,
      "commentCount": 23476
    },
    {
      "titleZh": "进击的巨人 最终季",
      "titleEn": "Shingeki no Kyojin: The Final Season",
      "titleJa": "進撃の巨人 The Final Season",
      "score": 7.7,
      "commentCount": 14438
    },
    {
      "titleZh": "异种族风俗娘评鉴指南",
      "titleEn": "Interspecies Reviewers",
      "titleJa": "異種族レビュアーズ",
      "score": 7.7,
      "commentCount": 13662
    },
    {
      "titleZh": "排球少年 TO THE TOP 第二期",
      "titleEn": "Haikyu!! To the Top (2020)",
      "titleJa": "ハイキュー!! TO THE TOP 第2クール",
      "score": 7.7,
      "commentCount": 3013
    },
    {
      "titleZh": "Re：从零开始的异世界生活 新编集版",
      "titleEn": "Re:ゼロから始める異世界生活 新編集版",
      "titleJa": "Re:ゼロから始める異世界生活 新編集版",
      "score": 7.6,
      "commentCount": 7080
    },
    {
      "titleZh": "隐瞒之事",
      "titleEn": "かくしごと",
      "titleJa": "かくしごと",
      "score": 7.6,
      "commentCount": 6902
    },
    {
      "titleZh": "王者天下 第三季",
      "titleEn": "Kingdom",
      "titleJa": "キングダム 第3シリーズ",
      "score": 7.7,
      "commentCount": 406
    },
    {
      "titleZh": "请问您今天要来点兔子吗？BLOOM",
      "titleEn": "Is the Order a Rabbit? BLOOM",
      "titleJa": "ご注文はうさぎですか？ BLOOM",
      "score": 7.6,
      "commentCount": 4942
    },
    {
      "titleZh": "异兽魔都",
      "titleEn": "Dorohedoro",
      "titleJa": "ドロヘドロ",
      "score": 7.6,
      "commentCount": 4037
    },
    {
      "titleZh": "某科学的超电磁炮T",
      "titleEn": "Toaru Kagaku no Railgun T",
      "titleJa": "とある科学の超電磁砲T",
      "score": 7.6,
      "commentCount": 12210
    },
    {
      "titleZh": "排球少年 TO THE TOP",
      "titleEn": "Haikyu!! To the Top",
      "titleJa": "ハイキュー!! TO THE TOP",
      "score": 7.5,
      "commentCount": 3338
    },
    {
      "titleZh": "Love Live! 虹咲学园校园偶像同好会",
      "titleEn": "Love Live! Nijigasaki High School Idol Club",
      "titleJa": "ラブライブ！虹ヶ咲学園スクールアイドル同好会",
      "score": 7.5,
      "commentCount": 5826
    },
    {
      "titleZh": "异度侵入",
      "titleEn": "ID:INVADED",
      "titleJa": "ID:INVADED イド：インヴェイデッド",
      "score": 7.5,
      "commentCount": 15107
    },
    {
      "titleZh": "Re：从零开始的异世界生活 第二季",
      "titleEn": "Re:Zero kara Hajimeru Isekai Seikatsu (2020)",
      "titleJa": "Re:ゼロから始める異世界生活 2nd season",
      "score": 7.4,
      "commentCount": 14597
    },
    {
      "titleZh": "甜梦猫",
      "titleEn": "MEWKLEDREAMY",
      "titleJa": "ミュークルドリーミー",
      "score": 7.5,
      "commentCount": 395
    },
    {
      "titleZh": "强袭魔女 通往柏林之路",
      "titleEn": "Strike Witches: Road to Berlin",
      "titleJa": "ストライクウィッチーズ ROAD to BERLIN",
      "score": 7.4,
      "commentCount": 1011
    },
    {
      "titleZh": "听着这电波",
      "titleEn": "Wave, Listen to Me!",
      "titleJa": "波よ聞いてくれ",
      "score": 7.4,
      "commentCount": 3419
    },
    {
      "titleZh": "勇者斗恶龙 达伊的大冒险",
      "titleEn": "Dragon Quest: Dai no Daibouken (2020)",
      "titleJa": "ドラゴンクエスト ダイの大冒険",
      "score": 7.4,
      "commentCount": 356
    },
    {
      "titleZh": "BanG Dream! 第三季",
      "titleEn": "BanG Dream! 3rd Season",
      "titleJa": "BanG Dream! 3rd Season",
      "score": 7.4,
      "commentCount": 3401
    }
  ],
  "2021": [
    {
      "titleZh": "赛马娘 Pretty Derby 第二季",
      "titleEn": "Uma Musume: Pretty Derby Season 2",
      "titleJa": "ウマ娘 プリティーダービー Season 2",
      "score": 8.4,
      "commentCount": 17080
    },
    {
      "titleZh": "无职转生～到了异世界就拿出真本事～ 第2部分",
      "titleEn": "Mushoku Tensei: Jobless Reincarnation Part 2",
      "titleJa": "無職転生 ～異世界行ったら本気だす～ 第2クール",
      "score": 8.3,
      "commentCount": 23177
    },
    {
      "titleZh": "摇曳露营△ 第二季",
      "titleEn": "Laid-Back Camp Season 2",
      "titleJa": "ゆるキャン△ SEASON 2",
      "score": 8.3,
      "commentCount": 11842
    },
    {
      "titleZh": "悠哉日常大王 Nonstop",
      "titleEn": "Non Non Biyori Nonstop",
      "titleJa": "のんのんびより のんすとっぷ",
      "score": 8.2,
      "commentCount": 6057
    },
    {
      "titleZh": "86 -不存在的战区- 第2部分",
      "titleEn": "86: Eighty Six Part 2",
      "titleJa": "86―エイティシックス― 第2クール",
      "score": 8,
      "commentCount": 14657
    },
    {
      "titleZh": "NOMAD MEGALO BOX 2",
      "titleEn": "NOMAD メガロボクス2",
      "titleJa": "NOMAD メガロボクス2",
      "score": 8,
      "commentCount": 5273
    },
    {
      "titleZh": "无职转生～到了异世界就拿出真本事～",
      "titleEn": "Mushoku Tensei ~Isekai Ittara Honki Dasu~",
      "titleJa": "無職転生 ～異世界行ったら本気だす～",
      "score": 7.9,
      "commentCount": 24693
    },
    {
      "titleZh": "境界触发者 第三季",
      "titleEn": "World Trigger 3rd Season",
      "titleJa": "ワールドトリガー 3rdシーズン",
      "score": 8,
      "commentCount": 913
    },
    {
      "titleZh": "漂流少年",
      "titleEn": "Sonny Boy",
      "titleJa": "Sonny Boy",
      "score": 7.8,
      "commentCount": 9691
    },
    {
      "titleZh": "佐贺偶像是传奇 复仇",
      "titleEn": "Zombie Land Saga Revenge",
      "titleJa": "ゾンビランドサガ リベンジ",
      "score": 7.8,
      "commentCount": 8842
    },
    {
      "titleZh": "紫罗兰永恒花园 特别编集版",
      "titleEn": "ヴァイオレット・エヴァーガーデン特別編集版",
      "titleJa": "ヴァイオレット・エヴァーガーデン特別編集版",
      "score": 7.8,
      "commentCount": 1609
    },
    {
      "titleZh": "境界触发者 第二季",
      "titleEn": "World Trigger 2nd Season",
      "titleJa": "ワールドトリガー 2ndシーズン",
      "score": 7.7,
      "commentCount": 898
    },
    {
      "titleZh": "86 -不存在的战区-",
      "titleEn": "86―エイティシックス―",
      "titleJa": "86―エイティシックス―",
      "score": 7.6,
      "commentCount": 15763
    },
    {
      "titleZh": "Re：从零开始的异世界生活 第二季 后半部分",
      "titleEn": "Re:Zero kara Hajimeru Isekai Seikatsu (2021)",
      "titleJa": "Re:ゼロから始める異世界生活 2nd season 後半クール",
      "score": 7.6,
      "commentCount": 12487
    },
    {
      "titleZh": "巴克·亚罗",
      "titleEn": "BACK ARROW",
      "titleJa": "バック・アロウ",
      "score": 7.6,
      "commentCount": 4994
    },
    {
      "titleZh": "小林家的龙女仆S",
      "titleEn": "Miss Kobayashi's Dragon Maid S",
      "titleJa": "小林さんちのメイドラゴンS",
      "score": 7.5,
      "commentCount": 13600
    },
    {
      "titleZh": "歌剧少女!!",
      "titleEn": "Kageki Shojo!! The Curtain Rises",
      "titleJa": "かげきしょうじょ!!",
      "score": 7.5,
      "commentCount": 2789
    },
    {
      "titleZh": "平稳世代的韦驮天们",
      "titleEn": "The Idaten Deities Know Only Peace",
      "titleJa": "平穏世代の韋駄天達",
      "score": 7.5,
      "commentCount": 5901
    },
    {
      "titleZh": "SSSS.电光机王",
      "titleEn": "Scarred Souls Shine like Stars.DYNAZENON",
      "titleJa": "SSSS.DYNAZENON",
      "score": 7.5,
      "commentCount": 12030
    },
    {
      "titleZh": "PUI PUI 天竺鼠车车",
      "titleEn": "PUI PUI molcar",
      "titleJa": "PUI PUI モルカー",
      "score": 7.3,
      "commentCount": 1372
    }
  ],
  "2022": [
    {
      "titleZh": "辉夜大小姐想让我告白-超级浪漫-",
      "titleEn": "Kaguya-sama wa Kokurasetai: Ultra Romantic",
      "titleJa": "かぐや様は告らせたい-ウルトラロマンティック-",
      "score": 8.3,
      "commentCount": 22173
    },
    {
      "titleZh": "来自深渊 烈日的黄金乡",
      "titleEn": "Made in Abyss: The Golden City of the Scorching Sun",
      "titleJa": "メイドインアビス 烈日の黄金郷",
      "score": 8.3,
      "commentCount": 12989
    },
    {
      "titleZh": "灵能百分百 第三季",
      "titleEn": "Mob Psycho 100 Ⅲ",
      "titleJa": "モブサイコ100 Ⅲ",
      "score": 8.2,
      "commentCount": 11234
    },
    {
      "titleZh": "向山进发 Next Summit",
      "titleEn": "Encouragement of Climb: Next Summit",
      "titleJa": "ヤマノススメ Next Summit",
      "score": 8,
      "commentCount": 3776
    },
    {
      "titleZh": "擅长捉弄的高木同学 第三季",
      "titleEn": "Teasing Master Takagi-san Season 3",
      "titleJa": "からかい上手の高木さん③",
      "score": 8,
      "commentCount": 7860
    },
    {
      "titleZh": "死神 千年血战篇",
      "titleEn": "Bleach: Thousand-Year Blood War",
      "titleJa": "BLEACH 千年血戦篇",
      "score": 7.9,
      "commentCount": 4487
    },
    {
      "titleZh": "相合之物",
      "titleEn": "Deaimon",
      "titleJa": "であいもん",
      "score": 7.8,
      "commentCount": 10133
    },
    {
      "titleZh": "街角魔族 2丁目",
      "titleEn": "Machikado Mazoku 2Chome",
      "titleJa": "まちカドまぞく 2丁目",
      "score": 7.8,
      "commentCount": 8352
    },
    {
      "titleZh": "进击的巨人 最终季 Part.2",
      "titleEn": "Shingeki no Kyojin: The Final Season Part 2",
      "titleJa": "進撃の巨人 The Final Season Part.2",
      "score": 7.7,
      "commentCount": 12414
    },
    {
      "titleZh": "异世界舅舅",
      "titleEn": "Isekai Ojisan",
      "titleJa": "異世界おじさん",
      "score": 7.6,
      "commentCount": 18585
    },
    {
      "titleZh": "黄金神威 第四季",
      "titleEn": "Golden Kamuy 4",
      "titleJa": "ゴールデンカムイ 第4期",
      "score": 7.7,
      "commentCount": 1918
    },
    {
      "titleZh": "平家物语",
      "titleEn": "The Tale of the Heike",
      "titleJa": "平家物語",
      "score": 7.6,
      "commentCount": 4561
    },
    {
      "titleZh": "明日同学的水手服",
      "titleEn": "Akebi-chan no Sailor Fuku",
      "titleJa": "明日ちゃんのセーラー服",
      "score": 7.5,
      "commentCount": 7084
    },
    {
      "titleZh": "夏日重现",
      "titleEn": "Summer Time Rendering",
      "titleJa": "サマータイムレンダ",
      "score": 7.5,
      "commentCount": 19308
    },
    {
      "titleZh": "王者天下 第四季",
      "titleEn": "Kingdom 4",
      "titleJa": "キングダム 第4シリーズ",
      "score": 7.5,
      "commentCount": 361
    },
    {
      "titleZh": "Love Live! 虹咲学园校园偶像同好会 第二季",
      "titleEn": "Love Live! Nijigasaki Gakuen School Idol Doukoukai 2",
      "titleJa": "ラブライブ！虹ヶ咲学園スクールアイドル同好会 2期",
      "score": 7.4,
      "commentCount": 4244
    },
    {
      "titleZh": "青之芦苇",
      "titleEn": "Ao Ashi",
      "titleJa": "アオアシ",
      "score": 7.4,
      "commentCount": 2750
    },
    {
      "titleZh": "彻夜之歌",
      "titleEn": "CALL OF THE NIGHT",
      "titleJa": "よふかしのうた",
      "score": 7.4,
      "commentCount": 10398
    },
    {
      "titleZh": "间谍过家家 第2部分",
      "titleEn": "SPY×FAMILY Part 2",
      "titleJa": "SPY×FAMILY 第2クール",
      "score": 7.3,
      "commentCount": 14005
    },
    {
      "titleZh": "秘密内幕～女子警察的逆袭～",
      "titleEn": "Hakozume: Kouban Joshi no Gyakushuu",
      "titleJa": "ハコヅメ～交番女子の逆襲～",
      "score": 7.3,
      "commentCount": 3844
    }
  ],
  "2023": [
    {
      "titleZh": "冰海战记 第二季",
      "titleEn": "VINLAND SAGA SEASON 2",
      "titleJa": "ヴィンランド・サガ SEASON 2",
      "score": 8.1,
      "commentCount": 7614
    },
    {
      "titleZh": "BanG Dream! It's MyGO!!!!!",
      "titleEn": "BanG Dream! It's MyGO!!!!!",
      "titleJa": "BanG Dream! It's MyGO!!!!!",
      "score": 8,
      "commentCount": 29991
    },
    {
      "titleZh": "辉夜大小姐想让我告白-初吻不会结束-",
      "titleEn": "Kaguya-sama: Love Is War - The First Kiss That Never Ends",
      "titleJa": "かぐや様は告らせたい-ファーストキッスは終わらない-",
      "score": 7.9,
      "commentCount": 9141
    },
    {
      "titleZh": "我心里危险的东西",
      "titleEn": "Boku no Kokoro no Yabai Yatsu",
      "titleJa": "僕の心のヤバイやつ",
      "score": 7.8,
      "commentCount": 14891
    },
    {
      "titleZh": "机动战士高达 闪光的哈撒韦 TV剪辑版",
      "titleEn": "機動戦士ガンダム 閃光のハサウェイ TVエディション",
      "titleJa": "機動戦士ガンダム 閃光のハサウェイ TVエディション",
      "score": 7.9,
      "commentCount": 218
    },
    {
      "titleZh": "偶像大师 灰姑娘女孩 U149",
      "titleEn": "THE IDOLM@STER CINDERELLA GIRLS U149",
      "titleJa": "アイドルマスター シンデレラガールズ U149",
      "score": 7.7,
      "commentCount": 7270
    },
    {
      "titleZh": "天国大魔境",
      "titleEn": "Heavenly Delusion",
      "titleJa": "天国大魔境",
      "score": 7.7,
      "commentCount": 14530
    },
    {
      "titleZh": "跃动青春",
      "titleEn": "Skip and Loafer",
      "titleJa": "スキップとローファー",
      "score": 7.7,
      "commentCount": 10636
    },
    {
      "titleZh": "进击的巨人 最终季 完结篇 前篇",
      "titleEn": "Attack on Titan: The Final Season Part 3",
      "titleJa": "進撃の巨人 The Final Season 完結編 前編",
      "score": 7.7,
      "commentCount": 10077
    },
    {
      "titleZh": "进击的巨人 最终季 完结篇 后篇",
      "titleEn": "Attack on Titan: Final Season - The Final Chapters Part 2",
      "titleJa": "進撃の巨人 The Final Season 完結編 後編",
      "score": 7.6,
      "commentCount": 10133
    },
    {
      "titleZh": "别当欧尼酱了！",
      "titleEn": "Onii-chan wa Oshimai!",
      "titleJa": "お兄ちゃんはおしまい！",
      "score": 7.6,
      "commentCount": 17860
    },
    {
      "titleZh": "死神 千年血战篇-诀别谭-",
      "titleEn": "Bleach: Thousand-Year Blood War - The Separation",
      "titleJa": "BLEACH 千年血戦篇-訣別譚-",
      "score": 7.5,
      "commentCount": 3023
    },
    {
      "titleZh": "药屋少女的呢喃",
      "titleEn": "The Apothecary Diaries",
      "titleJa": "薬屋のひとりごと",
      "score": 7.5,
      "commentCount": 10818
    },
    {
      "titleZh": "石纪元 新世界 第2部分",
      "titleEn": "Dr. STONE: NEW WORLD Part 2",
      "titleJa": "Dr.STONE NEW WORLD 第2クール",
      "score": 7.4,
      "commentCount": 3592
    },
    {
      "titleZh": "【我推的孩子】",
      "titleEn": "Oshi no Ko",
      "titleJa": "【推しの子】",
      "score": 7.4,
      "commentCount": 20028
    },
    {
      "titleZh": "超超超超超喜欢你的100个女朋友",
      "titleEn": "Hyakkano",
      "titleJa": "君のことが大大大大大好きな100人の彼女",
      "score": 7.3,
      "commentCount": 10051
    },
    {
      "titleZh": "想要成为影之实力者！ 第二季",
      "titleEn": "The Eminence in Shadow 2nd Season",
      "titleJa": "陰の実力者になりたくて！ 2nd season",
      "score": 7.3,
      "commentCount": 9764
    },
    {
      "titleZh": "命运-奇异赝品 黎明低语",
      "titleEn": "Fate/Strange Fake: Whispers of Dawn",
      "titleJa": "Fate/strange Fake -Whispers of Dawn-",
      "score": 7.3,
      "commentCount": 6460
    },
    {
      "titleZh": "无职转生 第二季 ～到了异世界就拿出真本事～",
      "titleEn": "Mushoku Tensei: Jobless Reincarnation Season 2",
      "titleJa": "無職転生Ⅱ ～異世界行ったら本気だす～",
      "score": 7.3,
      "commentCount": 15198
    },
    {
      "titleZh": "间谍过家家 第二季",
      "titleEn": "Spy x Family (2023)",
      "titleJa": "SPY×FAMILY Season 2",
      "score": 7.2,
      "commentCount": 10263
    }
  ],
  "2024": [
    {
      "titleZh": "我心里危险的东西 第二季",
      "titleEn": "The Dangers in My Heart 2nd Season",
      "titleJa": "僕の心のヤバイやつ 第2期",
      "score": 8.3,
      "commentCount": 13030
    },
    {
      "titleZh": "败犬女主太多了！",
      "titleEn": "Toooooo Many Losing Heroines!",
      "titleJa": "負けヒロインが多すぎる！",
      "score": 8,
      "commentCount": 26249
    },
    {
      "titleZh": "失忆投捕",
      "titleEn": "Boukyaku Battery (2024)",
      "titleJa": "忘却バッテリー",
      "score": 7.9,
      "commentCount": 6467
    },
    {
      "titleZh": "迷宫饭",
      "titleEn": "Delicious in Dungeon",
      "titleJa": "ダンジョン飯",
      "score": 7.8,
      "commentCount": 16767
    },
    {
      "titleZh": "夏目友人帐 柒",
      "titleEn": "Natsume's Book of Friends Season 7",
      "titleJa": "夏目友人帳 漆",
      "score": 7.8,
      "commentCount": 1715
    },
    {
      "titleZh": "为美好的世界献上祝福！第三季",
      "titleEn": "Konosuba: God`s Blessing on This Wonderful World! 3",
      "titleJa": "この素晴らしい世界に祝福を！3",
      "score": 7.7,
      "commentCount": 12633
    },
    {
      "titleZh": "GIRLS BAND CRY",
      "titleEn": "GBC",
      "titleJa": "ガールズバンドクライ",
      "score": 7.6,
      "commentCount": 23181
    },
    {
      "titleZh": "无职转生 第二季 ～到了异世界就拿出真本事～ 第2部分",
      "titleEn": "Mushoku Tensei II: Isekai Ittara Honki Dasu part 2",
      "titleJa": "無職転生Ⅱ ～異世界行ったら本気だす～ 第2クール",
      "score": 7.6,
      "commentCount": 13269
    },
    {
      "titleZh": "福星小子 第二季",
      "titleEn": "Urusei Yatsura 2nd season",
      "titleJa": "うる星やつら 第2期",
      "score": 7.5,
      "commentCount": 1439
    },
    {
      "titleZh": "胆大党",
      "titleEn": "dandadan",
      "titleJa": "ダンダダン",
      "score": 7.5,
      "commentCount": 15463
    },
    {
      "titleZh": "乱马1/2",
      "titleEn": "Ranma1/2 (2024)",
      "titleJa": "らんま1/2",
      "score": 7.5,
      "commentCount": 5627
    },
    {
      "titleZh": "义妹生活",
      "titleEn": "Gimai Seikatsu",
      "titleJa": "義妹生活",
      "score": 7.4,
      "commentCount": 10721
    },
    {
      "titleZh": "王者天下 第五季",
      "titleEn": "Kingdom 5th Season",
      "titleJa": "キングダム 第5シリーズ",
      "score": 7.4,
      "commentCount": 320
    },
    {
      "titleZh": "死神 千年血战篇-相克谭-",
      "titleEn": "Bleach Season 4, Bleach: Sennen Kessen Hen Part 3",
      "titleJa": "BLEACH 千年血戦篇-相剋譚-",
      "score": 7.4,
      "commentCount": 2141
    },
    {
      "titleZh": "深夜重拳",
      "titleEn": "Mayonaka Punch",
      "titleJa": "真夜中ぱんチ",
      "score": 7.3,
      "commentCount": 6895
    },
    {
      "titleZh": "悲喜渔生",
      "titleEn": "Negative Positive Angler",
      "titleJa": "ネガポジアングラー",
      "score": 7.3,
      "commentCount": 5095
    },
    {
      "titleZh": "狼与香辛料 行商邂逅贤狼",
      "titleEn": "Ookami to Koushinryou: Merchant Meets the Wise Wolf",
      "titleJa": "狼と香辛料 MERCHANT MEETS THE WISE WOLF",
      "score": 7.3,
      "commentCount": 4120
    },
    {
      "titleZh": "乌鸦不择主",
      "titleEn": "Yatagarasu: The Raven Does Not Choose Its Master",
      "titleJa": "烏は主を選ばない",
      "score": 7.2,
      "commentCount": 890
    },
    {
      "titleZh": "噗妮露是可爱史莱姆",
      "titleEn": "Puniru is a Kawaii Slime",
      "titleJa": "ぷにるはかわいいスライム",
      "score": 7.2,
      "commentCount": 4141
    },
    {
      "titleZh": "哎咕岛消失的舔甜歌姬",
      "titleEn": "Egumi Legacy",
      "titleJa": "エグミレガシー",
      "score": 7.2,
      "commentCount": 3755
    }
  ],
  "2025": [
    {
      "titleZh": "末日后酒店",
      "titleEn": "Apocalypse Hotel",
      "titleJa": "アポカリプスホテル",
      "score": 8.2,
      "commentCount": 14502
    },
    {
      "titleZh": "琉璃的宝石",
      "titleEn": "Introduction to Mineralogy",
      "titleJa": "瑠璃の宝石",
      "score": 8.1,
      "commentCount": 8292
    },
    {
      "titleZh": "金牌得主",
      "titleEn": "Medalist",
      "titleJa": "メダリスト",
      "score": 8,
      "commentCount": 12381
    },
    {
      "titleZh": "彻夜之歌 第二季",
      "titleEn": "CALL OF THE NIGHT Season 2",
      "titleJa": "よふかしのうた Season 2",
      "score": 7.7,
      "commentCount": 5194
    },
    {
      "titleZh": "时光流逝，饭菜依旧美味",
      "titleEn": "Food for the Soul",
      "titleJa": "日々は過ぎれど飯うまし",
      "score": 7.7,
      "commentCount": 10394
    },
    {
      "titleZh": "更衣人偶坠入爱河 第二季",
      "titleEn": "My Dress-Up Darling Season 2",
      "titleJa": "その着せ替え人形は恋をする Season 2",
      "score": 7.7,
      "commentCount": 8184
    },
    {
      "titleZh": "赛马娘 芦毛灰姑娘",
      "titleEn": "Uma Musume Cinderella Gray",
      "titleJa": "ウマ娘 シンデレラグレイ",
      "score": 7.5,
      "commentCount": 8444
    },
    {
      "titleZh": "小城日常",
      "titleEn": "CITY THE ANIMATION",
      "titleJa": "CITY THE ANIMATION",
      "score": 7.5,
      "commentCount": 7719
    },
    {
      "titleZh": "银河特急 银河☆地铁",
      "titleEn": "Ginga Tokkyuu Milky☆Subway",
      "titleJa": "銀河特急 ミルキー☆サブウェイ",
      "score": 7.5,
      "commentCount": 3924
    },
    {
      "titleZh": "新 吊带袜天使",
      "titleEn": "New PANTY & STOCKING with GARTERBELT",
      "titleJa": "New PANTY & STOCKING with GARTERBELT",
      "score": 7.5,
      "commentCount": 6349
    },
    {
      "titleZh": "药屋少女的呢喃 第二季",
      "titleEn": "The Apothecary Diaries Season 2",
      "titleJa": "薬屋のひとりごと 第2期",
      "score": 7.5,
      "commentCount": 6426
    },
    {
      "titleZh": "石纪元 科学与未来 第2部分",
      "titleEn": "Dr. STONE SCIENCE FUTURE Cour 2",
      "titleJa": "Dr.STONE SCIENCE FUTURE 第2クール",
      "score": 7.5,
      "commentCount": 2268
    },
    {
      "titleZh": "古诺希亚",
      "titleEn": "GNOSIA",
      "titleJa": "グノーシア",
      "score": 7.5,
      "commentCount": 3761
    },
    {
      "titleZh": "明天，美食广场见。",
      "titleEn": "See You Tomorrow at the Food Court",
      "titleJa": "フードコートで、また明日。",
      "score": 7.5,
      "commentCount": 6139
    },
    {
      "titleZh": "超超超超超喜欢你的100个女朋友 第二季",
      "titleEn": "Kimi no Koto ga Dai Dai Dai Dai Daisuki na 100-nin no Kanojo（2025）",
      "titleJa": "君のことが大大大大大好きな100人の彼女 第2期",
      "score": 7.5,
      "commentCount": 6449
    },
    {
      "titleZh": "我们不可能成为恋人！绝对不行。 (※似乎可行？)",
      "titleEn": "watanare",
      "titleJa": "わたしが恋人になれるわけないじゃん、ムリムリ！（※ムリじゃなかった!?）",
      "score": 7.5,
      "commentCount": 10305
    },
    {
      "titleZh": "王者天下 第六季",
      "titleEn": "キングダム 第6シリーズ",
      "titleJa": "キングダム 第6シリーズ",
      "score": 7.5,
      "commentCount": 220
    },
    {
      "titleZh": "噗妮露是可爱史莱姆 第二季",
      "titleEn": "Puniru is a Kawaii Slime Season 2",
      "titleJa": "ぷにるはかわいいスライム 第2期",
      "score": 7.4,
      "commentCount": 2209
    },
    {
      "titleZh": "我独自升级 第二季 -起于暗影-",
      "titleEn": "Ore dake Level Up na Ken: Season 2 - Arise from the Shadow",
      "titleJa": "俺だけレベルアップな件 Season 2 -Arise from the Shadow-",
      "score": 7.4,
      "commentCount": 8882
    },
    {
      "titleZh": "碧蓝之海 第二季",
      "titleEn": "Grand Blue Dreaming Season 2",
      "titleJa": "ぐらんぶる Season 2",
      "score": 7.3,
      "commentCount": 8037
    }
  ],
    "2026": [
    {
      "titleZh": "金牌得主 第二季",
      "titleEn": "Medalist Season 2",
      "titleJa": "メダリスト 第2期",
      "score": 7.9,
      "commentCount": 1862
    },
    {
      "titleZh": "葬送的芙莉莲 第二季",
      "titleEn": "Frieren: Beyond Journey's End Season 2",
      "titleJa": "葬送のフリーレン 第2期",
      "score": 7.8,
      "commentCount": 4052
    },
    {
      "titleZh": "Fate/strange Fake",
      "titleEn": "FSF",
      "titleJa": "Fate/strange Fake",
      "score": 7.7,
      "commentCount": 3829
    },
    {
      "titleZh": "相反的你和我",
      "titleEn": "You and I Are Polar Opposites",
      "titleJa": "正反対な君と僕",
      "score": 7.6,
      "commentCount": 2862
    },
    {
      "titleZh": "咒术回战 死灭回游 前篇",
      "titleEn": "Jujutsu Kaisen The Culling Game",
      "titleJa": "呪術廻戦 死滅回游 前編",
      "score": 7.6,
      "commentCount": 2032
    },
    {
      "titleZh": "黄金神威 最终章",
      "titleEn": "Golden Kamuy Final Chapter",
      "titleJa": "ゴールデンカムイ 最終章",
      "score": 7.6,
      "commentCount": 270
    },
    {
      "titleZh": "我们不可能成为恋人！绝对不行。 (※似乎可行？) 〜再次闪耀！〜",
      "titleEn": "There's No Freaking Way I'll be Your Lover! Unless... (Sequel)",
      "titleJa": "わたしが恋人になれるわけないじゃん、ムリムリ!（※ムリじゃなかった!?）〜ネクストシャイン！〜",
      "score": 7.3,
      "commentCount": 5025
    },
    {
      "titleZh": "公主大人“拷问”的时间到了 第二季",
      "titleEn": "Tis Time for \"Torture,\" Princess season2",
      "titleJa": "姫様“拷問”の時間です 第2期",
      "score": 7.3,
      "commentCount": 707
    },
    {
      "titleZh": "现在多闻君是哪一面!?",
      "titleEn": "Tamon's B-Side",
      "titleJa": "多聞くん今どっち!?",
      "score": 7,
      "commentCount": 934
    },
    {
      "titleZh": "【我推的孩子】 第三季",
      "titleEn": "\"Oshi no Ko\" 3",
      "titleJa": "【推しの子】 第3期",
      "score": 7,
      "commentCount": 2100
    },
    {
      "titleZh": "地狱乐 第二季",
      "titleEn": "Hell’s Paradise Season 2",
      "titleJa": "地獄楽 第二期",
      "score": 6.7,
      "commentCount": 668
    },
    {
      "titleZh": "名侦探光之美少女！",
      "titleEn": "Star Detective Precure!",
      "titleJa": "名探偵プリキュア！",
      "score": 6.6,
      "commentCount": 456
    },
    {
      "titleZh": "判处勇者刑 惩罚勇者9004队刑务纪录",
      "titleEn": "Yushakei",
      "titleJa": "勇者刑に処す 懲罰勇者9004隊刑務記録",
      "score": 6.7,
      "commentCount": 2154
    },
    {
      "titleZh": "透明男与人类女～不久成为夫妇的二人～",
      "titleEn": "The Invisible Man and His Soon-to-Be Wife",
      "titleJa": "透明男と人間女～そのうち夫婦になるふたり～",
      "score": 6.6,
      "commentCount": 338
    },
    {
      "titleZh": "魔都精兵的奴隶 第二季",
      "titleEn": "Mato Seihei no Slave 2",
      "titleJa": "魔都精兵のスレイブ2",
      "score": 6.6,
      "commentCount": 884
    },
    {
      "titleZh": "极速车魂 第三季",
      "titleEn": "MF GHOST Season 3",
      "titleJa": "MFゴースト 3rd Season",
      "score": 6.2,
      "commentCount": 98
    },
    {
      "titleZh": "地狱老师 第2部分",
      "titleEn": "Hell Teacher Nube",
      "titleJa": "地獄先生ぬ～べ～ 第2クール",
      "score": 5.9,
      "commentCount": 52
    },
    {
      "titleZh": "炎炎消防队 叁之章 第2部分",
      "titleEn": "Enen no Shouboutai: San no Shou Part 2",
      "titleJa": "炎炎ノ消防隊 参ノ章 第2クール",
      "score": 6.3,
      "commentCount": 186
    },
    {
      "titleZh": "铠真传 武士军团",
      "titleEn": "Yoroi Shin Den Samurai Troopers",
      "titleJa": "鎧真伝サムライトルーパー",
      "score": 5.7,
      "commentCount": 53
    },
    {
      "titleZh": "天穗之咲稻姬 心轮种稻日记",
      "titleEn": "Sakuna: Of Rice and Ruin - Kokorowa`s Rice-Farming Diary",
      "titleJa": "天穂のサクナヒメ ココロワ稲作日誌",
      "score": 6.1,
      "commentCount": 164
    }
  ]
}


// 添加一个辅助函数来根据语言获取动画标题
export const getAnimeTitle = (anime: AnimeItem, language: Language): string => {
  return anime[
    ("title" +
      language.charAt(0).toUpperCase() +
      language.slice(1)) as keyof AnimeItem
  ] as string
}

export default data
