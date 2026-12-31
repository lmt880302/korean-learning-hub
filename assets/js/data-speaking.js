// Korean Learning Hub — Speaking data (original scenarios, zh-TW explanations)
window.KLH_SPEAKING = [
 {
  "id": "s1",
  "category": "fan",
  "title": "直播留言應援",
  "prompt": "여러분, 오늘도 와 줘서 고마워요!",
  "promptZh": "大家，謝謝你們今天也來了！",
  "choices": [
   "언니, 오늘도 응원해! (eonni, oneuldo eungwonhae!)",
   "언니, 오늘도 응원할게요! (eonni, oneuldo eungwonhalgeyo!)",
   "나는 언니를 응원이다. (naneun eonnireul eungwonida.)",
   "응원 언니 오늘도. (eungwon eonni oneuldo.)"
  ],
  "answer": 1,
  "choiceExplain": "B 用 해요 體對歌手禮貌又自然；A 是半語（반말），留言區不適合；C「응원이다」文法錯誤；D 語序混亂、不成句。",
  "reference": "언니, 오늘도 응원할게요! 목소리 너무 좋아요.",
  "referenceRom": "eonni, oneuldo eungwonhalgeyo! moksori neomu joayo.",
  "referenceZh": "姊姊，今天也會應援妳！聲音太好聽了。",
  "frames": [
   "오늘도 응원할게요!",
   "목소리가 너무 좋아요",
   "항상 응원하고 있어요"
  ],
  "pitfalls": [
   {
    "wrong": "응원해!",
    "right": "응원할게요!",
    "note": "對歌手／陌生人要用 해요 體，不要用半語。"
   },
   {
    "wrong": "나는 응원이다",
    "right": "응원할게요",
    "note": "응원 是名詞，要加 하다 變動詞：응원하다。"
   }
  ]
 },
 {
  "id": "s2",
  "category": "fan",
  "title": "稱讚新歌",
  "prompt": "새 노래 어땠어요? 솔직히 말해 주세요.",
  "promptZh": "新歌怎麼樣？請老實說。",
  "choices": [
   "노래를 마음에 들어요. (noraereul maeume deureoyo.)",
   "노래 좋다. 매일 듣는다. (norae jota. maeil deunneunda.)",
   "마음 노래 들어요. (maeum norae deureoyo.)",
   "노래가 마음에 들어요. 매일 듣고 있어요. (noraega maeume deureoyo. maeil deutgo isseoyo.)"
  ],
  "answer": 3,
  "choiceExplain": "D「마음에 들어요」＝合心意、喜歡，主詞用 가 最自然；A 助詞 를 用錯；B 半語＋書面體，留言不合適；C 缺助詞、語序錯。",
  "reference": "노래가 정말 마음에 들어요. 매일 듣고 있어요.",
  "referenceRom": "noraega jeongmal maeume deureoyo. maeil deutgo isseoyo.",
  "referenceZh": "我真的很喜歡這首歌，每天都在聽。",
  "frames": [
   "노래가 마음에 들어요",
   "매일 듣고 있어요",
   "들을 때마다 기분이 좋아요"
  ],
  "pitfalls": [
   {
    "wrong": "노래를 마음에 들어요",
    "right": "노래가 마음에 들어요",
    "note": "「마음에 들다」的主詞用 이/가，不用 을/를。"
   },
   {
    "wrong": "노래 좋다",
    "right": "노래가 좋아요",
    "note": "留言要用 해요 體：좋아요。"
   }
  ]
 },
 {
  "id": "s3",
  "category": "fan",
  "title": "演唱會後留言",
  "prompt": "오늘 공연 와 주셔서 감사합니다!",
  "promptZh": "謝謝大家今天來演唱會！",
  "choices": [
   "오늘 공연 정말 감동이었어요. (oneul gongyeon jeongmal gamdongieosseoyo.)",
   "오늘 공연 감동해요. (oneul gongyeon gamdonghaeyo.)",
   "공연을 감동이었어요. (gongyeoneul gamdongieosseoyo.)",
   "감동 공연 오늘. (gamdong gongyeon oneul.)"
  ],
  "answer": 0,
  "choiceExplain": "A「감동이었어요」＝很感動（過去式描述感受）最自然；B 감동해요 不自然；C 助詞 을 用錯；D 不成句。",
  "reference": "오늘 공연 정말 감동이었어요. 또 만나요!",
  "referenceRom": "oneul gongyeon jeongmal gamdongieosseoyo. tto mannayo!",
  "referenceZh": "今天的演唱會真的很感動，下次再見！",
  "frames": [
   "정말 감동이었어요",
   "또 만나요",
   "잊지 못할 하루예요"
  ],
  "pitfalls": [
   {
    "wrong": "공연을 감동이었어요",
    "right": "공연이 감동이었어요",
    "note": "主詞助詞用 이/가。"
   },
   {
    "wrong": "감동해요",
    "right": "감동이었어요 / 감동받았어요",
    "note": "說「被感動」用 감동받았어요 或 감동이었어요。"
   }
  ]
 },
 {
  "id": "s4",
  "category": "fan",
  "title": "生日祝福留言",
  "prompt": "오늘 제 생일이에요. 축하해 주세요!",
  "promptZh": "今天是我的生日，請祝我生日快樂！",
  "choices": [
   "생일 축하해! 행복해라. (saengil chukahae! haengbokaera.)",
   "생일을 축하합니다 당신. (saengireul chukahamnida dangsin.)",
   "생일 축하해요! 행복한 하루 보내세요. (saengil chukahaeyo! haengbokan haru bonaeseyo.)",
   "축하 생일 언니. (chuka saengil eonni.)"
  ],
  "answer": 2,
  "choiceExplain": "C 禮貌自然；A 半語＋命令形不適合粉絲留言；B 당신 在韓文很少這樣用、很生硬；D 語序錯。",
  "reference": "생일 축하해요! 행복한 하루 보내세요.",
  "referenceRom": "saengil chukahaeyo! haengbokan haru bonaeseyo.",
  "referenceZh": "生日快樂！祝妳度過幸福的一天。",
  "frames": [
   "생일 축하해요",
   "행복한 하루 보내세요",
   "항상 건강하세요"
  ],
  "pitfalls": [
   {
    "wrong": "행복해라",
    "right": "행복하세요 / 행복한 하루 보내세요",
    "note": "-해라 是命令形，對歌手不禮貌。"
   },
   {
    "wrong": "당신",
    "right": "（省略主詞）",
    "note": "韓文常省略「你」，用 당신 反而生硬甚至失禮。"
   }
  ]
 },
 {
  "id": "s5",
  "category": "fan",
  "title": "安慰疲累的歌手",
  "prompt": "오늘은 조금 피곤하네요. 그래도 여러분 보고 싶었어요.",
  "promptZh": "今天有點累呢，不過還是想見大家。",
  "choices": [
   "무리하지 마. 쉬어. (murihaji ma. swieo.)",
   "피곤을 쉬세요. (pigoneul swiseyo.)",
   "무리하지 마세요. 푹 쉬세요. (murihaji maseyo. puk swiseyo.)",
   "쉬세요 피곤 언니 빨리. (swiseyo pigon eonni ppalli.)"
  ],
  "answer": 2,
  "choiceExplain": "C「무리하지 마세요」＝不要勉強自己，溫暖又禮貌；A 半語；B 피곤을 助詞錯誤；D 語序混亂。",
  "reference": "무리하지 마세요. 오늘은 푹 쉬세요.",
  "referenceRom": "murihaji maseyo. oneureun puk swiseyo.",
  "referenceZh": "不要勉強自己，今天好好休息吧。",
  "frames": [
   "무리하지 마세요",
   "푹 쉬세요",
   "건강이 제일 중요해요"
  ],
  "pitfalls": [
   {
    "wrong": "무리하지 마",
    "right": "무리하지 마세요",
    "note": "禁止句也要加 세요 才禮貌。"
   },
   {
    "wrong": "피곤을 쉬세요",
    "right": "푹 쉬세요",
    "note": "피곤하다 是形容詞，不能加 을 當受詞。"
   }
  ]
 },
 {
  "id": "s6",
  "category": "daily",
  "title": "跟朋友約見面",
  "prompt": "이번 주말에 시간 있어요?",
  "promptZh": "這週末有空嗎？",
  "choices": [
   "네, 토요일 어때요? (ne, toyoil eottaeyo?)",
   "네, 토요일은 어때? (ne, toyoireun eottae?)",
   "시간이 있어요 토요일에 나. (sigani isseoyo toyoire na.)",
   "주말 시간 나 있어. (jumal sigan na isseo.)"
  ],
  "answer": 0,
  "choiceExplain": "A 自然提出時間；B 半語（若對方用 해요 體，你也該用 해요 體）；C 語序不自然；D 缺助詞、半語。",
  "reference": "네, 토요일 오후 어때요? 카페에서 만나요.",
  "referenceRom": "ne, toyoil ohu eottaeyo? kapeeseo mannayo.",
  "referenceZh": "有，週六下午怎麼樣？在咖啡廳見吧。",
  "frames": [
   "토요일 어때요?",
   "카페에서 만나요",
   "몇 시가 좋아요?"
  ],
  "pitfalls": [
   {
    "wrong": "토요일은 어때?",
    "right": "토요일 어때요?",
    "note": "跟著對方的敬語程度回話。"
   },
   {
    "wrong": "시간 나 있어",
    "right": "시간 있어요",
    "note": "要加 요，且省略主詞更自然。"
   }
  ]
 },
 {
  "id": "s7",
  "category": "daily",
  "title": "說自己肚子餓",
  "prompt": "점심 먹었어요?",
  "promptZh": "吃午餐了嗎？",
  "choices": [
   "아직 안 먹어. 배고파. (ajik an meogeo. baegopa.)",
   "점심을 배고파요. (jeomsimeul baegopayo.)",
   "먹었어요 아직 못. (meogeosseoyo ajik mot.)",
   "아직 못 먹었어요. 배고파요. (ajik mot meogeosseoyo. baegopayo.)"
  ],
  "answer": 3,
  "choiceExplain": "D「아직 못 먹었어요」＝還沒能吃，最自然；A 半語；B 助詞錯誤；C 語序顛倒。",
  "reference": "아직 못 먹었어요. 같이 먹을래요?",
  "referenceRom": "ajik mot meogeosseoyo. gachi meogeullaeyo?",
  "referenceZh": "還沒吃，要一起吃嗎？",
  "frames": [
   "아직 못 먹었어요",
   "배고파요",
   "같이 먹을래요?"
  ],
  "pitfalls": [
   {
    "wrong": "점심을 배고파요",
    "right": "배고파요",
    "note": "배고프다 是形容詞，不接受詞。"
   },
   {
    "wrong": "아직 안 먹어",
    "right": "아직 못 먹었어요",
    "note": "過去沒吃用 못 먹었어요；안 먹어 是現在／半語。"
   }
  ]
 },
 {
  "id": "s8",
  "category": "daily",
  "title": "天氣變冷的閒聊",
  "prompt": "오늘 갑자기 추워졌네요.",
  "promptZh": "今天突然變冷了呢。",
  "choices": [
   "맞아. 따뜻하게 입어. (maja. ttatteuthage ibeo.)",
   "맞아요. 따뜻하게 입으세요. (majayo. ttatteuthage ibeuseyo.)",
   "추워요 입으세요 따뜻하게 나. (chuwoyo ibeuseyo ttatteuthage na.)",
   "날씨 춥다 입어. (nalssi chupda ibeo.)"
  ],
  "answer": 1,
  "choiceExplain": "B 先同意再關心，自然溫暖；A 半語；C 語序混亂；D 書面體＋半語。",
  "reference": "맞아요. 감기 걸리지 않게 따뜻하게 입으세요.",
  "referenceRom": "majayo. gamgi geolliji anke ttatteuthage ibeuseyo.",
  "referenceZh": "對啊，穿暖一點，別感冒了。",
  "frames": [
   "맞아요",
   "따뜻하게 입으세요",
   "감기 조심하세요"
  ],
  "pitfalls": [
   {
    "wrong": "맞아",
    "right": "맞아요",
    "note": "附和也要用 해요 體。"
   },
   {
    "wrong": "날씨 춥다",
    "right": "날씨가 추워요",
    "note": "춥다 是 ㅂ 不規則：추워요。"
   }
  ]
 },
 {
  "id": "s9",
  "category": "daily",
  "title": "稱讚對方的新髮型",
  "prompt": "머리 잘랐어요. 어때요?",
  "promptZh": "我剪頭髮了，怎麼樣？",
  "choices": [
   "잘 어울려요! 예뻐요. (jal eoullyeoyo! yeppeoyo.)",
   "잘 어울려. 예뻐. (jal eoullyeo. yeppeo.)",
   "머리가 어울려요 당신에게. (meoriga eoullyeoyo dangsinege.)",
   "예쁘다 머리. (yeppeuda meori.)"
  ],
  "answer": 0,
  "choiceExplain": "A「잘 어울려요」＝很適合你，標準稱讚；B 半語；C 당신에게 生硬；D 語序與敬語都錯。",
  "reference": "와, 잘 어울려요! 분위기가 달라졌어요.",
  "referenceRom": "wa, jal eoullyeoyo! bunwigiga dallajyeosseoyo.",
  "referenceZh": "哇，很適合妳！氛圍都不一樣了。",
  "frames": [
   "잘 어울려요",
   "분위기가 달라졌어요",
   "예뻐요"
  ],
  "pitfalls": [
   {
    "wrong": "예쁘다",
    "right": "예뻐요",
    "note": "예쁘다 要變 예뻐요（ㅡ 脫落）。"
   },
   {
    "wrong": "당신에게 어울려요",
    "right": "잘 어울려요",
    "note": "省略「你」更自然。"
   }
  ]
 },
 {
  "id": "s10",
  "category": "daily",
  "title": "道歉遲到",
  "prompt": "왜 이렇게 늦었어요?",
  "promptZh": "為什麼這麼晚？",
  "choices": [
   "미안. 차 막혔어. (mian. cha makyeosseo.)",
   "늦었어요 죄송 차. (neujeosseoyo joesong cha.)",
   "죄송해요. 차가 막혔어요. (joesonghaeyo. chaga makyeosseoyo.)",
   "차가 막혔어요 나를. (chaga makyeosseoyo nareul.)"
  ],
  "answer": 2,
  "choiceExplain": "C 先道歉再說明「塞車」，最得體；A 半語；B 不成句；D 나를 助詞錯誤。",
  "reference": "죄송해요. 차가 막혀서 늦었어요.",
  "referenceRom": "joesonghaeyo. chaga makyeoseo neujeosseoyo.",
  "referenceZh": "對不起，因為塞車所以遲到了。",
  "frames": [
   "죄송해요",
   "차가 막혔어요",
   "늦어서 미안해요"
  ],
  "pitfalls": [
   {
    "wrong": "미안",
    "right": "죄송해요 / 미안해요",
    "note": "道歉要用完整敬語。"
   },
   {
    "wrong": "차가 막혔어요 나를",
    "right": "차가 막혔어요",
    "note": "막히다 不接受詞 나를。"
   }
  ]
 },
 {
  "id": "s11",
  "category": "travel",
  "title": "在餐廳點餐",
  "prompt": "주문하시겠어요?",
  "promptZh": "要點餐了嗎？",
  "choices": [
   "비빔밥 줘. 안 맵게. (bibimbap jwo. an maepge.)",
   "비빔밥 하나 주세요. 맵지 않게 해 주세요. (bibimbap hana juseyo. maepji anke hae juseyo.)",
   "비빔밥을 하나입니다. (bibimbabeul hanaimnida.)",
   "주세요 비빔밥 맵지. (juseyo bibimbap maepji.)"
  ],
  "answer": 1,
  "choiceExplain": "B 禮貌完整；A 半語對店員失禮；C 助詞與句尾錯誤；D 語序混亂。",
  "reference": "비빔밥 하나 주세요. 맵지 않게 해 주세요.",
  "referenceRom": "bibimbap hana juseyo. maepji anke hae juseyo.",
  "referenceZh": "請給我一份拌飯，請不要做太辣。",
  "frames": [
   "하나 주세요",
   "맵지 않게 해 주세요",
   "물도 주세요"
  ],
  "pitfalls": [
   {
    "wrong": "비빔밥 줘",
    "right": "비빔밥 주세요",
    "note": "對店員要用 주세요，不能用半語 줘。"
   },
   {
    "wrong": "하나입니다",
    "right": "하나 주세요",
    "note": "點餐用 주세요，不是 입니다。"
   }
  ]
 },
 {
  "id": "s12",
  "category": "travel",
  "title": "問公車怎麼搭",
  "prompt": "어디 가세요?",
  "promptZh": "您要去哪裡？",
  "choices": [
   "홍대 가. 버스 몇 번? (hongdae ga. beoseu myeot beon?)",
   "홍대를 가려고 해요 버스를. (hongdaereul garyeogo haeyo beoseureul.)",
   "버스 홍대 몇 번 타 나. (beoseu hongdae myeot beon ta na.)",
   "홍대에 가려고 해요. 몇 번 버스 타요? (hongdaee garyeogo haeyo. myeot beon beoseu tayo?)"
  ],
  "answer": 3,
  "choiceExplain": "D「-려고 해요」表打算，助詞 에 正確；A 半語；B 홍대를 助詞錯誤；C 語序混亂。",
  "reference": "홍대에 가려고 해요. 몇 번 버스를 타면 돼요?",
  "referenceRom": "hongdaee garyeogo haeyo. myeot beon beoseureul tamyeon dwaeyo?",
  "referenceZh": "我想去弘大，要搭幾號公車呢？",
  "frames": [
   "홍대에 가려고 해요",
   "몇 번 버스 타요?",
   "어디서 내려요?"
  ],
  "pitfalls": [
   {
    "wrong": "홍대를 가요",
    "right": "홍대에 가요",
    "note": "目的地用 에，不用 을/를。"
   },
   {
    "wrong": "버스 몇 번?",
    "right": "몇 번 버스 타요?",
    "note": "完整句子更禮貌清楚。"
   }
  ]
 },
 {
  "id": "s13",
  "category": "travel",
  "title": "在商店問價格",
  "prompt": "마음에 드세요? 입어 보세요.",
  "promptZh": "喜歡嗎？試穿看看吧。",
  "choices": [
   "이거 얼마야? 다른 색 있어? (igeo eolmaya? dareun saek isseo?)",
   "이것을 얼마예요? (igeoseul eolmayeyo?)",
   "얼마 이거 색 다른. (eolma igeo saek dareun.)",
   "이거 얼마예요? 다른 색도 있어요? (igeo eolmayeyo? dareun saekdo isseoyo?)"
  ],
  "answer": 3,
  "choiceExplain": "D 禮貌自然；A 半語對店員失禮；B 助詞 을 錯誤；C 不成句。",
  "reference": "이거 얼마예요? 다른 색도 있어요?",
  "referenceRom": "igeo eolmayeyo? dareun saekdo isseoyo?",
  "referenceZh": "這個多少錢？有其他顏色嗎？",
  "frames": [
   "이거 얼마예요?",
   "다른 색도 있어요?",
   "입어 봐도 돼요?"
  ],
  "pitfalls": [
   {
    "wrong": "얼마야?",
    "right": "얼마예요?",
    "note": "問價格也要用 해요 體。"
   },
   {
    "wrong": "이것을 얼마예요",
    "right": "이거 얼마예요",
    "note": "이거 後不加 을。"
   }
  ]
 },
 {
  "id": "s14",
  "category": "travel",
  "title": "結帳時",
  "prompt": "카드로 하시겠어요, 현금으로 하시겠어요?",
  "promptZh": "要刷卡還是付現金？",
  "choices": [
   "카드. 영수증 줘. (kadeu. yeongsujeung jwo.)",
   "카드로 할게요. 영수증 주세요. (kadeuro halgeyo. yeongsujeung juseyo.)",
   "카드에 할게요. (kadeue halgeyo.)",
   "할게요 카드 영수증. (halgeyo kadeu yeongsujeung.)"
  ],
  "answer": 1,
  "choiceExplain": "B「카드로」＝用卡，助詞 로 正確；A 半語；C 에 助詞錯誤；D 語序混亂。",
  "reference": "카드로 할게요. 영수증 주세요.",
  "referenceRom": "kadeuro halgeyo. yeongsujeung juseyo.",
  "referenceZh": "我刷卡，請給我收據。",
  "frames": [
   "카드로 할게요",
   "현금으로 할게요",
   "영수증 주세요"
  ],
  "pitfalls": [
   {
    "wrong": "카드에 할게요",
    "right": "카드로 할게요",
    "note": "手段／工具用 (으)로。"
   },
   {
    "wrong": "영수증 줘",
    "right": "영수증 주세요",
    "note": "對店員用 주세요。"
   }
  ]
 },
 {
  "id": "s15",
  "category": "reaction",
  "title": "聽到高音時",
  "prompt": "(노래의 고음 부분) 어때요?",
  "promptZh": "（歌曲高音部分）怎麼樣？",
  "choices": [
   "와, 소름 돋았어! (wa, soreum dodasseo!)",
   "고음을 소름이에요. (goeumeul soreumieyo.)",
   "와, 소름 돋았어요! (wa, soreum dodasseoyo!)",
   "소름 고음 와. (soreum goeum wa.)"
  ],
  "answer": 2,
  "choiceExplain": "C「소름 돋았어요」＝起雞皮疙瘩（感動到），直播常用反應；A 半語；B 文法錯誤；D 不成句。",
  "reference": "와, 소름 돋았어요! 목소리가 정말 맑아요.",
  "referenceRom": "wa, soreum dodasseoyo! moksoriga jeongmal malgayo.",
  "referenceZh": "哇，起雞皮疙瘩了！聲音真的好清澈。",
  "frames": [
   "소름 돋았어요",
   "목소리가 맑아요",
   "너무 잘 불러요"
  ],
  "pitfalls": [
   {
    "wrong": "소름 돋았어",
    "right": "소름 돋았어요",
    "note": "留言反應也要加 요。"
   },
   {
    "wrong": "고음을 소름이에요",
    "right": "소름 돋았어요",
    "note": "固定說法是 소름 돋다。"
   }
  ]
 },
 {
  "id": "s16",
  "category": "reaction",
  "title": "歌詞觸動人心",
  "prompt": "이 가사, 마음에 와닿아요?",
  "promptZh": "這句歌詞，有打動你嗎？",
  "choices": [
   "네, 들을 때마다 울컥해요. (ne, deureul ttaemada ulkeokaeyo.)",
   "응, 들을 때마다 울컥해. (eung, deureul ttaemada ulkeokae.)",
   "가사를 울컥해요. (gasareul ulkeokaeyo.)",
   "울컥 가사 때마다. (ulkeok gasa ttaemada.)"
  ],
  "answer": 0,
  "choiceExplain": "A「들을 때마다」＝每次聽都……，自然；B 半語；C 가사를 助詞錯誤；D 語序混亂。",
  "reference": "네, 들을 때마다 울컥해요. 가사가 너무 좋아요.",
  "referenceRom": "ne, deureul ttaemada ulkeokaeyo. gasaga neomu joayo.",
  "referenceZh": "有，每次聽都鼻酸想哭，歌詞太好了。",
  "frames": [
   "들을 때마다 울컥해요",
   "가사가 너무 좋아요",
   "마음에 와닿아요"
  ],
  "pitfalls": [
   {
    "wrong": "응",
    "right": "네",
    "note": "對歌手回答用 네，不要用半語 응。"
   },
   {
    "wrong": "가사를 울컥해요",
    "right": "가사 때문에 울컥해요",
    "note": "울컥하다 不接受詞。"
   }
  ]
 },
 {
  "id": "s17",
  "category": "reaction",
  "title": "直播結束前道別",
  "prompt": "오늘 방송은 여기까지예요. 잘 자요!",
  "promptZh": "今天直播到這裡，晚安！",
  "choices": [
   "오늘도 고마워. 잘 자! (oneuldo gomawo. jal ja!)",
   "오늘도 고마워요. 잘 자요! (oneuldo gomawoyo. jal jayo!)",
   "고마워요 오늘도를. (gomawoyo oneuldoreul.)",
   "잘 자요 고마워 오늘. (jal jayo gomawo oneul.)"
  ],
  "answer": 1,
  "choiceExplain": "B 禮貌溫暖；A 半語；C 오늘도를 助詞錯誤；D 敬語不一致。",
  "reference": "오늘도 고마워요. 푹 쉬고 잘 자요!",
  "referenceRom": "oneuldo gomawoyo. puk swigo jal jayo!",
  "referenceZh": "今天也謝謝妳，好好休息，晚安！",
  "frames": [
   "오늘도 고마워요",
   "잘 자요",
   "다음에 또 만나요"
  ],
  "pitfalls": [
   {
    "wrong": "잘 자!",
    "right": "잘 자요!",
    "note": "道晚安也要加 요。"
   },
   {
    "wrong": "오늘도를",
    "right": "오늘도",
    "note": "도 後面不加 를。"
   }
  ]
 },
 {
  "id": "s18",
  "category": "reaction",
  "title": "推薦歌曲給朋友",
  "prompt": "요즘 무슨 노래 들어요?",
  "promptZh": "最近在聽什麼歌？",
  "choices": [
   "이 노래 들어 봐. 위로 돼. (i norae deureo bwa. wiro dwae.)",
   "노래를 위로가 돼요. (noraereul wiroga dwaeyo.)",
   "이 노래 꼭 들어 보세요. 위로가 돼요. (i norae kkok deureo boseyo. wiroga dwaeyo.)",
   "들어 보세요 노래 위로. (deureo boseyo norae wiro.)"
  ],
  "answer": 2,
  "choiceExplain": "C「들어 보세요」＝聽聽看，推薦自然；A 半語；B 助詞錯誤；D 語序混亂。",
  "reference": "이 노래 꼭 들어 보세요. 힘들 때 위로가 돼요.",
  "referenceRom": "i norae kkok deureo boseyo. himdeul ttae wiroga dwaeyo.",
  "referenceZh": "這首歌一定要聽聽看，辛苦時會得到安慰。",
  "frames": [
   "꼭 들어 보세요",
   "위로가 돼요",
   "힘들 때 들어요"
  ],
  "pitfalls": [
   {
    "wrong": "노래를 위로가 돼요",
    "right": "노래가 위로가 돼요",
    "note": "主詞用 가。"
   },
   {
    "wrong": "들어 봐",
    "right": "들어 보세요",
    "note": "推薦時用 보세요 更禮貌。"
   }
  ]
 }
];
