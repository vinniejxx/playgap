/* 游隙 PLAYGAP · 静态数据（原创虚构示例）
   数据源：06_素材/数据/games.json
   用途：游戏详情页渲染、相关推荐；不做个性化推荐。 */
window.PLAYGAP_DATA = {
  "site": {
    "name": "游隙",
    "nameEn": "PLAYGAP",
    "tagline": "把有限的时间，交给值得的游戏。",
    "description": "一本可以按心情翻找的游戏杂志。编辑认真试玩、写清缺点，只做固定策展，不做个性化推荐。",
    "url": "https://playgap.example",
    "language": "zh-CN",
    "editorialEmail": "hello@playgap.example",
    "issue": "2026 / 12",
    "pageCount": 5,
    "gameCount": 12,
    "themeCount": 4
  },
  "editors": [
    {
      "id": "acen",
      "name": "阿岑",
      "role": "叙事 / 解谜编辑",
      "bio": "喜欢慢节奏、文本密度高的作品。坚持把“不适合谁”写在推荐理由旁边。",
      "avatar": "editor-acen.svg"
    },
    {
      "id": "xiaoman",
      "name": "小满",
      "role": "休闲 / 合作编辑",
      "bio": "关注玩完之后人和人的关系。相信一款好游戏不需要用体力值留住你。",
      "avatar": "editor-xiaoman.svg"
    },
    {
      "id": "laozhou",
      "name": "老周",
      "role": "系统 / 推理编辑",
      "bio": "习惯把规则拆开看。偏爱允许玩家盯着机器发呆的建造游戏。",
      "avatar": "editor-laozhou.svg"
    }
  ],
  "themes": [
    {
      "id": "short-sessions",
      "number": "01",
      "title": "只有半小时，也能好好玩",
      "subtitle": "短时游戏清单",
      "description": "不靠每日任务续命，也不要求你记住复杂操作。一次坐下就能完成一小段完整体验。",
      "cover": "theme-short.svg",
      "gameIds": [
        "paper-galaxy",
        "mountain-letter",
        "tiny-orbit",
        "courtyard-afternoon"
      ],
      "featured": true
    },
    {
      "id": "two-player",
      "number": "02",
      "title": "两个人，一台屏幕",
      "subtitle": "本地合作清单",
      "description": "适合朋友来家里、情侣想一起做点事，或者两个人都想赢但更想笑的时刻。",
      "cover": "theme-two-player.svg",
      "gameIds": [
        "two-step",
        "before-dinner",
        "cogs-and-wheat"
      ],
      "featured": false
    },
    {
      "id": "gentle",
      "number": "03",
      "title": "不想打打杀杀，只想被温柔接住",
      "subtitle": "疗愈游戏清单",
      "description": "没有倒计时和失败惩罚。你可以在里面散步、种花，或者只是把一封信读完。",
      "cover": "theme-gentle.svg",
      "gameIds": [
        "tundra-post",
        "courtyard-afternoon",
        "mountain-letter"
      ],
      "featured": false
    },
    {
      "id": "stories",
      "number": "04",
      "title": "故事结束以后，还会想起",
      "subtitle": "叙事游戏清单",
      "description": "不靠反转堆砌，而是让人物在结束之后还留在你脑子里。含少量内容提示，请按承受度选择。",
      "cover": "theme-stories.svg",
      "gameIds": [
        "starport-embers",
        "echoes-in-blue",
        "midnight-convenience",
        "pier-seven"
      ],
      "featured": false
    }
  ],
  "games": [
    {
      "id": "starport-embers",
      "title": "星港余烬",
      "titleEn": "STARPORT EMBERS",
      "cover": "starport-embers.svg",
      "genres": [
        "叙事",
        "冒险"
      ],
      "platforms": [
        "PC",
        "Switch"
      ],
      "duration": "6–8 小时",
      "durationBucket": "over3",
      "players": "单人",
      "mood": "孤独 / 温柔科幻",
      "moods": [
        "想被故事击中"
      ],
      "difficulty": "低，重叙事",
      "language": "简体中文",
      "contentNotes": "涉及离别与死亡意象，无血腥画面。",
      "tagline": "在最后一班离港飞船起飞前，替陌生人读完他们的信。",
      "summary": "一座即将关闭的星港，七封没有寄出的信。你只有一夜时间，决定谁该被记住。",
      "editorId": "acen",
      "editorQuote": "它不急着让你拯救世界，只让你认真读完一个人的告别。",
      "why": "用空间叙事代替任务清单，走廊里的每张便签都能拼出一段关系。6–8 小时的长度刚好，不会用重复劳动稀释情绪。适合想被故事轻轻推一下的夜晚。",
      "suitableFor": [
        "喜欢《去月球》式叙事",
        "能接受慢节奏",
        "想在一个周末通关"
      ],
      "notSuitableFor": [
        "需要高操作挑战",
        "排斥阅读文本",
        "希望多结局高自由度"
      ],
      "highlights": [
        "空间叙事",
        "原创配乐",
        "无失败惩罚"
      ],
      "themeIds": [
        "stories"
      ],
      "featured": false,
      "addedAt": "2026-10-18",
      "sortOrder": 1,
      "accent": "#C56A45"
    },
    {
      "id": "tundra-post",
      "title": "苔原邮差",
      "titleEn": "TUNDRA POST",
      "cover": "tundra-post.svg",
      "genres": [
        "叙事",
        "冒险"
      ],
      "platforms": [
        "PC",
        "Switch"
      ],
      "duration": "3–4 小时",
      "durationBucket": "over3",
      "players": "单人",
      "mood": "安静 / 治愈",
      "moods": [
        "想放空",
        "想被温柔接住"
      ],
      "difficulty": "低",
      "language": "简体中文",
      "contentNotes": "无。",
      "tagline": "雪停之前，把最后一封信送到山那边。",
      "summary": "你是一名极地邮差，带着一条老狗和一只旧收音机，在无尽的白色里辨认方向。",
      "editorId": "xiaoman",
      "editorQuote": "它把“送达”变成了一件很庄重的小事。",
      "why": "没有战斗、没有计时器，只有风声和脚下的雪。路线设计会让玩家自然放慢速度，3–4 小时像一次短途旅行。适合下班后不想被任何系统催促的人。",
      "suitableFor": [
        "想放空",
        "喜欢散步模拟",
        "一个人安静玩"
      ],
      "notSuitableFor": [
        "追求刺激",
        "需要明确目标",
        "不喜欢慢节奏"
      ],
      "highlights": [
        "极简操作",
        "环境音景",
        "章节式存档"
      ],
      "themeIds": [
        "gentle",
        "stories"
      ],
      "featured": true,
      "addedAt": "2026-11-22",
      "sortOrder": 2,
      "accent": "#78938A"
    },
    {
      "id": "paper-galaxy",
      "title": "纸上银河",
      "titleEn": "PAPER GALAXY",
      "cover": "paper-galaxy.svg",
      "genres": [
        "解谜"
      ],
      "platforms": [
        "PC",
        "Switch",
        "Mobile"
      ],
      "duration": "2–3 小时",
      "durationBucket": "1to3",
      "players": "单人",
      "mood": "烧脑 / 浪漫",
      "moods": [
        "想动动脑"
      ],
      "difficulty": "中",
      "language": "简体中文",
      "contentNotes": "无。",
      "tagline": "把一张纸折成航道，在书桌上抵达宇宙。",
      "summary": "通过折叠、透光和旋转纸片，解开一座纸上天文台的秘密。",
      "editorId": "acen",
      "editorQuote": "最浪漫的宇宙，可能只有一张书桌那么大。",
      "why": "二十多个谜题围绕“纸”的物理特性展开，规则清楚但答案常在意料之外。单局 2–3 小时，适合一个下午，也适合分两次玩。",
      "suitableFor": [
        "喜欢解谜",
        "想找短篇",
        "喜欢手绘风"
      ],
      "notSuitableFor": [
        "对空间旋转敏感",
        "想玩动作游戏",
        "需要大量剧情"
      ],
      "highlights": [
        "折纸交互",
        "无文字提示",
        "动态原声"
      ],
      "themeIds": [
        "short-sessions"
      ],
      "featured": false,
      "addedAt": "2026-09-30",
      "sortOrder": 3,
      "accent": "#2E4057"
    },
    {
      "id": "echoes-in-blue",
      "title": "深蓝回声",
      "titleEn": "ECHOES IN BLUE",
      "cover": "echoes-in-blue.svg",
      "genres": [
        "冒险",
        "解谜"
      ],
      "platforms": [
        "PC",
        "Switch"
      ],
      "duration": "5–6 小时",
      "durationBucket": "over3",
      "players": "单人",
      "mood": "神秘 / 轻微紧张",
      "moods": [
        "想被故事击中",
        "想动动脑"
      ],
      "difficulty": "中低",
      "language": "简体中文",
      "contentNotes": "深海幽闭感、短暂追逐，无跳吓。",
      "tagline": "海面之下，有什么在重复你的名字。",
      "summary": "驾驶一台旧潜艇，在废弃观测站之间寻找一段被抹去的录音。",
      "editorId": "laozhou",
      "editorQuote": "它知道什么时候该安静，什么时候该让你屏住呼吸。",
      "why": "探索节奏克制，恐惧来自声音和光线而不是跳吓。5–6 小时能完整讲完一个悬疑故事，结尾值得重看一遍开头。",
      "suitableFor": [
        "喜欢海洋与悬疑",
        "能接受轻微紧张",
        "想一口气通关"
      ],
      "notSuitableFor": [
        "对深海恐惧",
        "需要频繁战斗",
        "希望轻松治愈"
      ],
      "highlights": [
        "声呐解谜",
        "无跳吓",
        "电影化镜头"
      ],
      "themeIds": [
        "stories"
      ],
      "featured": false,
      "addedAt": "2026-10-05",
      "sortOrder": 4,
      "accent": "#245A67"
    },
    {
      "id": "courtyard-afternoon",
      "title": "庭院午后",
      "titleEn": "COURTYARD AFTERNOON",
      "cover": "courtyard-afternoon.svg",
      "genres": [
        "模拟",
        "休闲"
      ],
      "platforms": [
        "PC",
        "Mobile"
      ],
      "duration": "20–30 分钟 / 天",
      "durationBucket": "under30",
      "players": "单人",
      "mood": "放松 / 日常",
      "moods": [
        "想放空",
        "想被温柔接住"
      ],
      "difficulty": "无",
      "language": "简体中文",
      "contentNotes": "无。",
      "tagline": "给植物浇水，等一封信，顺便浪费一个下午。",
      "summary": "打理一座会随时间变化的小庭院，收集邻居留下的便条。",
      "editorId": "xiaoman",
      "editorQuote": "不追求效率的模拟游戏，才真的像休息。",
      "why": "没有体力值、没有每日任务，退出也不会惩罚你。适合午休或睡前玩一小段，20–30 分钟刚好。",
      "suitableFor": [
        "想放松",
        "喜欢种田布置",
        "只有碎片时间"
      ],
      "notSuitableFor": [
        "追求目标感",
        "喜欢强剧情",
        "需要多人"
      ],
      "highlights": [
        "实时季节",
        "无体力限制",
        "离线可玩"
      ],
      "themeIds": [
        "gentle",
        "short-sessions"
      ],
      "featured": false,
      "addedAt": "2026-08-21",
      "sortOrder": 5,
      "accent": "#8A9365"
    },
    {
      "id": "cogs-and-wheat",
      "title": "齿轮与麦穗",
      "titleEn": "COGS & WHEAT",
      "cover": "cogs-and-wheat.svg",
      "genres": [
        "模拟",
        "策略"
      ],
      "platforms": [
        "PC"
      ],
      "duration": "12–15 小时",
      "durationBucket": "over3",
      "players": "单人 / 2 人合作",
      "mood": "专注 / 成就感",
      "moods": [
        "想动动脑"
      ],
      "difficulty": "中高",
      "language": "简体中文",
      "contentNotes": "无。",
      "tagline": "从一台水车开始，把整片山谷变成会呼吸的机器。",
      "summary": "规划农田、水道与工坊，让一座小村庄在你的齿轮间运转起来。",
      "editorId": "laozhou",
      "editorQuote": "它不催你扩张，允许你盯着一台机器看很久。",
      "why": "自动化系统有深度，但前期引导足够温和；支持两人共用一个存档，适合周末一起规划。12–15 小时能建起第一条完整产线。",
      "suitableFor": [
        "喜欢规划",
        "想和朋友合作",
        "享受系统优化"
      ],
      "notSuitableFor": [
        "不喜欢复杂界面",
        "想短时间通关",
        "排斥重复调试"
      ],
      "highlights": [
        "无战斗",
        "双人共享存档",
        "沙盒模式"
      ],
      "themeIds": [
        "two-player"
      ],
      "featured": false,
      "addedAt": "2026-07-14",
      "sortOrder": 6,
      "accent": "#A66A3C"
    },
    {
      "id": "two-step",
      "title": "双人舞步",
      "titleEn": "TWO-STEP",
      "cover": "two-step.svg",
      "genres": [
        "合作",
        "休闲"
      ],
      "platforms": [
        "PC",
        "Switch"
      ],
      "duration": "2–3 小时",
      "durationBucket": "1to3",
      "players": "2 人本地",
      "mood": "欢乐 / 协作",
      "moods": [
        "想和朋友大笑"
      ],
      "difficulty": "低",
      "language": "简体中文",
      "contentNotes": "无。",
      "tagline": "踩错拍子也没关系，重要的是别松开对方的手。",
      "summary": "两个人分别控制舞者的左右脚，在越来越快的节奏里完成一支舞。",
      "editorId": "xiaoman",
      "editorQuote": "最好笑的瞬间，永远是两个人同时踩错。",
      "why": "规则一句话就能讲清，失败成本低，适合和不常玩游戏的人一起玩。2–3 小时能通关，聚会场景也不会拖太久。",
      "suitableFor": [
        "情侣或朋友",
        "本地双人",
        "想轻松大笑"
      ],
      "notSuitableFor": [
        "想单人玩",
        "追求硬核音游",
        "需要在线联机"
      ],
      "highlights": [
        "本地双人",
        "辅助模式",
        "无失败惩罚"
      ],
      "themeIds": [
        "two-player"
      ],
      "featured": false,
      "addedAt": "2026-11-08",
      "sortOrder": 7,
      "accent": "#D8806B"
    },
    {
      "id": "midnight-convenience",
      "title": "午夜便利店",
      "titleEn": "MIDNIGHT CONVENIENCE",
      "cover": "midnight-convenience.svg",
      "genres": [
        "叙事",
        "模拟"
      ],
      "platforms": [
        "PC",
        "Switch"
      ],
      "duration": "4–5 小时",
      "durationBucket": "over3",
      "players": "单人",
      "mood": "怪谈 / 温暖",
      "moods": [
        "想被故事击中",
        "想被温柔接住"
      ],
      "difficulty": "低",
      "language": "简体中文",
      "contentNotes": "轻微灵异与夜间场景，无跳吓。",
      "tagline": "凌晨两点，便利店的门被推开，来的不一定是人。",
      "summary": "值七个夜班，接待形形色色的客人，也慢慢拼出这家店的过去。",
      "editorId": "acen",
      "editorQuote": "它用最日常的场景，讲了一个很不日常的告别。",
      "why": "每个夜班 30–40 分钟，结构像短剧；选择不影响生死，只影响你怎样记住这些客人。适合睡前玩一章。",
      "suitableFor": [
        "喜欢怪谈",
        "喜欢短章节",
        "想被轻轻吓一下"
      ],
      "notSuitableFor": [
        "害怕灵异",
        "想要复杂推理",
        "需要动作操作"
      ],
      "highlights": [
        "单元剧结构",
        "7 个夜晚",
        "无死亡结局"
      ],
      "themeIds": [
        "stories",
        "gentle"
      ],
      "featured": false,
      "addedAt": "2026-11-28",
      "sortOrder": 8,
      "accent": "#4F4A6B"
    },
    {
      "id": "mountain-letter",
      "title": "山与信",
      "titleEn": "MOUNTAIN, LETTER",
      "cover": "mountain-letter.svg",
      "genres": [
        "叙事",
        "解谜"
      ],
      "platforms": [
        "Mobile",
        "Switch"
      ],
      "duration": "1.5–2 小时",
      "durationBucket": "1to3",
      "players": "单人",
      "mood": "安静 / 思念",
      "moods": [
        "想被温柔接住"
      ],
      "difficulty": "低",
      "language": "简体中文",
      "contentNotes": "涉及亲人离世，情绪浓度较高。",
      "tagline": "沿着山路向上，替奶奶把没说完的话说完。",
      "summary": "用一张旧地图和几封信，在熟悉的山路上重新认识一个人。",
      "editorId": "xiaoman",
      "editorQuote": "两小时很短，但足够好好告别。",
      "why": "交互简单，重点在阅读和行走；没有失败，也没有拖时长。适合一个安静的晚上，一次玩完。",
      "suitableFor": [
        "想玩短篇",
        "喜欢步行叙事",
        "想好好哭一下"
      ],
      "notSuitableFor": [
        "排斥悲伤题材",
        "需要玩法深度",
        "不想读文字"
      ],
      "highlights": [
        "竖屏友好",
        "一章一封信",
        "无时间压力"
      ],
      "themeIds": [
        "short-sessions",
        "gentle",
        "stories"
      ],
      "featured": false,
      "addedAt": "2026-11-02",
      "sortOrder": 9,
      "accent": "#5F7863"
    },
    {
      "id": "pier-seven",
      "title": "第七码头",
      "titleEn": "PIER SEVEN",
      "cover": "pier-seven.svg",
      "genres": [
        "解谜",
        "叙事"
      ],
      "platforms": [
        "PC"
      ],
      "duration": "5–7 小时",
      "durationBucket": "over3",
      "players": "单人",
      "mood": "紧张 / 烧脑",
      "moods": [
        "想动动脑",
        "想被故事击中"
      ],
      "difficulty": "中高",
      "language": "简体中文",
      "contentNotes": "犯罪现场、轻微血腥，无直观暴力演出。",
      "tagline": "潮水退去后，第七码头留下了一艘不存在的船。",
      "summary": "以一份旧航海日志为线索，在封闭港区里核对每个人的时间线。",
      "editorId": "laozhou",
      "editorQuote": "线索都摆在桌上，但它赌你会先怀疑错人。",
      "why": "推理逻辑扎实，关键线索可回看，不靠猜；5–7 小时刚好讲完一个案件。适合想认真做笔记的周末。",
      "suitableFor": [
        "喜欢推理",
        "愿意做笔记",
        "想玩完整案件"
      ],
      "notSuitableFor": [
        "害怕犯罪题材",
        "需要动作",
        "不想阅读大量文本"
      ],
      "highlights": [
        "时间线系统",
        "线索回看",
        "无随机惩罚"
      ],
      "themeIds": [
        "stories"
      ],
      "featured": false,
      "addedAt": "2026-11-30",
      "sortOrder": 10,
      "accent": "#8A4B42"
    },
    {
      "id": "tiny-orbit",
      "title": "小小轨道",
      "titleEn": "TINY ORBIT",
      "cover": "tiny-orbit.svg",
      "genres": [
        "休闲",
        "解谜"
      ],
      "platforms": [
        "Mobile",
        "Switch"
      ],
      "duration": "10–20 分钟 / 关",
      "durationBucket": "under30",
      "players": "单人",
      "mood": "轻松 / 创意",
      "moods": [
        "想放空"
      ],
      "difficulty": "低",
      "language": "简体中文",
      "contentNotes": "无。",
      "tagline": "用手指画一条轨道，让迷路的小星球回家。",
      "summary": "在极简的宇宙里画线、借力，把一颗颗小星球送回轨道。",
      "editorId": "acen",
      "editorQuote": "没有倒计时，只有“再来一关”的冲动。",
      "why": "单手可玩，每关 10–20 分钟，失败即刻重来。适合通勤或排队时玩，不需要记住复杂剧情。",
      "suitableFor": [
        "只有碎片时间",
        "喜欢单手操作",
        "想放空"
      ],
      "notSuitableFor": [
        "想要长流程",
        "追求剧情",
        "需要高难度"
      ],
      "highlights": [
        "单手操作",
        "100+ 关卡",
        "无内购"
      ],
      "themeIds": [
        "short-sessions"
      ],
      "featured": false,
      "addedAt": "2026-12-02",
      "sortOrder": 11,
      "accent": "#3C6E71"
    },
    {
      "id": "before-dinner",
      "title": "晚饭之前",
      "titleEn": "BEFORE DINNER",
      "cover": "before-dinner.svg",
      "genres": [
        "合作",
        "休闲"
      ],
      "platforms": [
        "PC",
        "Mobile"
      ],
      "duration": "15–30 分钟 / 局",
      "durationBucket": "under30",
      "players": "2–4 人",
      "mood": "爆笑 / 热闹",
      "moods": [
        "想和朋友大笑"
      ],
      "difficulty": "低",
      "language": "简体中文",
      "contentNotes": "无。",
      "tagline": "在妈妈喊吃饭之前，把厨房里的灾难收拾干净。",
      "summary": "四个人分工切菜、端盘、灭火，在 15 分钟内做出一顿晚饭。",
      "editorId": "xiaoman",
      "editorQuote": "最有效的团建，是一起把汤洒在地上。",
      "why": "一局 15–30 分钟，规则会随关卡变化但不需要教程；支持本地和在线，适合聚会破冰。",
      "suitableFor": [
        "朋友聚会",
        "想快速上手",
        "喜欢混乱合作"
      ],
      "notSuitableFor": [
        "想一个人玩",
        "需要深度策略",
        "讨厌手忙脚乱"
      ],
      "highlights": [
        "2–4 人",
        "跨平台联机",
        "15 分钟一局"
      ],
      "themeIds": [
        "two-player"
      ],
      "featured": false,
      "addedAt": "2026-12-04",
      "sortOrder": 12,
      "accent": "#D9A441"
    }
  ]
};
