// KOTOHOGI デジタル教材データベース（全46記事：文法20・昔話10・ニュース10・ビジネス3・生活文化3）

// カテゴリー別SVGイラスト定義
const ILLUST_SVGS = {
  snow: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#eff6ff"/><circle cx="40" cy="20" r="3" fill="#fff"/><circle cx="110" cy="15" r="2.5" fill="#fff"/><circle cx="195" cy="24" r="3" fill="#fff"/><path d="M0 82 Q120 72 240 82 L240 100 L0 100 Z" fill="#dbeafe"/><g transform="translate(75,24)"><rect x="10" y="28" width="22" height="28" rx="8" fill="#94a3b8"/><circle cx="21" cy="19" r="11" fill="#cbd5e1"/><polygon points="21,1 2,14 40,14" fill="#f59e0b"/></g><g transform="translate(130,24)"><rect x="10" y="28" width="22" height="28" rx="8" fill="#94a3b8"/><circle cx="21" cy="19" r="11" fill="#cbd5e1"/><polygon points="21,1 2,14 40,14" fill="#f59e0b"/></g></svg>`,
  straw: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#fefce8"/><path d="M40 75 L85 30" stroke="#eab308" stroke-width="5" stroke-linecap="round"/><path d="M105 52 L135 52 M127 44 L135 52 L127 60" stroke="#f97316" stroke-width="4" fill="none"/><circle cx="175" cy="54" r="20" fill="#f97316"/><path d="M175 34 Q183 25 192 30 Q183 38 175 34 Z" fill="#16a34a"/></svg>`,
  crane: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#fdf2f8"/><circle cx="120" cy="50" r="32" fill="#fce7f3"/><path d="M85 62 Q115 35 155 48 Q125 60 85 62 Z" fill="#fff" stroke="#64748b" stroke-width="2"/><polygon points="155,48 172,45 156,52" fill="#f97316"/><circle cx="148" cy="46" r="2" fill="#dc2626"/></svg>`,
  ocean: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#ecfeff"/><path d="M0 65 Q60 55 120 65 T240 65 L240 100 L0 100 Z" fill="#06b6d4"/><ellipse cx="120" cy="52" rx="26" ry="14" fill="#16a34a"/><circle cx="150" cy="48" r="8" fill="#15803d"/><rect x="108" y="34" width="24" height="14" rx="2" fill="#f59e0b"/></svg>`,
  peach: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#fff1f2"/><path d="M0 72 Q120 62 240 72 L240 100 L0 100 Z" fill="#bae6fd"/><path d="M120 24 C95 24 85 52 120 76 C155 52 145 24 120 24 Z" fill="#fda4af" stroke="#f43f5e" stroke-width="2"/></svg>`,
  riceball: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#fefce8"/><polygon points="120,20 82,80 158,80" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><rect x="106" y="56" width="28" height="24" rx="3" fill="#1e293b"/></svg>`,
  wisdom: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#f5f3ff"/><circle cx="120" cy="45" r="22" fill="#fde047"/><path d="M110 67 L130 67 L127 78 L113 78 Z" fill="#64748b"/><line x1="120" y1="12" x2="120" y2="18" stroke="#eab308" stroke-width="3"/><line x1="88" y1="25" x2="94" y2="30" stroke="#eab308" stroke-width="3"/><line x1="152" y1="25" x2="146" y2="30" stroke="#eab308" stroke-width="3"/></svg>`,
  cashless: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#f0fdf4"/><rect x="70" y="14" width="46" height="72" rx="6" fill="#1e293b"/><rect x="74" y="20" width="38" height="58" fill="#fff"/><circle cx="93" cy="48" r="11" fill="#22c55e"/><path d="M132 38 Q145 50 132 62 M142 32 Q160 50 142 68" stroke="#0284c7" stroke-width="3" fill="none"/></svg>`,
  train: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#eff6ff"/><polygon points="175,16 130,72 220,72" fill="#3b82f6"/><polygon points="175,16 160,35 175,32 190,35" fill="#fff"/><path d="M20 70 L135 70 Q162 70 172 60 Q152 52 125 52 L20 52 Z" fill="#fff" stroke="#1e293b" stroke-width="2"/><path d="M20 63 L165 63" stroke="#0284c7" stroke-width="3.5"/></svg>`,
  food: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#fff7ed"/><path d="M70 50 Q120 92 170 50 Z" fill="#1e293b"/><ellipse cx="120" cy="50" rx="50" ry="10" fill="#f97316"/><line x1="65" y1="32" x2="175" y2="26" stroke="#92400e" stroke-width="3"/></svg>`,
  sakura: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#fdf2f8"/><circle cx="95" cy="48" r="24" fill="#fbcfe8"/><circle cx="135" cy="42" r="28" fill="#f9a8d4"/><circle cx="155" cy="58" r="20" fill="#fbcfe8"/><rect x="118" y="65" width="10" height="28" fill="#78350f"/></svg>`,
  tech: `<svg viewBox="0 0 240 100" width="100%" height="95" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="100" rx="8" fill="#f1f5f9"/><rect x="92" y="25" width="56" height="44" rx="10" fill="#38bdf8"/><circle cx="108" cy="45" r="5" fill="#fff"/><circle cx="132" cy="45" r="5" fill="#fff"/><line x1="120" y1="14" x2="120" y2="25" stroke="#0284c7" stroke-width="3"/><circle cx="120" cy="12" r="4" fill="#f59e0b"/></svg>`
};

const KOTOHOGI_MATERIALS = [
  // =========================================================================
  // 1. 文法テキスト（全20記事：超入門から中級まで段階的に網羅）
  // =========================================================================
  {
    id: "g-01", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 01",
    titleJa: "「〜は 〜です」を使って自己紹介をしよう",
    titleRuby: "「〜は 〜です」を<ruby>使<rt>つか</rt></ruby>って<ruby>自己紹介<rt>じこしょうかい</rt></ruby>をしよう",
    titleEn: "Self-Introduction Using '~ wa ~ desu' (A is B)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【名前・国・仕事】＋ は ＋ 【名詞】＋ です。\n例1：はじめまして。私はジョスリンです。\n例2：アメリカから来ました。大学生です。", ruby: "【<ruby>名前<rt>なまえ</rt></ruby>・<ruby>国<rt>くに</rt></ruby>・<ruby>仕事<rt>しごと</rt></ruby>】＋ は ＋ 【<ruby>名詞<rt>めいし</rt></ruby>】＋ です。\n<ruby>例<rt>れい</rt></ruby>1：はじめまして。<ruby>私<rt>わたし</rt></ruby>はジョスリンです。\n<ruby>例<rt>れい</rt></ruby>2：アメリカから<ruby>来<rt>き</rt></ruby>ました。<ruby>大学生<rt>だいがくせい</rt></ruby>です。", en: "[Topic] + wa + [Noun] + desu.\nEx 1: Nice to meet you. I am Jocelyn.\nEx 2: I am from the USA. I am a university student." },
      { headingJa: "2. 先生と生徒の会話練習", headingEn: "2. Dialogue Practice", ja: "先生：こんにちは！私は児玉です。お名前は何ですか？\n生徒：こんにちは。私は〇〇です。会社員です。\n先生：よろしくお願いします！", ruby: "<ruby>先生<rt>せんせい</rt></ruby>：こんにちは！<ruby>私<rt>わたし</rt></ruby>は<ruby>児玉<rt>こだま</rt></ruby>です。お<ruby>名前<rt>なまえ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか？\n<ruby>生徒<rt>せいと</rt></ruby>：こんにちは。<ruby>私<rt>わたし</rt></ruby>は〇〇です。<ruby>会社員<rt>かいしゃいん</rt></ruby>です。\n<ruby>先生<rt>せんせい</rt></ruby>：よろしくお願いします！", en: "Teacher: Hello! I am Kodama. What is your name?\nStudent: Hello. I am [Name]. I am an office worker.\nTeacher: Nice to meet you!" }
    ],
    vocab: [{ word: "はじめまして", meaning: "Nice to meet you (first time)" }, { word: "大学生（だいがくせい）", meaning: "University student" }, { word: "会社員（かいしゃいん）", meaning: "Company employee" }],
    discussionJa: ["先生と生徒でお互いに自己紹介をしてみましょう！", "あなたの出身国と職業を日本語で言ってみましょう。"],
    discussionEn: ["Let's introduce ourselves to each other!", "Say your home country and occupation in Japanese."],
    teacherGuideJa: "一番最初の入門レッスンです。ゆっくり笑顔で相槌を打ちながら、生徒さんの名前・出身・お仕事を聞いてあげてください。",
    teacherGuideEn: "First introductory lesson. Speak slowly and warmly ask about their name, country, and job."
  },
  {
    id: "g-02", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 02",
    titleJa: "「これ・それ・あれ」で身の回りの物を指さそう",
    titleRuby: "「これ・それ・あれ」で<ruby>身<rt>み</rt></ruby>の<ruby>回<rt>まわ</rt></ruby>りの<ruby>物<rt>もの</rt></ruby>を<ruby>指<rt>ゆび</rt></ruby>さそう",
    titleEn: "Pointing at Things Using 'Kore, Sore, Are' (This / That)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "これ（話し手の近く）／ それ（聞き手の近く）／ あれ（遠く）\n例1：これは日本の緑茶です。\n例2：それは何ですか？ ― これは私のカメラです。", ruby: "これ（<ruby>話<rt>はな</rt></ruby>し<ruby>手<rt>て</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>く）／ それ（<ruby>聞<rt>き</rt></ruby>き<ruby>手<rt>て</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>く）／ あれ（<ruby>遠<rt>とお</rt></ruby>く）\n<ruby>例<rt>れい</rt></ruby>1：これは<ruby>日本<rt>にほん</rt></ruby>の<ruby>緑茶<rt>りょくちゃ</rt></ruby>です。\n<ruby>例<rt>れい</rt></ruby>2：それは<ruby>何<rt>なん</rt></ruby>ですか？ ― これは<ruby>私<rt>わたし</rt></ruby>のカメラです。", en: "Kore (near speaker) / Sore (near listener) / Are (far from both)\nEx 1: This is Japanese green tea.\nEx 2: What is that? — This is my camera." }
    ],
    vocab: [{ word: "緑茶（りょくちゃ）", meaning: "Green tea" }, { word: "本（ほん）", meaning: "Book" }, { word: "時計（とけい）", meaning: "Watch / clock" }],
    discussionJa: ["カメラの前に自分の好きな物（マグカップ・本・スマホ等）を映して「これは〜です」と紹介しましょう！"],
    discussionEn: ["Show your favorite item on camera and introduce it using 'Kore wa ~ desu'!"],
    teacherGuideJa: "先生の机の上にある湯呑みや眼鏡などをカメラに見せながら「これは何ですか？」とクイズ形式で進めると盛り上がります。",
    teacherGuideEn: "Show items on your desk (teacup, glasses) to the camera and play a 'What is this?' quiz."
  },
  {
    id: "g-03", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 03",
    titleJa: "「〜ます／〜ません」で毎日の習慣を話そう",
    titleRuby: "「〜ます／〜ません」で<ruby>毎日<rt>まいにち</rt></ruby>の<ruby>習慣<rt>しゅうかん</rt></ruby>を<ruby>話<rt>はな</rt></ruby>そう",
    titleEn: "Talking About Daily Habits Using '~masu / ~masen'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "毎朝コーヒーを飲みます。（肯定）／ お酒は飲みません。（否定）\n例：私は毎日7時に起きます。夜はテレビを見ません。", ruby: "<ruby>毎朝<rt>まいあさ</rt></ruby>コーヒーを<ruby>飲<rt>の</rt></ruby>みます。／ お<ruby>酒<rt>さけ</rt></ruby>は<ruby>飲<rt>の</rt></ruby>みません。\n<ruby>例<rt>れい</rt></ruby>：<ruby>私<rt>わたし</rt></ruby>は<ruby>毎日<rt>まいにち</rt></ruby>7<ruby>時<rt>じ</rt></ruby>に<ruby>起<rt>お</rt></ruby>きます。<ruby>夜<rt>よる</rt></ruby>はテレビを<ruby>見<rt>み</rt></ruby>ません。", en: "I drink coffee every morning. / I don't drink alcohol.\nEx: I wake up at 7 every day. I don't watch TV at night." }
    ],
    vocab: [{ word: "起きます（おきます）", meaning: "To wake up" }, { word: "寝ます（ねます）", meaning: "To sleep" }, { word: "食べます（たべます）", meaning: "To eat" }],
    discussionJa: ["毎朝何時に起きますか？朝ごはんは何を食べますか？"],
    discussionEn: ["What time do you wake up every morning? What do you eat for breakfast?"],
    teacherGuideJa: "先生の朝のルーティン（散歩や新聞など）も紹介してあげましょう。",
    teacherGuideEn: "Share your own morning routine (walking, reading the newspaper) with the student."
  },
  {
    id: "g-04", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 04",
    titleJa: "「〜に行きます／来ます／帰ります」で移動を伝えよう",
    titleRuby: "「〜に<ruby>行<rt>い</rt></ruby>きます／<ruby>来<rt>き</rt></ruby>ます／<ruby>帰<rt>かえ</rt></ruby>ります」で<ruby>移動<rt>いどう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えよう",
    titleEn: "Expressing Movement with 'Ikimasu / Kimasu / Kaerimasu'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【場所】＋ へ（に）＋ 行きます／来ます／帰ります。\n例1：週末はスーパーへ行きます。\n例2：来年、日本へ来ます。", ruby: "【<ruby>場所<rt>ばしょ</rt></ruby>】＋ へ（に）＋ <ruby>行<rt>い</rt></ruby>きます／<ruby>来<rt>き</rt></ruby>ます／<ruby>帰<rt>かえ</rt></ruby>ります。\n<ruby>例<rt>れい</rt></ruby>1：<ruby>週末<rt>しゅうまつ</rt></ruby>はスーパーへ<ruby>行<rt>い</rt></ruby>きます。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>来年<rt>らいねん</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby>ます。", en: "[Place] + e (ni) + ikimasu / kimasu / kaerimasu.\nEx 1: I go to the supermarket on weekends.\nEx 2: I will come to Japan next year." }
    ],
    vocab: [{ word: "週末（しゅうまつ）", meaning: "Weekend" }, { word: "駅（えき）", meaning: "Train station" }, { word: "図書館（としょかん）", meaning: "Library" }],
    discussionJa: ["今度の週末はどこへ行きますか？"],
    discussionEn: ["Where are you going this coming weekend?"],
    teacherGuideJa: "「電車で行きます」「歩いて行きます」など交通手段も軽く添えて練習しましょう。",
    teacherGuideEn: "Practice adding transportation methods like 'densha de ikimasu' (go by train)."
  },
  {
    id: "g-05", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 05",
    titleJa: "「〜が あります／います」で場所や家族を説明しよう",
    titleRuby: "「〜が あります／います」で<ruby>場所<rt>ばしょ</rt></ruby>や<ruby>家族<rt>かぞく</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>しよう",
    titleEn: "Existence Using 'Arimasu' (Things) & 'Imasu' (People/Animals)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "物・場所 ＝ あります ／ 人・動物 ＝ います\n例1：駅の近くに美味しいラーメン屋があります。\n例2：私には兄が一人います。猫もいます。", ruby: "<ruby>物<rt>もの</rt></ruby>・<ruby>場所<rt>ばしょ</rt></ruby> ＝ あります ／ <ruby>人<rt>ひと</rt></ruby>・<ruby>動物<rt>どうぶつ</rt></ruby> ＝ います\n<ruby>例<rt>れい</rt></ruby>1：<ruby>駅<rt>えき</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くに<ruby>美味<rt>おい</rt></ruby>しいラーメン<ruby>屋<rt>や</rt></ruby>があります。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>私<rt>わたし</rt></ruby>には<ruby>兄<rt>あに</rt></ruby>が<ruby>一人<rt>ひとり</rt></ruby>います。<ruby>猫<rt>ねこ</rt></ruby>もいます。", en: "Things/Places = arimasu / People/Animals = imasu\nEx 1: There is a delicious ramen shop near the station.\nEx 2: I have one older brother. I also have a cat." }
    ],
    vocab: [{ word: "近く（ちかく）", meaning: "Near / nearby" }, { word: "家族（かぞく）", meaning: "Family" }, { word: "犬・猫（いぬ・ねこ）", meaning: "Dog / Cat" }],
    discussionJa: ["あなたの家の近くに何がありますか？ペットやご家族について教えてください。"],
    discussionEn: ["What is near your house? Tell me about your family or pets."],
    teacherGuideJa: "「あります」と「います」の使い分けを楽しく練習しましょう。",
    teacherGuideEn: "Practice distinguishing 'arimasu' for objects and 'imasu' for living beings."
  },
  {
    id: "g-06", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 06",
    titleJa: "い形容詞・な形容詞で食べ物や街の感想を言おう",
    titleRuby: "い<ruby>形容詞<rt>けいようし</rt></ruby>・な<ruby>形容詞<rt>けいようし</rt></ruby>で<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>や<ruby>街<rt>まち</rt></ruby>の<ruby>感想<rt>かんそう</rt></ruby>を<ruby>言<rt>い</rt></ruby>おう",
    titleEn: "Describing Food & Cities with I-Adjectives and Na-Adjectives",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "い形容詞：美味しい、高い、楽しい、寒い\nな形容詞：静か（な）、有名（な）、便利（な）、元気（な）\n例：京都は静かで有名な街です。抹茶はとても美味しいです。", ruby: "い<ruby>形容詞<rt>けいようし</rt></ruby>：<ruby>美味<rt>おい</rt></ruby>しい、<ruby>高<rt>たか</rt></ruby>い、<ruby>楽<rt>たの</rt></ruby>しい、<ruby>寒<rt>さむ</rt></ruby>い\nな<ruby>形容詞<rt>けいようし</rt></ruby>：<ruby>静<rt>しず</rt></ruby>か（な）、<ruby>有名<rt>ゆうめい</rt></ruby>（な）、<ruby>便利<rt>べんり</rt></ruby>（な）\n<ruby>例<rt>れい</rt></ruby>：<ruby>京都<rt>きょうと</rt></ruby>は<ruby>静<rt>しず</rt></ruby>かで<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>街<rt>まち</rt></ruby>です。<ruby>抹茶<rt>まっちゃ</rt></ruby>はとても<ruby>美味<rt>おい</rt></ruby>しいです。", en: "I-adj: oishii, takai, tanoshii / Na-adj: shizuka (na), yuumei (na), benri (na)\nEx: Kyoto is a quiet and famous city. Matcha is very delicious." }
    ],
    vocab: [{ word: "便利（べんり）", meaning: "Convenient" }, { word: "静か（しずか）", meaning: "Quiet" }, { word: "賑やか（にぎやか）", meaning: "Lively / bustling" }],
    discussionJa: ["あなたの住んでいる街はどんな街ですか？3つの形容詞で表現してみましょう！"],
    discussionEn: ["What kind of city do you live in? Describe it using 3 adjectives!"],
    teacherGuideJa: "東京・大阪・地方都市など日本の街のイメージと比べながら話すと楽しいです。",
    teacherGuideEn: "Compare their hometown with Japanese cities like Tokyo or Kyoto."
  },
  {
    id: "g-07", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 07",
    titleJa: "「〜が好きです／上手です」で得意なことを伝えよう",
    titleRuby: "「〜が<ruby>好<rt>す</rt></ruby>きです／<ruby>上手<rt>じょうず</rt></ruby>です」で<ruby>得意<rt>とくい</rt></ruby>なことを<ruby>伝<rt>つた</rt></ruby>えよう",
    titleEn: "Expressing Likes and Skills with 'Suki desu / Jouzu desu'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【名詞】＋ が ＋ 好きです／嫌いです／上手です／得意です。\n例1：私は日本のアニメと野球が好きです。\n例2：田中さんは料理がとても上手です。", ruby: "【<ruby>名詞<rt>めいし</rt></ruby>】＋ が ＋ <ruby>好<rt>す</rt></ruby>きです／<ruby>上手<rt>じょうず</rt></ruby>です／<ruby>得意<rt>とくい</rt></ruby>です。\n<ruby>例<rt>れい</rt></ruby>1：<ruby>私<rt>わたし</rt></ruby>は<ruby>日本<rt>にほん</rt></ruby>のアニメと<ruby>野球<rt>やきゅう</rt></ruby>が<ruby>好<rt>す</rt></ruby>きです。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>田中<rt>たなか</rt></ruby>さんは<ruby>料理<rt>りょうり</rt></ruby>がとても<ruby>上手<rt>じょうず</rt></ruby>です。", en: "[Noun] + ga + suki desu / jouzu desu / tokui desu.\nEx 1: I like Japanese anime and baseball.\nEx 2: Mr. Tanaka is very good at cooking." }
    ],
    vocab: [{ word: "上手（じょうず）", meaning: "Skillful / good at" }, { word: "得意（とくい）", meaning: "Strong point / confident in" }, { word: "苦手（にがて）", meaning: "Weak at / not fond of" }],
    discussionJa: ["好きなスポーツ・音楽・食べ物は何ですか？得意なことも教えてください！"],
    discussionEn: ["What sports, music, or foods do you like? What are you good at?"],
    teacherGuideJa: "※日本では自分のことには「上手」ではなく「得意」を使う謙遜の文化があることも豆知識として教えてあげましょう。",
    teacherGuideEn: "Share the cultural tip that Japanese people use 'tokui' instead of 'jouzu' when talking modestly about themselves."
  },
  {
    id: "g-08", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 08",
    titleJa: "「〜たいです」で夢や日本で行きたい場所を語ろう",
    titleRuby: "「〜たいです」で<ruby>夢<rt>ゆめ</rt></ruby>や<ruby>日本<rt>にほん</rt></ruby>で<ruby>行<rt>い</rt></ruby>きたい<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>語<rt>かた</rt></ruby>ろう",
    titleEn: "Expressing Desires Using '~tai desu' (Want to do ~)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞ます形】＋ たいです（＝ I want to do ~）\n例1：北海道で美味しい海鮮丼を食べたいです。\n例2：将来、日本の会社で働きたいです。", ruby: "【<ruby>動詞<rt>どうし</rt></ruby>ます<ruby>形<rt>けい</rt></ruby>】＋ たいです（＝ I want to do ~）\n<ruby>例<rt>れい</rt></ruby>1：<ruby>北海道<rt>ほっかいどう</rt></ruby>で<ruby>美味<rt>おい</rt></ruby>しい<ruby>海鮮丼<rt>かいせんどん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたいです。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>将来<rt>しょうらい</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>きたいです。", en: "[Verb Masu-stem] + tai desu (= I want to ~)\nEx 1: I want to eat delicious seafood bowls in Hokkaido.\nEx 2: In the future, I want to work at a Japanese company." }
    ],
    vocab: [{ word: "将来（しょうらい）", meaning: "In the future" }, { word: "働く（はたらく）", meaning: "To work" }, { word: "旅行する（りょこうする）", meaning: "To travel" }],
    discussionJa: ["日本で一番行きたい都道府県はどこですか？そこで何をしたいですか？"],
    discussionEn: ["Which prefecture in Japan do you want to visit most, and what do you want to do there?"],
    teacherGuideJa: "先生のおすすめの観光地や名物料理を教えてあげましょう！",
    teacherGuideEn: "Recommend your favorite sightseeing spots and local specialties in Japan!"
  },
  {
    id: "g-09", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 09",
    titleJa: "「〜てください」で丁寧にお願い・道案内をしよう",
    titleRuby: "「〜てください」で<ruby>丁寧<rt>ていねい</rt></ruby>にお<ruby>願<rt>ねが</rt></ruby>い・<ruby>道案内<rt>みちあんない</rt></ruby>をしよう",
    titleEn: "Making Polite Requests Using '~te kudasai' (Please do ~)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞て形】＋ ください（＝ Please do ~）\n例1：すみません、もう少しゆっくり話してください。\n例2：この駅で降りて、右へ曲がってください。", ruby: "【<ruby>動詞<rt>どうし</rt></ruby>て<ruby>形<rt>けい</rt></ruby>】＋ ください（＝ Please do ~）\n<ruby>例<rt>れい</rt></ruby>1：すみません、もう<ruby>少<rt>すこ</rt></ruby>しゆっくり<ruby>話<rt>はな</rt></ruby>してください。\n<ruby>例<rt>れい</rt></ruby>2：この<ruby>駅<rt>えき</rt></ruby>で<ruby>降<rt>お</rt></ruby>りて、<ruby>右<rt>みぎ</rt></ruby>へ<ruby>曲<rt>ま</rt></ruby>がってください。", en: "[Verb Te-form] + kudasai (= Please ~)\nEx 1: Excuse me, please speak a little more slowly.\nEx 2: Get off at this station and turn right." }
    ],
    vocab: [{ word: "ゆっくり", meaning: "Slowly" }, { word: "曲がる（まがる）", meaning: "To turn" }, { word: "教える（おしえる）", meaning: "To teach / tell" }],
    discussionJa: ["授業中に使える便利な「〜てください」フレーズ（書いてください・もう一度言ってください等）を練習しましょう。"],
    discussionEn: ["Practice useful classroom phrases like 'Please write it' or 'Please say it one more time'."],
    teacherGuideJa: "生徒さんが授業中に聞き取れなかったとき気軽に「ゆっくり話してください」と言えるよう練習しておくと安心です。",
    teacherGuideEn: "Help the student feel comfortable asking you to speak slowly during lessons."
  },
  {
    id: "g-10", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 10",
    titleJa: "「〜てもいいですか」で丁寧に許可を求めよう",
    titleRuby: "「〜てもいいですか」で<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>許可<rt>きょか</rt></ruby>を<ruby>求<rt>もと</rt></ruby>めよう",
    titleEn: "Asking for Permission Politely Using '~te mo ii desu ka'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞て形】＋ もいいですか（＝ May I do ~?）\n例1：ここで写真を撮ってもいいですか？\n例2：辞書を使ってもいいですか？ ― はい、どうぞ。", ruby: "【<ruby>動詞<rt>どうし</rt></ruby>て<ruby>形<rt>けい</rt></ruby>】＋ もいいですか（＝ May I do ~?）\n<ruby>例<rt>れい</rt></ruby>1：ここで<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいですか？\n<ruby>例<rt>れい</rt></ruby>2：<ruby>辞書<rt>じしょ</rt></ruby>を<ruby>使<rt>つか</rt></ruby>ってもいいですか？ ― はい、どうぞ。", en: "[Verb Te-form] + mo ii desu ka (= May I ~?)\nEx 1: May I take a photo here?\nEx 2: May I use a dictionary? — Yes, please go ahead." }
    ],
    vocab: [{ word: "写真を撮る（しゃしんをとる）", meaning: "To take a photo" }, { word: "座る（すわる）", meaning: "To sit" }, { word: "どうぞ", meaning: "Please go ahead" }],
    discussionJa: ["日本の観光地やレストランで「〜てもいいですか？」と聞くロールプレイをしましょう！"],
    discussionEn: ["Roleplay asking for permission at a Japanese restaurant or sightseeing spot!"],
    teacherGuideJa: "店員さん役になって「はい、どうぞ」「すみません、ここはちょっと…」と反応してあげましょう。",
    teacherGuideEn: "Act as a shop staff member to practice both accepting and politely declining permission."
  },
  {
    id: "g-11", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 11",
    titleJa: "「〜ています」で今の行動や仕事・住んでいる場所を言おう",
    titleRuby: "「〜ています」で<ruby>今<rt>いま</rt></ruby>の<ruby>行動<rt>こうどう</rt></ruby>や<ruby>仕事<rt>しごと</rt></ruby>・<ruby>住<rt>す</rt></ruby>んでいる<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>言<rt>い</rt></ruby>おう",
    titleEn: "Ongoing Actions & States Using '~te imasu'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞て形】＋ います（進行中・現在の状態）\n例1：私は今、東京に住んでいます。\n例2：大学で建築を勉強しています。", ruby: "【<ruby>動詞<rt>どうし</rt></ruby>て<ruby>形<rt>けい</rt></ruby>】＋ います\n<ruby>例<rt>れい</rt></ruby>1：<ruby>私<rt>わたし</rt></ruby>は<ruby>今<rt>いま</rt></ruby>、<ruby>東京<rt>とうきょう</rt></ruby>に<ruby>住<rt>す</rt></ruby>んでいます。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>大学<rt>だいがく</rt></ruby>で<ruby>建築<rt>けんちく</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しています。", en: "[Verb Te-form] + imasu (ongoing action / current state)\nEx 1: I live in Tokyo now.\nEx 2: I am studying architecture at university." }
    ],
    vocab: [{ word: "住む（すむ）→ 住んでいます", meaning: "To live → living" }, { word: "結婚する（けっこんする）", meaning: "To get married" }, { word: "知る（しる）→ 知っています", meaning: "To know" }],
    discussionJa: ["今どこに住んでいますか？最近ハマっていること（勉強していること・見ているドラマ）は何ですか？"],
    discussionEn: ["Where do you live now? What are you currently studying or watching?"],
    teacherGuideJa: "「住んでいます」「働いています」「結婚しています」など自己紹介をレベルアップさせる表現です。",
    teacherGuideEn: "Great pattern to upgrade self-introductions with 'sunde imasu' and 'hataraite imasu'."
  },
  {
    id: "g-12", category: "grammar", level: "初級", levelEn: "Beginner", date: "Unit 12",
    titleJa: "「〜から（理由）」を使って自分の意見の理由を伝えよう",
    titleRuby: "「〜から（<ruby>理由<rt>りゆう</rt></ruby>）」を<ruby>使<rt>つか</rt></ruby>って<ruby>自分<rt>じぶん</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>の<ruby>理由<rt>りゆう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えよう",
    titleEn: "Explaining Reasons Using '~kara' (Because ~)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【理由の文】＋ から、【結果・意見の文】。\n例1：日本のアニメが好きですから、日本語を勉強しています。\n例2：今日は雨が降っていますから、家で本を読みます。", ruby: "【<ruby>理由<rt>りゆう</rt></ruby>の<ruby>文<rt>ぶん</rt></ruby>】＋ から、【<ruby>結果<rt>けっか</rt></ruby>】。\n<ruby>例<rt>れい</rt></ruby>1：<ruby>日本<rt>にほん</rt></ruby>のアニメが<ruby>好<rt>す</rt></ruby>きですから、<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しています。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>今日<rt>きょう</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>っていますから、<ruby>家<rt>いえ</rt></ruby>で<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みます。", en: "[Reason] + kara, [Result].\nEx 1: Because I like Japanese anime, I am studying Japanese.\nEx 2: Because it is raining today, I will read a book at home." }
    ],
    vocab: [{ word: "どうして / なぜ", meaning: "Why" }, { word: "面白い（おもしろい）", meaning: "Interesting / fun" }, { word: "忙しい（いそがしい）", meaning: "Busy" }],
    discussionJa: ["どうして日本語を勉強していますか？「〜から」を使って教えてましょう！"],
    discussionEn: ["Why are you studying Japanese? Answer using '~kara'!"],
    teacherGuideJa: "理由を言えるようになると会話が一気に深まります。たくさん質問して引き出してあげてください。",
    teacherGuideEn: "Being able to give reasons deepens conversation. Ask 'Doushite?' to prompt answers."
  },
  {
    id: "g-13", category: "grammar", level: "中級", levelEn: "Intermediate", date: "Unit 13",
    titleJa: "「〜たことがあります」を使って経験や趣味を話そう",
    titleRuby: "「〜たことがあります」を<ruby>使<rt>つか</rt></ruby>って<ruby>経験<rt>けいけん</rt></ruby>や<ruby>趣味<rt>しゅみ</rt></ruby>を<ruby>話<rt>はな</rt></ruby>そう",
    titleEn: "Talking About Past Experiences Using '~ta koto ga arimasu'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞た形】＋ ことがあります（＝ I have done ~ before）\n例1：私は富士山に登ったことがあります。\n例2：納豆を食べたことがありますか？ ― はい、あります。／ いいえ、ありません。", ruby: "【<ruby>動詞<rt>どうし</rt></ruby>た<ruby>形<rt>けい</rt></ruby>】＋ ことがあります\n<ruby>例<rt>れい</rt></ruby>1：<ruby>私<rt>わたし</rt></ruby>は<ruby>富士山<rt>ふじさん</rt></ruby>に<ruby>登<rt>のぼ</rt></ruby>ったことがあります。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>納豆<rt>なっとう</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたことがありますか？", en: "[Verb Ta-form] + koto ga arimasu (= I have experienced ~)\nEx 1: I have climbed Mt. Fuji before.\nEx 2: Have you ever eaten natto?" }
    ],
    vocab: [{ word: "登る（のぼる）→ 登った", meaning: "To climb → climbed" }, { word: "納豆（なっとう）", meaning: "Fermented soybeans" }, { word: "まだありません", meaning: "Not yet" }],
    discussionJa: ["生徒さんから先生へ「先生は〜したことがありますか？」と3つ質問してみましょう！"],
    discussionEn: ["Ask the teacher 3 questions using '~ta koto ga arimasu ka?'!"],
    teacherGuideJa: "先生の海外旅行や仕事での珍しい経験を話してあげると、生徒さんのリスニング練習にもなります。",
    teacherGuideEn: "Share interesting travel or career experiences to give the student great listening practice."
  },
  {
    id: "g-14", category: "grammar", level: "中級", levelEn: "Intermediate", date: "Unit 14",
    titleJa: "「〜たり、〜たりします」で休日の過ごし方を話そう",
    titleRuby: "「〜たり、〜たりします」で<ruby>休日<rt>きゅうじつ</rt></ruby>の<ruby>過<rt>す</rt></ruby>ごし<ruby>方<rt>かた</rt></ruby>を<ruby>話<rt>はな</rt></ruby>そう",
    titleEn: "Listing Actions Using '~tari, ~tari shimasu'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞た形】＋ り、【動詞た形】＋ りします（＝ do things like ~ and ~）\n例：休日は映画を見たり、公園を散歩したりします。", ruby: "【<ruby>動詞<rt>どうし</rt></ruby>た<ruby>形<rt>けい</rt></ruby>】＋ り、【<ruby>動詞<rt>どうし</rt></ruby>た<ruby>形<rt>けい</rt></ruby>】＋ りします\n<ruby>例<rt>れい</rt></ruby>：<ruby>休日<rt>きゅうじつ</rt></ruby>は<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>たり、<ruby>公園<rt>こうえん</rt></ruby>を<ruby>散歩<rt>さんぽ</rt></ruby>したりします。", en: "[Verb Ta-form] + ri, [Verb Ta-form] + ri shimasu\nEx: On holidays, I do things like watching movies and walking in the park." }
    ],
    vocab: [{ word: "休日（きゅうじつ）", meaning: "Holiday / day off" }, { word: "散歩する（さんぽする）", meaning: "To take a walk" }, { word: "買い物する（かいものする）", meaning: "To go shopping" }],
    discussionJa: ["先週末は何をしましたか？「〜たり、〜たりしました」を使って2つ以上挙げてみましょう！"],
    discussionEn: ["What did you do last weekend? Name at least two activities using '~tari, ~tari shimashita'!"],
    teacherGuideJa: "「〜たり」の後ろに「します」を忘れやすいので優しくサポートしてあげましょう。",
    teacherGuideEn: "Gently remind the student not to forget 'shimasu' at the end of '~tari, ~tari'."
  },
  {
    id: "g-15", category: "grammar", level: "中級", levelEn: "Intermediate", date: "Unit 15",
    titleJa: "「〜たほうがいいです」で健康や旅行のアドバイスをしよう",
    titleRuby: "「〜たほうがいいです」で<ruby>健康<rt>けんこう</rt></ruby>や<ruby>旅行<rt>りょこう</rt></ruby>のアドバイスをしよう",
    titleEn: "Giving Advice Using '~ta hou ga ii desu' (You should ~)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞た形】＋ ほうがいいです（＝ It is better to ~ / You should ~）\n例1：風邪のときは、温かいお茶を飲んで早く寝たほうがいいです。\n例2：京都へ行くなら、朝早くお寺へ行ったほうがいいですよ。", ruby: "【<ruby>動詞<rt>どうし</rt></ruby>た<ruby>形<rt>けい</rt></ruby>】＋ ほうがいいです\n<ruby>例<rt>れい</rt></ruby>1：<ruby>風邪<rt>かぜ</rt></ruby>のときは、<ruby>温<rt>あたた</rt></ruby>かいお<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>んで<ruby>早<rt>はや</rt></ruby>く<ruby>寝<rt>ね</rt></ruby>たほうがいいです。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>京都<rt>きょうと</rt></ruby>へ<ruby>行<rt>い</rt></ruby>くなら、<ruby>朝早<rt>あさはや</rt></ruby>くお<ruby>寺<rt>てら</rt></ruby>へ<ruby>行<rt>い</rt></ruby>ったほうがいいですよ。", en: "[Verb Ta-form] + hou ga ii desu (= You should ~)\nEx 1: When you have a cold, you should drink warm tea and go to bed early.\nEx 2: If you go to Kyoto, you should visit temples early in the morning." }
    ],
    vocab: [{ word: "温かい（あたたかい）", meaning: "Warm" }, { word: "予約する（よやくする）", meaning: "To reserve / book" }, { word: "無理をする（むりをする）", meaning: "To overwork oneself" }],
    discussionJa: ["あなたの国へ旅行に行く友達に「〜たほうがいいですよ」とおすすめを教えてください！"],
    discussionEn: ["Give advice using '~ta hou ga ii desu yo' to a friend visiting your country!"],
    teacherGuideJa: "先生からも「日本に来るときは歩きやすい靴を履いたほうがいいですよ」など実践的な知恵を伝えてあげてください。",
    teacherGuideEn: "Share practical advice like wearing comfortable walking shoes when visiting Japan."
  },
  {
    id: "g-16", category: "grammar", level: "中級", levelEn: "Intermediate", date: "Unit 16",
    titleJa: "「〜と思います」で自分の意見や考えを述べよう",
    titleRuby: "「〜と<ruby>思<rt>おも</rt></ruby>います」で<ruby>自分<rt>じぶん</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>や<ruby>考<rt>かんが</rt></ruby>えを<ruby>述<rt>の</rt></ruby>べよう",
    titleEn: "Expressing Opinions Using '~to omoimasu' (I think that ~)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【普通形（辞書形・た形・〜だ）】＋ と思います。\n例1：日本の電車はとても便利だと思います。\n例2：漢字の勉強は難しいですが、面白いと思います。", ruby: "【<ruby>普通形<rt>ふつうけい</rt></ruby>】＋ と<ruby>思<rt>おも</rt></ruby>います。\n<ruby>例<rt>れい</rt></ruby>1：<ruby>日本<rt>にほん</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>はとても<ruby>便利<rt>べんり</rt></ruby>だと<ruby>思<rt>おも</rt></ruby>います。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>漢字<rt>かんじ</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>は<ruby>難<rt>むずか</rt></ruby>しいですが、<ruby>面白<rt>おもしろ</rt></ruby>いと<ruby>思<rt>おも</rt></ruby>います。", en: "[Plain Form] + to omoimasu (= I think that ~)\nEx 1: I think Japanese trains are very convenient.\nEx 2: Studying kanji is difficult, but I think it's interesting." }
    ],
    vocab: [{ word: "意見（いけん）", meaning: "Opinion" }, { word: "大切（たいせつ）", meaning: "Important / precious" }, { word: "素晴らしい（すばらしい）", meaning: "Wonderful" }],
    discussionJa: ["日本の文化や生活について「〜と思います」を使ってあなたの感想を聞かせてください！"],
    discussionEn: ["Share your thoughts on Japanese culture or life using '~to omoimasu'!"],
    teacherGuideJa: "「〜だと思います」（な形容詞・名詞）と「〜と思います」（い形容詞・動詞）の接続を自然に直してあげましょう。",
    teacherGuideEn: "Gently help with connecting 'da' before 'to omoimasu' for nouns and na-adjectives."
  },
  {
    id: "g-17", category: "grammar", level: "中級", levelEn: "Intermediate", date: "Unit 17",
    titleJa: "「〜ことができます（可能形）」でできることを話そう",
    titleRuby: "「〜ことができます（<ruby>可能形<rt>かのうけい</rt></ruby>）」でできることを<ruby>話<rt>はな</rt></ruby>そう",
    titleEn: "Talking About Abilities Using '~koto ga dekimasu' / Potential Form",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞辞書形】＋ ことができます（＝ can do ~）\n例1：私はひらがなとカタカナを読むことができます。\n例2：お箸を使って上手に食べることができます。", ruby: "【<ruby>動詞辞書形<rt>どうしじしょけい</rt></ruby>】＋ ことができます\n<ruby>例<rt>れい</rt></ruby>1：<ruby>私<rt>わたし</rt></ruby>はひらがなとカタカナを<ruby>読<rt>よ</rt></ruby>むことができます。\n<ruby>例<rt>れい</rt></ruby>2：お<ruby>箸<rt>はし</rt></ruby>を<ruby>使<rt>つか</rt></ruby>って<ruby>上手<rt>じょうず</rt></ruby>に<ruby>食<rt>た</rt></ruby>べることができます。", en: "[Verb Dictionary Form] + koto ga dekimasu (= can ~)\nEx 1: I can read hiragana and katakana.\nEx 2: I can eat skillfully using chopsticks." }
    ],
    vocab: [{ word: "お箸（おはし）", meaning: "Chopsticks" }, { word: "運転する（うんてんする）", meaning: "To drive" }, { word: "料理する（りょうりする）", meaning: "To cook" }],
    discussionJa: ["あなたが「できること（特技・言語・スポーツ・料理）」を3つ教えてください！"],
    discussionEn: ["Tell me 3 things you can do (skills, languages, sports, cooking)!"],
    teacherGuideJa: "中級者には「読むことができます → 読めます」という可能形の変換もあわせて練習すると効果的です。",
    teacherGuideEn: "For intermediate learners, also practice converting to the shorter potential form (e.g., yomemasu)."
  },
  {
    id: "g-18", category: "grammar", level: "中級", levelEn: "Intermediate", date: "Unit 18",
    titleJa: "「〜かもしれません」で予定や天気の推量を伝えよう",
    titleRuby: "「〜かもしれません」で<ruby>予定<rt>よてい</rt></ruby>や<ruby>天気<rt>てんき</rt></ruby>の<ruby>推量<rt>すいりょう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えよう",
    titleEn: "Expressing Possibility Using '~kamo shiremasen' (Might / Maybe)",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【普通形】＋ かもしれません（＝ might ~ / maybe ~）\n例1：午後は雨が降るかもしれませんから、傘を持って行きます。\n例2：来月、出張で大阪へ行くかもしれません。", ruby: "【<ruby>普通形<rt>ふつうけい</rt></ruby>】＋ かもしれません\n<ruby>例<rt>れい</rt></ruby>1：<ruby>午後<rt>ごご</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るかもしれませんから、<ruby>傘<rt>かさ</rt></ruby>を<ruby>持<rt>も</rt></ruby>って<ruby>行<rt>い</rt></ruby>きます。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>来月<rt>らいげつ</rt></ruby>、<ruby>出張<rt>しゅっちょう</rt></ruby>で<ruby>大阪<rt>おおさか</rt></ruby>へ<ruby>行<rt>い</rt></ruby>くかもしれません。", en: "[Plain Form] + kamo shiremasen (= might ~ / perhaps)\nEx 1: It might rain in the afternoon, so I'll bring an umbrella.\nEx 2: I might go to Osaka on a business trip next month." }
    ],
    vocab: [{ word: "傘（かさ）", meaning: "Umbrella" }, { word: "出張（しゅっちょう）", meaning: "Business trip" }, { word: "遅れる（おくれる）", meaning: "To be late" }],
    discussionJa: ["今年の夏休みや来年の予定で「〜するかもしれません」ということを話しましょう！"],
    discussionEn: ["Talk about plans you 'might' do this summer or next year!"],
    teacherGuideJa: "断定を避ける日本人らしい柔らかい表現として、日常会話で非常によく使われます。",
    teacherGuideEn: "Highlight how Japanese speakers frequently use '~kamo shiremasen' to soften statements."
  },
  {
    id: "g-19", category: "grammar", level: "上級", levelEn: "Advanced", date: "Unit 19",
    titleJa: "「〜ようにしています」で健康管理や習慣化の工夫を語ろう",
    titleRuby: "「〜ようにしています」で<ruby>健康管理<rt>けんこうかんり</rt></ruby>や<ruby>習慣化<rt>しゅうかんか</rt></ruby>の<ruby>工夫<rt>くふう</rt></ruby>を<ruby>語<rt>かた</rt></ruby>ろう",
    titleEn: "Expressing Continuous Effort Using '~you ni shite imasu'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "【動詞辞書形・ない形】＋ ようにしています（＝ I make a point of doing ~）\n例1：健康のために、毎日8,000歩以上歩くようにしています。\n例2：寝る前にはスマートフォンを見ないようにしています。", ruby: "【<ruby>動詞<rt>どうし</rt></ruby>】＋ ようにしています\n<ruby>例<rt>れい</rt></ruby>1：<ruby>健康<rt>けんこう</rt></ruby>のために、<ruby>毎日<rt>まいにち</rt></ruby>8,000<ruby>歩以上<rt>ぽいじょう</rt></ruby><ruby>歩<rt>ある</rt></ruby>くようにしています。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>寝<rt>ね</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>にはスマートフォンを<ruby>見<rt>み</rt></ruby>ないようにしています。", en: "[Verb Dictionary/Nai Form] + you ni shite imasu (= I make an effort to ~)\nEx 1: For my health, I try to walk over 8,000 steps every day.\nEx 2: I try not to look at my smartphone before going to bed." }
    ],
    vocab: [{ word: "健康管理（けんこうかんり）", meaning: "Health management" }, { word: "心がける（こころがける）", meaning: "To keep in mind / endeavor" }, { word: "習慣（しゅうかん）", meaning: "Habit / custom" }],
    discussionJa: ["健康や日本語学習のために、あなたが毎日「〜ようにしていること」は何ですか？"],
    discussionEn: ["What do you make an effort to do every day for your health or Japanese studies?"],
    teacherGuideJa: "シニア講師ご自身の健康法や長生きの秘訣とあわせて語ると、生徒さんにとって非常に価値ある会話になります。",
    teacherGuideEn: "Share your own health habits and wellness tips—students love learning life wisdom from seniors."
  },
  {
    id: "g-20", category: "grammar", level: "上級", levelEn: "Advanced", date: "Unit 20",
    titleJa: "「〜おかげで／〜せいで」で感謝や原因を豊かに表現しよう",
    titleRuby: "「〜おかげで／〜せいで」で<ruby>感謝<rt>かんしゃ</rt></ruby>や<ruby>原因<rt>げんいん</rt></ruby>を<ruby>豊<rt>ゆた</rt></ruby>かに<ruby>表現<rt>ひょうげん</rt></ruby>しよう",
    titleEn: "Expressing Gratitude vs. Blame with '~okage de / ~sei de'",
    sections: [
      { headingJa: "1. 重要文法ポイント", headingEn: "1. Key Grammar", ja: "良い結果（感謝）＝ 〜おかげで ／ 悪い結果 ＝ 〜せいで\n例1：先生のおかげで、日本語の面接に合格できました！\n例2：台風が来たせいで、新幹線が止まってしまいました。", ruby: "<ruby>良<rt>よ</rt></ruby>い<ruby>結果<rt>けっか</rt></ruby> ＝ 〜おかげで ／ <ruby>悪<rt>わる</rt></ruby>い<ruby>結果<rt>けっか</rt></ruby> ＝ 〜せいで\n<ruby>例<rt>れい</rt></ruby>1：<ruby>先生<rt>せんせい</rt></ruby>のおかげで、<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>面接<rt>めんせつ</rt></ruby>に<ruby>合格<rt>ごうかく</rt></ruby>できました！\n<ruby>例<rt>れい</rt></ruby>2：<ruby>台風<rt>たいふう</rt></ruby>が<ruby>来<rt>き</rt></ruby>たせいで、<ruby>新幹線<rt>しんかんせん</rt></ruby>が<ruby>止<rt>と</rt></ruby>まってしまいました。", en: "Positive result (gratitude) = ~okage de / Negative result = ~sei de\nEx 1: Thanks to my teacher, I passed the Japanese job interview!\nEx 2: Because of the typhoon, the Shinkansen stopped." }
    ],
    vocab: [{ word: "合格する（ごうかくする）", meaning: "To pass (an exam/interview)" }, { word: "おかげさまで", meaning: "Thanks to you / fortunately" }, { word: "台風（たいふう）", meaning: "Typhoon" }],
    discussionJa: ["「〜のおかげで今の自分がある」と感謝している人や出来事について話しましょう！"],
    discussionEn: ["Talk about a person or event you are grateful for using '~no okage de'!"],
    teacherGuideJa: "「おかげさまで元気です」という日本人の美しい挨拶の由来もぜひ解説してあげてください。",
    teacherGuideEn: "Explain the origin of the classic Japanese greeting 'Okagesama de genki desu'."
  },

  // =========================================================================
  // 2. 日本の昔話・物語（全10記事：イラスト・難易度付き）
  // =========================================================================
  {
    id: "s-01", category: "story", level: "初級", levelEn: "Beginner", date: "昔話 01",
    illustrationSvg: ILLUST_SVGS.snow,
    titleJa: "かさこじぞう（見返りを求めない思いやり）",
    titleRuby: "かさこじぞう（<ruby>見返<rt>みかえ</rt></ruby>りを<ruby>求<rt>もと</rt></ruby>めない<ruby>思<rt>おも</rt></ruby>いやり）",
    titleEn: "Kasako Jizo (Selfless Kindness on New Year's Eve)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "むかし、貧しいけれど心の優しいおじいさんとおばあさんがいました。大晦日の雪の日、売れ残った笠を寒そうなお地蔵様にかぶせてあげたところ、その夜遅くにお地蔵様たちが感謝の印としてお米やお餅を届けてくれました。", ruby: "むかし、<ruby>貧<rt>まず</rt></ruby>しいけれど<ruby>心<rt>こころ</rt></ruby>の<ruby>優<rt>やさ</rt></ruby>しいおじいさんとおばあさんがいました。<ruby>大晦日<rt>おおみそか</rt></ruby>の<ruby>雪<rt>ゆき</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>、<ruby>売<rt>う</rt></ruby>れ<ruby>残<rt>のこ</rt></ruby>った<ruby>笠<rt>かさ</rt></ruby>を<ruby>寒<rt>さむ</rt></ruby>そうなお<ruby>地蔵様<rt>じぞうさま</rt></ruby>にかぶせてあげたところ、その<ruby>夜遅<rt>よるおそ</rt></ruby>くにお<ruby>地蔵様<rt>じぞうさま</rt></ruby>たちが<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>印<rt>しるし</rt></ruby>としてお<ruby>米<rt>こめ</rt></ruby>やお<ruby>餅<rt>もち</rt></ruby>を<ruby>届<rt>とど</rt></ruby>けてくれました。", en: "Long ago, a poor yet kind elderly couple lived together. On a snowy New Year's Eve, the old man placed his unsold woven hats onto cold Jizo statues. Late that night, the statues brought rice and mochi cakes in gratitude." }
    ],
    vocab: [{ word: "大晦日（おおみそか）", meaning: "New Year's Eve" }, { word: "お地蔵様（おじぞうさま）", meaning: "Roadside Jizo guardian statue" }],
    discussionJa: ["おばあさんが怒らず笑顔で迎えた場面についてどう感じましたか？", "あなたの国にも「思いやり」をテーマにした昔話はありますか？"],
    discussionEn: ["How did you feel about the old woman welcoming him with a smile?", "Are there folktales about kindness in your country?"],
    teacherGuideJa: "道端にあるお地蔵様の意味や、日本の大晦日の過ごし方を教えてあげましょう。",
    teacherGuideEn: "Explain what Jizo statues represent in Japan and share New Year's Eve customs."
  },
  {
    id: "s-02", category: "story", level: "初級", levelEn: "Beginner", date: "昔話 02",
    illustrationSvg: ILLUST_SVGS.peach,
    titleJa: "桃太郎（仲間と協力して困難に立ち向かう物語）",
    titleRuby: "<ruby>桃太郎<rt>ももたろう</rt></ruby>（<ruby>仲間<rt>なかま</rt></ruby>と<ruby>協力<rt>きょうりょく</rt></ruby>して<ruby>困難<rt>こんなん</rt></ruby>に<ruby>立<rt>た</rt></ruby>ち<ruby>向<rt>む</rt></ruby>かう<ruby>物語<rt>ものがたり</rt></ruby>）",
    titleEn: "Momotaro (Teamwork and Courage)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "川から流れてきた大きな桃から生まれた桃太郎は、おじいさんとおばあさんに大切に育てられました。成長した桃太郎は、きびだんごを分け与えてイヌ・サル・キジを仲間にし、力を合わせて村人を困らせる鬼を退治しました。", ruby: "<ruby>川<rt>かわ</rt></ruby>から<ruby>流<rt>なが</rt></ruby>れてきた<ruby>大<rt>おお</rt></ruby>きな<ruby>桃<rt>もも</rt></ruby>から<ruby>生<rt>う</rt></ruby>まれた<ruby>桃太郎<rt>ももたろう</rt></ruby>は、おじいさんとおばあさんに<ruby>大切<rt>たいせつ</rt></ruby>に<ruby>育<rt>そだ</rt></ruby>てられました。<ruby>成長<rt>せいちょう</rt></ruby>した<ruby>桃太郎<rt>ももたろう</rt></ruby>は、きびだんごを<ruby>分<rt>わ</rt></ruby>け<ruby>与<rt>あた</rt></ruby>えてイヌ・サル・キジを<ruby>仲間<rt>なかま</rt></ruby>にし、<ruby>力<rt>ちから</rt></ruby>を<ruby>合<rt>あ</rt></ruby>わせて<ruby>村人<rt>むらびと</rt></ruby>を<ruby>困<rt>こま</rt></ruby>らせる<ruby>鬼<rt>おに</rt></ruby>を<ruby>退治<rt>たいじ</rt></ruby>しました。", en: "Born from a giant peach floating down a river, Momotaro was raised lovingly by an elderly couple. When he grew up, he shared millet dumplings with a dog, monkey, and pheasant, and together they defeated the ogres troubling the villagers." }
    ],
    vocab: [{ word: "力を合わせる（ちからをあわせる）", meaning: "To join forces / cooperate" }, { word: "退治する（たいじする）", meaning: "To defeat / drive away" }],
    discussionJa: ["なぜイヌ・サル・キジという違う性格の動物が仲間になったと思いますか？", "日本の岡山県が「桃太郎のふるさと」として有名なことを知っていますか？"],
    discussionEn: ["Why do you think three very different animals became teammates?", "Did you know Okayama Prefecture is famous as the home of Momotaro?"],
    teacherGuideJa: "それぞれ違う強みを持つ仲間と協力する大切さについて話し合いましょう。",
    teacherGuideEn: "Discuss the value of teamwork among companions with different strengths."
  },
  {
    id: "s-03", category: "story", level: "初級", levelEn: "Beginner", date: "昔話 03",
    illustrationSvg: ILLUST_SVGS.riceball,
    titleJa: "おむすびころりん（素直な心と欲張りすぎない教訓）",
    titleRuby: "おむすびころりん（<ruby>素直<rt>すなお</rt></ruby>な<ruby>心<rt>こころ</rt></ruby>と<ruby>欲張<rt>よくば</rt></ruby>りすぎない<ruby>教訓<rt>きょうくん</rt></ruby>）",
    titleEn: "The Rolling Rice Ball (Honesty vs. Greed)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "優しいおじいさんが山でおむすびを落として穴に転がり込むと、中からネズミたちの楽しい歌声が聞こえてきました。おじいさんが一緒に歌って踊ると、ネズミたちはお礼に小判をくれました。しかし、それを真似した欲張りな隣人は失敗してしまいます。", ruby: "<ruby>優<rt>やさ</rt></ruby>しいおじいさんが<ruby>山<rt>やま</rt></ruby>でおむすびを<ruby>落<rt>お</rt></ruby>として<ruby>穴<rt>あな</rt></ruby>に<ruby>転<rt>ころ</rt></ruby>がり<ruby>込<rt>こ</rt></ruby>むと、<ruby>中<rt>なか</rt></ruby>からネズミたちの<ruby>楽<rt>たの</rt></ruby>しい<ruby>歌声<rt>うたごえ</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえてきました。おじいさんが<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>歌<rt>うた</rt></ruby>って<ruby>踊<rt>おど</rt></ruby>ると、ネズミたちはお<ruby>礼<rt>れい</rt></ruby>に<ruby>小判<rt>こばん</rt></ruby>をくれました。しかし、それを<ruby>真似<rt>まね</rt></ruby>した<ruby>欲張<rt>よくば</rt></ruby>りな<ruby>隣人<rt>りんじん</rt></ruby>は<ruby>失敗<rt>しっぱい</rt></ruby>してしまいます。", en: "When a kind old man dropped his rice ball down a hole in the mountain, he heard cheerful mice singing inside. He sang and danced with them and received gold coins, while a greedy neighbor who tried to copy him failed." }
    ],
    vocab: [{ word: "転がる（ころがる）", meaning: "To roll" }, { word: "欲張り（よくばり）", meaning: "Greedy" }],
    discussionJa: ["日本のおにぎり（おむすび）で好きな具材は何ですか？", "「正直者は報われる」という教訓についてどう思いますか？"],
    discussionEn: ["What is your favorite Japanese onigiri filling?", "What do you think of the moral 'honesty is rewarded'?"],
    teacherGuideJa: "「おむすび」と「おにぎり」の呼び方の違いや、好きな具材について楽しく会話しましょう。",
    teacherGuideEn: "Chat about favorite rice ball fillings like salmon, pickled plum, or tuna mayo."
  },
  {
    id: "s-04", category: "story", level: "中級", levelEn: "Intermediate", date: "昔話 04",
    illustrationSvg: ILLUST_SVGS.straw,
    titleJa: "わらしべ長者（小さなご縁と助け合い）",
    titleRuby: "わらしべ<ruby>長者<rt>ちょうじゃ</rt></ruby>（<ruby>小<rt>ちい</rt></ruby>さなご<ruby>縁<rt>えん</rt></ruby>と<ruby>助<rt>たす</rt></ruby>け<ruby>合<rt>あ</rt></ruby>い）",
    titleEn: "The Straw Millionaire (Small Connections & Mutual Help)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "一本の「わら」を拾った心優しい若者が、泣いている子供にわらをあげてみかんをもらい、喉が渇いた旅人にみかんを譲って反物をもらい、困っている人を助けながら交換を続けた結果、最後には大きな屋敷の持ち主になりました。", ruby: "<ruby>一本<rt>いっぽん</rt></ruby>の「わら」を<ruby>拾<rt>ひろ</rt></ruby>った<ruby>心優<rt>こころやさ</rt></ruby>しい<ruby>若者<rt>わかもの</rt></ruby>が、<ruby>泣<rt>な</rt></ruby>いている<ruby>子供<rt>こども</rt></ruby>にわらをあげてみかんをもらい、<ruby>喉<rt>のど</rt></ruby>が<ruby>渇<rt>かわ</rt></ruby>いた<ruby>旅人<rt>たびびと</rt></ruby>にみかんを<ruby>譲<rt>ゆず</rt></ruby>って<ruby>反物<rt>たんもの</rt></ruby>をもらい、<ruby>困<rt>こま</rt></ruby>っている<ruby>人<rt>ひと</rt></ruby>を<ruby>助<rt>たす</rt></ruby>けながら<ruby>交換<rt>こうかん</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けた<ruby>結果<rt>けっか</rt></ruby>、<ruby>最後<rt>さいご</rt></ruby>には<ruby>大<rt>おお</rt></ruby>きな<ruby>屋敷<rt>やしき</rt></ruby>の<ruby>持<rt>も</rt></ruby>ち<ruby>主<rt>ぬし</rt></ruby>になりました。", en: "Starting with a single piece of straw, a kind young man helped a crying child, a thirsty traveler, and others through generous exchanges, eventually becoming the owner of a grand estate." }
    ],
    vocab: [{ word: "ご縁（ごえん）", meaning: "Fate / meaningful connection" }, { word: "譲る（ゆずる）", meaning: "To hand over / offer" }],
    discussionJa: ["若者が成功した一番の理由は何だと思いますか？", "「情けは人の為ならず」という日本のことわざについて話し合いましょう。"],
    discussionEn: ["What was the biggest reason for the young man's success?", "Discuss the Japanese proverb 'Kindness to others comes back to you'."],
    teacherGuideJa: "ビジネスや人生における「人とのご縁の大切さ」について先生の経験も交えてお話しください。",
    teacherGuideEn: "Share your life perspective on the value of human connections and generosity."
  },
  {
    id: "s-05", category: "story", level: "中級", levelEn: "Intermediate", date: "昔話 05",
    illustrationSvg: ILLUST_SVGS.crane,
    titleJa: "鶴の恩返し（約束と信頼の意味）",
    titleRuby: "<ruby>鶴<rt>つる</rt></ruby>の<ruby>恩返<rt>おんがえ</rt></ruby>し（<ruby>約束<rt>やくそく</rt></ruby>と<ruby>信頼<rt>しんらい</rt></ruby>の<ruby>意味<rt>いみ</rt></ruby>）",
    titleEn: "The Crane's Return of a Favor (Promises & Trust)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "罠にかかった鶴を助けたおじいさんの家に、美しい娘が訪ねてきて「決して機織りの部屋を覗かないでください」と約束して美しい布を織りました。しかし、心配になったおじいさんが部屋を覗くと、そこには自分の羽を抜いて布を織る鶴の姿がありました。", ruby: "<ruby>罠<rt>わな</rt></ruby>にかかった<ruby>鶴<rt>つる</rt></ruby>を<ruby>助<rt>たす</rt></ruby>けたおじいさんの<ruby>家<rt>いえ</rt></ruby>に、<ruby>美<rt>うつく</rt></ruby>しい<ruby>娘<rt>むすめ</rt></ruby>が<ruby>訪<rt>たず</rt></ruby>ねてきて「<ruby>決<rt>けっ</rt></ruby>して<ruby>機織<rt>はたお</rt></ruby>りの<ruby>部屋<rt>へや</rt></ruby>を<ruby>覗<rt>のぞ</rt></ruby>かないでください」と<ruby>約束<rt>やくそく</rt></ruby>して<ruby>美<rt>うつく</rt></ruby>しい<ruby>布<rt>ぬの</rt></ruby>を<ruby>織<rt>お</rt></ruby>りました。しかし、<ruby>心配<rt>しんぱい</rt></ruby>になったおじいさんが<ruby>部屋<rt>へや</rt></ruby>を<ruby>覗<rt>のぞ</rt></ruby>くと、そこには<ruby>自分<rt>じぶん</rt></ruby>の<ruby>羽<rt>はね</rt></ruby>を<ruby>抜<rt>ぬ</rt></ruby>いて<ruby>布<rt>ぬの</rt></ruby>を<ruby>織<rt>お</rt></ruby>る<ruby>鶴<rt>つる</rt></ruby>の<ruby>姿<rt>すがた</rt></ruby>がありました。", en: "After an old man saved a trapped crane, a young woman visited and wove exquisite cloth on the condition he never peek inside. When he grew worried and peeked, he saw the crane plucking its own feathers to weave." }
    ],
    vocab: [{ word: "恩返し（おんがえし）", meaning: "Returning a favor / gratitude" }, { word: "覗く（のぞく）", meaning: "To peek / look inside" }],
    discussionJa: ["もしあなたがおじいさんの立場だったら、部屋を覗かずに我慢できましたか？", "日本の折り紙で「折り鶴」を折ったことはありますか？"],
    discussionEn: ["If you were the old man, could you have resisted peeking into the room?", "Have you ever folded a paper crane (Orizuru) in origami?"],
    teacherGuideJa: "「鶴は千年、亀は万年」という縁起物の話や、折り紙の文化についても話題を広げられます。",
    teacherGuideEn: "Discuss cranes as symbols of longevity in Japan and origami culture."
  },
  {
    id: "s-06", category: "story", level: "中級", levelEn: "Intermediate", date: "昔話 06",
    illustrationSvg: ILLUST_SVGS.ocean,
    titleJa: "浦島太郎（時間の流れと玉手箱の謎）",
    titleRuby: "<ruby>浦島太郎<rt>うらしまたろう</rt></ruby>（<ruby>時間<rt>じかん</rt></ruby>の<ruby>流<rt>なが</rt></ruby>れと<ruby>玉手箱<rt>たまてばこ</rt></ruby>の<ruby>謎<rt>なぞ</rt></ruby>）",
    titleEn: "Urashima Taro (The Passage of Time & The Mystery Box)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "いじめられていた亀を助けた漁師の浦島太郎は、お礼に海の底の竜宮城へ招かれ夢のような日々を過ごします。故郷へ帰る際、「絶対に開けてはいけない」と渡された玉手箱を開けると、白い煙が出て一瞬でおじいさんになってしまいました。", ruby: "いじめられていた<ruby>亀<rt>かめ</rt></ruby>を<ruby>助<rt>たす</rt></ruby>けた<ruby>漁師<rt>りょうし</rt></ruby>の<ruby>浦島太郎<rt>うらしまたろう</rt></ruby>は、お<ruby>礼<rt>れい</rt></ruby>に<ruby>海<rt>うみ</rt></ruby>の<ruby>底<rt>そこ</rt></ruby>の<ruby>竜宮城<rt>りゅうぐうじょう</rt></ruby>へ<ruby>招<rt>まね</rt></ruby>かれ<ruby>夢<rt>ゆめ</rt></ruby>のような<ruby>日々<rt>ひび</rt></ruby>を<ruby>過<rt>す</rt></ruby>ごします。<ruby>故郷<rt>こきょう</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>る<ruby>際<rt>さい</rt></ruby>、「<ruby>絶対<rt>ぜったい</rt></ruby>に<ruby>開<rt>あ</rt></ruby>けてはいけない」と<ruby>渡<rt>わた</rt></ruby>された<ruby>玉手箱<rt>たまてばこ</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けると、<ruby>白<rt>しろ</rt></ruby>い<ruby>煙<rt>けむり</rt></ruby>が<ruby>出<rt>で</rt></ruby>て<ruby>一瞬<rt>いっしゅん</rt></ruby>でおじいさんになってしまいました。", en: "A fisherman who saved a turtle was invited to the undersea Dragon Palace. Upon returning home, he opened the forbidden jewel box (Tamatebako) given to him, releasing white smoke that aged him instantly." }
    ],
    vocab: [{ word: "故郷（こきょう）", meaning: "Hometown" }, { word: "一瞬（いっしゅん）", meaning: "In an instant" }],
    discussionJa: ["なぜ乙姫様は「開けてはいけない箱」を浦島太郎に渡したと思いますか？"],
    discussionEn: ["Why do you think Princess Otohime gave him a box he was forbidden to open?"],
    teacherGuideJa: "海外の生徒さんからも「なぜ開けちゃダメな箱を渡したの？」とよく質問が出る、議論がとても盛り上がる物語です。",
    teacherGuideEn: "This story always sparks lively debate about why the princess gave him the box."
  },
  {
    id: "s-07", category: "story", level: "中級", levelEn: "Intermediate", date: "昔話 07",
    illustrationSvg: ILLUST_SVGS.wisdom,
    titleJa: "一休さんのとんち話（知恵とユーモアでピンチを乗り切る）",
    titleRuby: "<ruby>一休<rt>いっきゅう</rt></ruby>さんのとんち<ruby>話<rt>ばなし</rt></ruby>（<ruby>知恵<rt>ちえ</rt></ruby>とユーモアでピンチを<ruby>乗<rt>の</rt></ruby>り<ruby>切<rt>き</rt></ruby>る）",
    titleEn: "Ikkyu's Wit (Overcoming Challenges with Wisdom & Humor)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "室町時代の賢いお坊さん・一休さんは、意地悪な大人からの無理難題を「とんち（機転・ユーモア）」で解決しました。「この橋を渡るな（はしを渡るな）」と書かれた立て札を見て、「端（はし）ではなく真ん中を歩けばよい」と堂々と渡った話は有名です。", ruby: "<ruby>室町時代<rt>むろまちじだい</rt></ruby>の<ruby>賢<rt>かしこ</rt></ruby>いお<ruby>坊<rt>ぼう</rt></ruby>さん・<ruby>一休<rt>いっきゅう</rt></ruby>さんは、<ruby>意地悪<rt>いじわる</rt></ruby>な<ruby>大人<rt>おとな</rt></ruby>からの<ruby>無理難題<rt>むりなんだい</rt></ruby>を「とんち」で<ruby>解決<rt>かいけつ</rt></ruby>しました。「この<ruby>橋<rt>はし</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>るな」と<ruby>書<rt>か</rt></ruby>かれた<ruby>立<rt>た</rt></ruby>て<ruby>札<rt>ふだ</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、「<ruby>端<rt>はし</rt></ruby>ではなく<ruby>真<rt>ま</rt></ruby>ん<ruby>中<rt>なか</rt></ruby>を<ruby>歩<rt>ある</rt></ruby>けばよい」と<ruby>堂々<rt>どうどう</rt></ruby>と<ruby>渡<rt>わた</rt></ruby>った<ruby>話<rt>はなし</rt></ruby>は<ruby>有名<rt>ゆうめい</rt></ruby>です。", en: "Ikkyu, a clever monk in the Muromachi period, solved impossible riddles using wit. Seeing a sign saying 'Do not cross this bridge (hashi),' he walked right down the middle, saying 'I am not walking on the edge (hashi)!'" }
    ],
    vocab: [{ word: "機転・とんち（きてん）", meaning: "Quick wit / cleverness" }, { word: "無理難題（むりなんだい）", meaning: "Unreasonable demand" }],
    discussionJa: ["日本語の「橋（bridge）」と「端（edge）」のような同音異義語クイズを楽しんでみましょう！"],
    discussionEn: ["Enjoy Japanese homophone wordplay like 'hashi' (bridge vs. edge vs. chopsticks)!"],
    teacherGuideJa: "一休さんは中国や東南アジアでもアニメで大人気なので、とても親しまれやすい題材です。",
    teacherGuideEn: "Ikkyu-san is hugely popular in China and Southeast Asia via anime—a great conversation starter!"
  },
  {
    id: "s-08", category: "story", level: "中級", levelEn: "Intermediate", date: "昔話 08",
    illustrationSvg: ILLUST_SVGS.crane,
    titleJa: "因幡の白うさぎ（嘘をつかず正直に生きることの大切さ）",
    titleRuby: "<ruby>因幡<rt>いなば</rt></ruby>の<ruby>白<rt>しろ</rt></ruby>うさぎ（<ruby>嘘<rt>うそ</rt></ruby>をつかず<ruby>正直<rt>しょうじき</rt></ruby>に<ruby>生<rt>い</rt></ruby>きることの<ruby>大切<rt>たいせつ</rt></ruby>さ）",
    titleEn: "The White Hare of Inaba (Honesty & Compassion)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "海を渡るためにワニザメを騙して数えようとした白うさぎは、最後の1匹で嘘がばれて毛皮を剥がされてしまいます。そこへ通りかかった心優しい大国主命（おおくにぬしのみこと）が真水で体を洗い蒲の穂で治してあげたことで、うさぎは深く反省し幸せを運びました。", ruby: "<ruby>海<rt>うみ</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>るためにワニザメを<ruby>騙<rt>だま</rt></ruby>して<ruby>数<rt>かぞ</rt></ruby>えようとした<ruby>白<rt>しろ</rt></ruby>うさぎは、<ruby>最後<rt>さいご</rt></ruby>の1<ruby>匹<rt>ぴき</rt></ruby>で<ruby>嘘<rt>うそ</rt></ruby>がばれて<ruby>毛皮<rt>けがわ</rt></ruby>を<ruby>剥<rt>は</rt></ruby>がされてしまいます。そこへ<ruby>通<rt>とお</rt></ruby>りかかった<ruby>心優<rt>こころやさ</rt></ruby>しい<ruby>大国主命<rt>おおくにぬしのみこと</rt></ruby>が<ruby>真水<rt>まみず</rt></ruby>で<ruby>体<rt>からだ</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>い<ruby>治<rt>なお</rt></ruby>してあげたことで、うさぎは<ruby>深<rt>ふか</rt></ruby>く<ruby>反省<rt>はんせい</rt></ruby>し<ruby>幸<rt>しあわ</rt></ruby>せを<ruby>運<rt>はこ</rt></ruby>びました。", en: "A white hare tricked sharks into lining up so it could cross the sea, but was caught on the last one. A kind deity healed the hare with fresh water and cattail pollen, teaching the value of honesty and compassion." }
    ],
    vocab: [{ word: "騙す（だます）", meaning: "To trick / deceive" }, { word: "反省する（はんせいする）", meaning: "To reflect on one's mistake" }],
    discussionJa: ["島根県の出雲大社が「縁結びの神様」として有名なことを知っていますか？"],
    discussionEn: ["Did you know Izumo Taisha Shrine in Shimane is famous as the shrine of good relationships?"],
    teacherGuideJa: "日本神話（古事記）に由来する有名な物語です。出雲大社や日本の神社の文化も紹介できます。",
    teacherGuideEn: "A famous tale from Japanese mythology (Kojiki), great for introducing Izumo Taisha Shrine."
  },
  {
    id: "s-09", category: "story", level: "上級", levelEn: "Advanced", date: "昔話 09",
    illustrationSvg: ILLUST_SVGS.wisdom,
    titleJa: "ぶんぶく茶釜（恩を忘れず人を楽しませるタヌキ）",
    titleRuby: "ぶんぶく<ruby>茶釜<rt>ちゃがま</rt></ruby>（<ruby>恩<rt>おん</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れず<ruby>人<rt>ひと</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しませるタヌキ）",
    titleEn: "Bunbuku Chagama (The Grateful Teakettle Tanuki)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "罠から助けてくれた古道具屋の男に恩返しをするため、タヌキは茶釜に化けて綱渡りの芸を披露し、お店は大繁盛しました。お金が貯まった男はタヌキを自由にしてあげましたが、タヌキはその後も男のもとで幸せに暮らしました。", ruby: "<ruby>罠<rt>わな</rt></ruby>から<ruby>助<rt>たす</rt></ruby>けてくれた<ruby>古道具屋<rt>ふるどうぐや</rt></ruby>の<ruby>男<rt>おとこ</rt></ruby>に<ruby>恩返<rt>おんがえ</rt></ruby>しをするため、タヌキは<ruby>茶釜<rt>ちゃがま</rt></ruby>に<ruby>化<rt>ば</rt></ruby>けて<ruby>綱渡<rt>つなわた</rt></ruby>りの<ruby>芸<rt>げい</rt></ruby>を<ruby>披露<rt>ひろう</rt></ruby>し、お<ruby>店<rt>みせ</rt></ruby>は<ruby>大繁盛<rt>だいはんじょう</rt></ruby>しました。お金が<ruby>貯<rt>た</rt></ruby>まった<ruby>男<rt>おとこ</rt></ruby>はタヌキを<ruby>自由<rt>じゆう</rt></ruby>にしてあげましたが、タヌキはその後も<ruby>男<rt>おとこ</rt></ruby>のもとで<ruby>幸<rt>しあわ</rt></ruby>せに<ruby>暮<rt>く</rt></ruby>らしました。", en: "To repay a junk shop owner who saved him, a tanuki transformed into a teakettle and performed tightrope acts, making the shop prosper. Even after being set free, the tanuki chose to stay with his kind friend." }
    ],
    vocab: [{ word: "化ける（ばける）", meaning: "To transform / shape-shift" }, { word: "大繁盛（だいはんじょう）", meaning: "Thriving / booming business" }],
    discussionJa: ["日本の居酒屋やお店の前に置かれている「信楽焼のタヌキの置物」を見たことはありますか？"],
    discussionEn: ["Have you seen the ceramic Tanuki statues outside Japanese restaurants and shops?"],
    teacherGuideJa: "日本のタヌキやキツネの伝承、茶道の「茶釜」について解説してあげましょう。",
    teacherGuideEn: "Explain Japanese folklore about tanuki and foxes, as well as tea ceremony kettles."
  },
  {
    id: "s-10", category: "story", level: "上級", levelEn: "Advanced", date: "昔話 10",
    illustrationSvg: ILLUST_SVGS.straw,
    titleJa: "三年寝太郎（じっくり考え、いざという時に行動する知恵）",
    titleRuby: "<ruby>三年寝太郎<rt>さんねんねたろう</rt></ruby>（じっくり<ruby>考<rt>かんが</rt></ruby>え、いざという<ruby>時<rt>とき</rt></ruby>に<ruby>行動<rt>こうどう</rt></ruby>する<ruby>知恵<rt>ちえ</rt></ruby>）",
    titleEn: "Three-Year Netaro (Deep Thinking & Decisive Action)",
    sections: [
      { headingJa: "あらすじ・本文", headingEn: "Story Text", ja: "3年間ずっと寝てばかりで怠け者だと思われていた若者「寝太郎」は、実は水不足で苦しむ村を救う方法を寝ながら真剣に考えていました。3年後に起き上がった彼は、巨大な岩を動かして川の水を引き、村の田んぼを豊かに蘇らせました。", ruby: "3<ruby>年間<rt>ねんかん</rt></ruby>ずっと<ruby>寝<rt>ね</rt></ruby>てばかりで<ruby>怠<rt>なま</rt></ruby>け<ruby>者<rt>もの</rt></ruby>だと<ruby>思<rt>おも</rt></ruby>われていた<ruby>若者<rt>わかもの</rt></ruby>「<ruby>寝太郎<rt>ねたろう</rt></ruby>」は、<ruby>実<rt>じつ</rt></ruby>は<ruby>水不足<rt>みずぶそく</rt></ruby>で<ruby>苦<rt>くる</rt></ruby>しむ<ruby>村<rt>むら</rt></ruby>を<ruby>救<rt>すく</rt></ruby>う<ruby>方法<rt>ほうほう</rt></ruby>を<ruby>寝<rt>ね</rt></ruby>ながら<ruby>真剣<rt>しんけん</rt></ruby>に<ruby>考<rt>かんが</rt></ruby>えていました。3<ruby>年後<rt>ねんご</rt></ruby>に<ruby>起<rt>お</rt></ruby>き<ruby>上<rt>あ</rt></ruby>がった<ruby>彼<rt>かれ</rt></ruby>は、<ruby>巨大<rt>きょだい</rt></ruby>な<ruby>岩<rt>いわ</rt></ruby>を<ruby>動<rt>うご</rt></ruby>かして<ruby>川<rt>かわ</rt></ruby>の<ruby>水<rt>みず</rt></ruby>を<ruby>引<rt>ひ</rt></ruby>き、<ruby>村<rt>むら</rt></ruby>の<ruby>田<rt>た</rt></ruby>んぼを<ruby>豊<rt>ゆた</rt></ruby>かに<ruby>蘇<rt>よみがえ</rt></ruby>らせました。", en: "Thought to be lazy for sleeping three years straight, young Netaro was actually contemplating how to save his drought-stricken village. Rising after three years, he moved a massive boulder to irrigate the rice fields." }
    ],
    vocab: [{ word: "水不足（みずぶそく）", meaning: "Water shortage / drought" }, { word: "蘇らせる（よみがえらせる）", meaning: "To revive / bring back to life" }],
    discussionJa: ["一見何もしていないように見えて、実は深く考えている人の価値についてどう思いますか？"],
    discussionEn: ["What do you think about people who appear quiet on the outside while thinking deeply?"],
    teacherGuideJa: "山口県宇部市に伝わる実在の治水事業がモデルになった物語です。日本の農業や治水の知恵も話せます。",
    teacherGuideEn: "Based on a real irrigation hero in Yamaguchi Prefecture—great for discussing Japanese engineering history."
  },

  // =========================================================================
  // 3. ニュース記事（全10記事：イラスト・難易度付き）
  // =========================================================================
  {
    id: "n-01", category: "news", level: "中級", levelEn: "Intermediate", date: "2026/11/29 号",
    illustrationSvg: ILLUST_SVGS.cashless,
    titleJa: "日本のキャッシュレス決済が急拡大、現金派のシニア世代も変化",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>のキャッシュレス<ruby>決済<rt>けっさい</rt></ruby>が<ruby>急拡大<rt>きゅうかくだい</rt></ruby>、<ruby>現金派<rt>げんきんは</rt></ruby>のシニア<ruby>世代<rt>せだい</rt></ruby>も<ruby>変化<rt>へんか</rt></ruby>",
    titleEn: "Cashless Payments Surge in Japan, Even Among Seniors",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "日本のスーパーやコンビニでは、スマートフォンをかざして支払うキャッシュレス決済が当たり前になりました。60代・70代のシニア世代もポイント還元を楽しんで利用する人が増えています。一方で、災害時の停電に備えて少額の現金を持ち歩く知恵も大切にされています。", ruby: "<ruby>日本<rt>にほん</rt></ruby>のスーパーやコンビニでは、スマートフォンをかざして<ruby>支払<rt>しはら</rt></ruby>うキャッシュレス<ruby>決済<rt>けっさい</rt></ruby>が<ruby>当<rt>あ</rt></ruby>たり<ruby>前<rt>まえ</rt></ruby>になりました。60<ruby>代<rt>だい</rt></ruby>・70<ruby>代<rt>だい</rt></ruby>のシニア<ruby>世代<rt>せだい</rt></ruby>もポイント<ruby>還元<rt>かんげん</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しんで<ruby>利用<rt>りよう</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えています。<ruby>一方<rt>いっぽう</rt></ruby>で、<ruby>災害時<rt>さいがいじ</rt></ruby>の<ruby>停電<rt>ていでん</rt></ruby>に<ruby>備<rt>そな</rt></ruby>えて<ruby>少額<rt>しょうがく</rt></ruby>の<ruby>現金<rt>げんきん</rt></ruby>を<ruby>持<rt>も</rt></ruby>ち<ruby>歩<rt>ある</rt></ruby>く<ruby>知恵<rt>ちえ</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>にされています。", en: "Cashless payments via smartphones have become standard in Japanese supermarkets and convenience stores. More seniors in their 60s and 70s are enjoying reward points, while still keeping small cash for disaster power outages." }
    ],
    vocab: [{ word: "急拡大（きゅうかくだい）", meaning: "Rapid expansion" }, { word: "停電に備える（ていでんにそなえる）", meaning: "Prepare for power outages" }],
    discussionJa: ["あなたの国では現金とキャッシュレスのどちらが主流ですか？", "先生は普段どの支払い方法を使っていますか？"],
    discussionEn: ["Which is more common in your country: cash or cashless?", "Which payment method does the teacher usually use?"],
    teacherGuideJa: "先生の普段の支払い方法やSuicaなどのICカード体験を交えて楽しく会話しましょう。",
    teacherGuideEn: "Share your personal payment habits and IC card experiences in Japan."
  },
  {
    id: "n-02", category: "news", level: "中級", levelEn: "Intermediate", date: "2026/11/22 号",
    illustrationSvg: ILLUST_SVGS.train,
    titleJa: "日本の新幹線が開業60周年超、世界に誇る定時運行と「7分間の清掃」",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>新幹線<rt>しんかんせん</rt></ruby>が<ruby>開業<rt>かいぎょう</rt></ruby>60<ruby>周年超<rt>しゅうねんちょう</rt></ruby>、<ruby>世界<rt>せかい</rt></ruby>に<ruby>誇<rt>ほこ</rt></ruby>る<ruby>定時運行<rt>ていじうんこう</rt></ruby>と「7<ruby>分間<rt>ふんかん</rt></ruby>の<ruby>清掃<rt>せいそう</rt></ruby>」",
    titleEn: "Japan's Shinkansen Celebrates Over 60 Years & 7-Minute Cleaning",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "日本の新幹線は年間を通じた平均遅延時間が1分未満という正確さを誇ります。また、東京駅での折り返し時間に専門スタッフがわずか7分間で全車両を清掃する「7分間の奇跡」は海外の大学でも研究されています。", ruby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>新幹線<rt>しんかんせん</rt></ruby>は<ruby>年間<rt>ねんかん</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じた<ruby>平均遅延時間<rt>へいきんちえんじかん</rt></ruby>が1<ruby>分未満<rt>ふんみまん</rt></ruby>という<ruby>正確<rt>せいかく</rt></ruby>さを<ruby>誇<rt>ほこ</rt></ruby>ります。また、<ruby>東京駅<rt>とうきょうえき</rt></ruby>での<ruby>折<rt>お</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>し<ruby>時間<rt>じかん</rt></ruby>に<ruby>専門<rt>せんもん</rt></ruby>スタッフがわずか7<ruby>分間<rt>ふんかん</rt></ruby>で<ruby>全車両<rt>ぜんしゃりょう</rt></ruby>を<ruby>清掃<rt>せいそう</rt></ruby>する「7<ruby>分間<rt>ふんかん</rt></ruby>の<ruby>奇跡<rt>きせき</rt></ruby>」は<ruby>海外<rt>かいがい</rt></ruby>の<ruby>大学<rt>だいがく</rt></ruby>でも<ruby>研究<rt>けんきゅう</rt></ruby>されています。", en: "Japan's Shinkansen boasts an average annual delay under one minute, and its 7-minute turnaround cleaning routine is studied by universities worldwide." }
    ],
    vocab: [{ word: "定時運行（ていじうんこう）", meaning: "On-time operation" }, { word: "折り返し（おりかえし）", meaning: "Turnaround" }],
    discussionJa: ["新幹線に乗ったことはありますか？おすすめの駅弁や景色について話しましょう！"],
    discussionEn: ["Have you ridden the Shinkansen? Let's talk about Ekiben lunches and views of Mt. Fuji!"],
    teacherGuideJa: "先生の出張や旅行での新幹線の思い出を話してあげましょう。",
    teacherGuideEn: "Share your memories of Shinkansen trips and favorite station boxed lunches."
  },
  {
    id: "n-03", category: "news", level: "初級", levelEn: "Beginner", date: "2026/11/15 号",
    illustrationSvg: ILLUST_SVGS.food,
    titleJa: "日本の「和食」と発酵食品が世界で人気、味噌や納豆に注目",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の「<ruby>和食<rt>わしょく</rt></ruby>」と<ruby>発酵食品<rt>はっこうしょくひん</rt></ruby>が<ruby>世界<rt>せかい</rt></ruby>で<ruby>人気<rt>にんき</rt></ruby>、<ruby>味噌<rt>みそ</rt></ruby>や<ruby>納豆<rt>なっとう</rt></ruby>に<ruby>注目<rt>ちゅうもく</rt></ruby>",
    titleEn: "Japanese Washoku & Fermented Foods Gain Global Popularity",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "ユネスコ無形文化遺産に登録されている「和食」の中でも、味噌・醤油・納豆・甘酒などの発酵食品が健康志向の海外旅行者に大人気です。日本の伝統的な食文化を体験する料理教室も増えています。", ruby: "ユネスコ<ruby>無形文化遺産<rt>むけいぶんかいさん</rt></ruby>に<ruby>登録<rt>とうろく</rt></ruby>されている「<ruby>和食<rt>わしょく</rt></ruby>」の<ruby>中<rt>なか</rt></ruby>でも、<ruby>味噌<rt>みそ</rt></ruby>・<ruby>醤油<rt>しょうゆ</rt></ruby>・<ruby>納豆<rt>なっとう</rt></ruby>・<ruby>甘酒<rt>あまざけ</rt></ruby>などの<ruby>発酵食品<rt>はっこうしょくひん</rt></ruby>が<ruby>健康志向<rt>けんこうしこう</rt></ruby>の<ruby>海外旅行者<rt>かいがいりょこうしゃ</rt></ruby>に<ruby>大人気<rt>だいにんき</rt></ruby>です。", en: "Registered as UNESCO Intangible Cultural Heritage, Japanese fermented foods like miso, soy sauce, and natto are booming among health-conscious travelers." }
    ],
    vocab: [{ word: "発酵食品（はっこうしょくひん）", meaning: "Fermented foods" }, { word: "健康志向（けんこうしこう）", meaning: "Health-conscious" }],
    discussionJa: ["一番好きな日本食は何ですか？納豆や味噌汁は好きですか？"],
    discussionEn: ["What is your favorite Japanese food? Do you like miso soup or natto?"],
    teacherGuideJa: "先生の得意な家庭料理や、美味しい味噌汁の作り方を教えてあげましょう。",
    teacherGuideEn: "Share your favorite home-cooked Japanese dishes and how to make great miso soup."
  },
  {
    id: "n-04", category: "news", level: "初級", levelEn: "Beginner", date: "2026/11/08 号",
    illustrationSvg: ILLUST_SVGS.sakura,
    titleJa: "日本の四季を楽しむ「お花見」と「紅葉狩り」、外国人観光客にも定着",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>四季<rt>しき</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しむ「お<ruby>花見<rt>はなみ</rt></ruby>」と「<ruby>紅葉狩<rt>もみじが</rt></ruby>り」",
    titleEn: "Enjoying Japan's Four Seasons: Cherry Blossoms & Autumn Leaves",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "日本には春・夏・秋・冬の美しい四季があり、春の桜を愛でる「お花見」や、秋の赤や黄色に染まった山々を楽しむ「紅葉狩り」は日本の大切な文化です。季節ごとの和菓子も人気を集めています。", ruby: "<ruby>日本<rt>にほん</rt></ruby>には<ruby>春<rt>はる</rt></ruby>・<ruby>夏<rt>なつ</rt></ruby>・<ruby>秋<rt>あき</rt></ruby>・<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>美<rt>うつく</rt></ruby>しい<ruby>四季<rt>しき</rt></ruby>があり、<ruby>春<rt>はる</rt></ruby>の<ruby>桜<rt>さくら</rt></ruby>を<ruby>愛<rt>め</rt></ruby>でる「お<ruby>花見<rt>はなみ</rt></ruby>」や、<ruby>秋<rt>あき</rt></ruby>の<ruby>紅葉<rt>こうよう</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しむ「<ruby>紅葉狩<rt>もみじが</rt></ruby>り」は<ruby>日本<rt>にほん</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>文化<rt>ぶんか</rt></ruby>です。", en: "Japan's four distinct seasons inspire traditions like 'Ohanami' (cherry blossom viewing) in spring and 'Momijigari' (autumn leaf viewing) in fall." }
    ],
    vocab: [{ word: "四季（しき）", meaning: "Four seasons" }, { word: "紅葉狩り（もみじがり）", meaning: "Autumn foliage viewing" }],
    discussionJa: ["日本の春・夏・秋・冬の中で、どの季節が一番好きですか？"],
    discussionEn: ["Which of Japan's four seasons do you like best?"],
    teacherGuideJa: "先生のお気に入りの花見スポットや季節の行事を話しましょう。",
    teacherGuideEn: "Recommend your favorite cherry blossom or autumn foliage spots."
  },
  {
    id: "n-05", category: "news", level: "中級", levelEn: "Intermediate", date: "2026/11/01 号",
    illustrationSvg: ILLUST_SVGS.cashless,
    titleJa: "日本のコンビニエンスストアが進化、ATM・行政サービスから焼きたてパンまで",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>のコンビニが<ruby>進化<rt>しんか</rt></ruby>、ATM・<ruby>行政<rt>ぎょうせい</rt></ruby>サービスから<ruby>焼<rt>や</rt></ruby>きたてパンまで",
    titleEn: "Japanese Convenience Stores Evolve Beyond Shopping",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "日本のコンビニは24時間営業でお弁当やスイーツが買えるだけでなく、住民票の発行、宅配便の発送、公共料金の支払いなど、地域の生活インフラとして欠かせない存在になっています。", ruby: "<ruby>日本<rt>にほん</rt></ruby>のコンビニは24<ruby>時間営業<rt>じかんえいぎょう</rt></ruby>でお<ruby>弁当<rt>べんとう</rt></ruby>やスイーツが<ruby>買<rt>か</rt></ruby>えるだけでなく、<ruby>住民票<rt>じゅうみんひょう</rt></ruby>の<ruby>発行<rt>はっこう</rt></ruby>、<ruby>宅配便<rt>たくはいびん</rt></ruby>の<ruby>発送<rt>はっそう</rt></ruby>、<ruby>公共料金<rt>こうきょうりょうきん</rt></ruby>の<ruby>支払<rt>しはら</rt></ruby>いなど、<ruby>地域<rt>ちいき</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>インフラとして<ruby>欠<rt>か</rt></ruby>かせない<ruby>存在<rt>そんざい</rt></ruby>になっています。", en: "Japanese convenience stores serve as vital community infrastructure—offering not only bentos and sweets, but also official certificates, parcel shipping, and bill payments." }
    ],
    vocab: [{ word: "欠かせない（かかせない）", meaning: "Indispensable / essential" }, { word: "宅配便（たくはいびん）", meaning: "Parcel delivery service" }],
    discussionJa: ["日本のコンビニで一番よく買う商品や便利だと思ったサービスは何ですか？"],
    discussionEn: ["What is your favorite item or service at Japanese convenience stores?"],
    teacherGuideJa: "コンビニのレジ横チキンや挽きたてコーヒーのクオリティの高さについて盛り上がりましょう。",
    teacherGuideEn: "Chat about popular konbini foods like freshly brewed coffee and hot snacks."
  },
  {
    id: "n-06", category: "news", level: "中級", levelEn: "Intermediate", date: "2026/10/25 号",
    illustrationSvg: ILLUST_SVGS.ocean,
    titleJa: "地方の「古民家ホテル」や「温泉街」が外国人旅行者に大注目",
    titleRuby: "<ruby>地方<rt>ちほう</rt></ruby>の「<ruby>古民家<rt>こみんか</rt></ruby>ホテル」や「<ruby>温泉街<rt>おんせんがい</rt></ruby>」が<ruby>外国人旅行者<rt>がいこくりょこうしゃ</rt></ruby>に<ruby>大注目<rt>だいちゅうもく</rt></ruby>",
    titleEn: "Traditional Kominka Hotels & Hot Spring Towns Attract Global Visitors",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "東京や京都などの大都市だけでなく、日本の田舎にある築100年以上の古民家を改装した宿泊施設や、浴衣で歩ける温泉街に滞在し、日本の暮らしを体験する旅が人気を集めています。", ruby: "<ruby>東京<rt>とうきょう</rt></ruby>や<ruby>京都<rt>きょうと</rt></ruby>などの<ruby>大都市<rt>だいとし</rt></ruby>だけでなく、<ruby>日本<rt>にほん</rt></ruby>の<ruby>田舎<rt>いなか</rt></ruby>にある<ruby>築<rt>ちく</rt></ruby>100<ruby>年以上<rt>ねんいじょう</rt></ruby>の<ruby>古民家<rt>こみんか</rt></ruby>を<ruby>改装<rt>かいそう</rt></ruby>した<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>や、<ruby>浴衣<rt>ゆかた</rt></ruby>で<ruby>歩<rt>ある</rt></ruby>ける<ruby>温泉街<rt>おんせんがい</rt></ruby>に<ruby>滞在<rt>たいざい</rt></ruby>する<ruby>旅<rt>たび</rt></ruby>が<ruby>人気<rt>にんき</rt></ruby>を<ruby>集<rt>あつ</rt></ruby>めています。", en: "Beyond big cities, travelers are flocking to renovated 100-year-old traditional houses (Kominka) and hot spring towns where guests stroll in yukata." }
    ],
    vocab: [{ word: "古民家（こみんか）", meaning: "Traditional old Japanese house" }, { word: "改装する（かいそうする）", meaning: "To renovate" }],
    discussionJa: ["日本の温泉や畳の部屋に泊まったことはありますか？行ってみたい温泉地はどこですか？"],
    discussionEn: ["Have you stayed in a tatami room or visited an onsen? Which hot spring town do you want to visit?"],
    teacherGuideJa: "先生のおすすめの温泉地や日本建築の魅力についてお話しください。",
    teacherGuideEn: "Share your favorite hot spring resorts and the charm of traditional Japanese architecture."
  },
  {
    id: "n-07", category: "news", level: "上級", levelEn: "Advanced", date: "2026/10/18 号",
    illustrationSvg: ILLUST_SVGS.tech,
    titleJa: "日本の介護・医療現場で「見守りロボット」やAI技術の導入が進む",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>介護<rt>かいご</rt></ruby>・<ruby>医療現場<rt>いりょうげんば</rt></ruby>で「<ruby>見守<rt>みまも</rt></ruby>りロボット」やAI<ruby>技術<rt>ぎじゅつ</rt></ruby>の<ruby>導入<rt>どうにゅう</rt></ruby>が<ruby>進<rt>すす</rt></ruby>む",
    titleEn: "Care Robots and AI Technologies Expand in Japan's Healthcare Sector",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "少子高齢化が進む日本では、高齢者の生活をサポートする会話ロボットや、センサーで見守りを行うAI技術の活用が広がっています。テクノロジーと人の温かさを組み合わせた新しい社会づくりが注目されています。", ruby: "<ruby>少子高齢化<rt>しょうしこうれいか</rt></ruby>が<ruby>進<rt>すす</rt></ruby>む<ruby>日本<rt>にほん</rt></ruby>では、<ruby>高齢者<rt>こうれいしゃ</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>をサポートする<ruby>会話<rt>かいわ</rt></ruby>ロボットや、センサーで<ruby>見守<rt>みまも</rt></ruby>りを<ruby>行<rt>おこな</rt></ruby>うAI<ruby>技術<rt>ぎじゅつ</rt></ruby>の<ruby>活用<rt>かつよう</rt></ruby>が<ruby>広<rt>ひろ</rt></ruby>がっています。", en: "In aging Japan, companion robots and AI monitoring sensors are increasingly used to support seniors, blending technology with human warmth." }
    ],
    vocab: [{ word: "少子高齢化（しょうしこうれいか）", meaning: "Declining birthrate and aging population" }, { word: "見守り（みまもり）", meaning: "Watching over / monitoring safety" }],
    discussionJa: ["AIやロボットが人間の生活をサポートする未来についてどう思いますか？"],
    discussionEn: ["What do you think about a future where AI and robots support daily human life?"],
    teacherGuideJa: "技術革新への期待と、やはり人間同士のコミュニケーション（KOTOHOGIのような対話）の大切さについて議論しましょう。",
    teacherGuideEn: "Discuss balancing technological support with irreplaceable human-to-human connection."
  },
  {
    id: "n-08", category: "news", level: "中級", levelEn: "Intermediate", date: "2026/10/11 号",
    illustrationSvg: ILLUST_SVGS.snow,
    titleJa: "日本の「防災の知恵」と非常用持ち出し袋、学校や地域で訓練を徹底",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の「<ruby>防災<rt>ぼうさい</rt></ruby>の<ruby>知恵<rt>ちえ</rt></ruby>」と<ruby>非常用持<rt>ひじょうようも</rt></ruby>ち<ruby>出<rt>だ</rt></ruby>し<ruby>袋<rt>ぶくろ</rt></ruby>",
    titleEn: "Japan's Disaster Preparedness Wisdom & Community Drills",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "地震や台風が多い日本では、日頃から水や非常食を備蓄する「ローリングストック法」や、地域住民が協力して行う防災訓練が定着しています。外国人住民向けの多言語防災アプリも普及しています。", ruby: "<ruby>地震<rt>じしん</rt></ruby>や<ruby>台風<rt>たいふう</rt></ruby>が<ruby>多<rt>おお</rt></ruby>い<ruby>日本<rt>にほん</rt></ruby>では、<ruby>日頃<rt>ひごろ</rt></ruby>から<ruby>水<rt>みず</rt></ruby>や<ruby>非常食<rt>ひじょうしょく</rt></ruby>を<ruby>備蓄<rt>びちく</rt></ruby>する「ローリングストック<ruby>法<rt>ほう</rt></ruby>」や、<ruby>地域住民<rt>ちいきじゅうみん</rt></ruby>が<ruby>協力<rt>きょうりょく</rt></ruby>して<ruby>行<rt>おこな</rt></ruby>う<ruby>防災訓練<rt>ぼうさいくんれん</rt></ruby>が<ruby>定着<rt>ていちゃく</rt></ruby>しています。", en: "In disaster-prone Japan, 'rolling stock' food storage and community evacuation drills are routine, alongside multilingual disaster apps for foreign residents." }
    ],
    vocab: [{ word: "備蓄する（びちくする）", meaning: "To stockpile / store supplies" }, { word: "避難訓練（ひなんくんれん）", meaning: "Evacuation drill" }],
    discussionJa: ["日本で地震を経験したことはありますか？万が一のときの避難場所を確認していますか？"],
    discussionEn: ["Have you experienced an earthquake in Japan? Do you know your local evacuation site?"],
    teacherGuideJa: "日本に住む留学生・駐在員家族にとって命を守る大切な知識です。優しく教えてあげてください。",
    teacherGuideEn: "Essential safety knowledge for learners living in Japan—share practical preparedness tips."
  },
  {
    id: "n-09", category: "news", level: "初級", levelEn: "Beginner", date: "2026/10/04 号",
    illustrationSvg: ILLUST_SVGS.wisdom,
    titleJa: "日本のアニメ・漫画が世界の日本語学習のきっかけNo.1に",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>のアニメ・<ruby>漫画<rt>まんが</rt></ruby>が<ruby>世界<rt>せかい</rt></ruby>の<ruby>日本語学習<rt>にほんごがくしゅう</rt></ruby>のきっかけNo.1に",
    titleEn: "Japanese Anime & Manga Ranked #1 Motivation for Learning Japanese",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "国際交流基金の調査によると、海外で日本語を学び始めた理由の第1位は「アニメ・漫画・ゲームが好きだから」でした。好きな作品のセリフを日本語のまま理解したいという若者が世界中で増えています。", ruby: "<ruby>国際交流基金<rt>こくさいこうりゅうききん</rt></ruby>の<ruby>調査<rt>ちょうさ</rt></ruby>によると、<ruby>海外<rt>かいがい</rt></ruby>で<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>学<rt>まな</rt></ruby>び<ruby>始<rt>はじ</rt></ruby>めた<ruby>理由<rt>りゆう</rt></ruby>の<ruby>第<rt>だい</rt></ruby>1<ruby>位<rt>い</rt></ruby>は「アニメ・<ruby>漫画<rt>まんが</rt></ruby>・ゲームが<ruby>好<rt>す</rt></ruby>きだから」でした。", en: "According to a Japan Foundation survey, loving anime, manga, and games is the #1 reason people worldwide start studying Japanese." }
    ],
    vocab: [{ word: "きっかけ", meaning: "Trigger / motivation / starting point" }, { word: "セリフ", meaning: "Lines / dialogue (in a story)" }],
    discussionJa: ["あなたが一番好きな日本のアニメや漫画は何ですか？好きなキャラクターも教えてください！"],
    discussionEn: ["What is your favorite Japanese anime or manga, and who is your favorite character?"],
    teacherGuideJa: "生徒さんの好きな作品について質問し、アニメ特有の表現と日常会話の違いを優しく教えてあげましょう。",
    teacherGuideEn: "Ask about their favorite anime and explain differences between anime speech and everyday Japanese."
  },
  {
    id: "n-10", category: "news", level: "上級", levelEn: "Advanced", date: "2026/09/27 号",
    illustrationSvg: ILLUST_SVGS.train,
    titleJa: "日本企業で外国人材の採用が過去最多、ビジネス敬語と商習慣の理解が鍵に",
    titleRuby: "<ruby>日本企業<rt>にほんきぎょう</rt></ruby>で<ruby>外国人材<rt>がいこくじんざい</rt></ruby>の<ruby>採用<rt>さいよう</rt></ruby>が<ruby>過去最多<rt>かこさいた</rt></ruby>",
    titleEn: "Foreign Talent Hiring Hits Record High in Japanese Companies",
    sections: [
      { headingJa: "ニュース本文", headingEn: "News Text", ja: "日本の企業で働く外国人労働者数が過去最多を更新しました。専門スキルだけでなく、報連相（報告・連絡・相談）や丁寧なビジネス敬語を身につけた人材は、日本企業から非常に高く評価されています。", ruby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>企業<rt>きぎょう</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>く<ruby>外国人労働者数<rt>がいこくじんろうどうしゃすう</rt></ruby>が<ruby>過去最多<rt>かこさいた</rt></ruby>を<ruby>更新<rt>こうしん</rt></ruby>しました。<ruby>専門<rt>せんもん</rt></ruby>スキルだけでなく、<ruby>報連相<rt>ほうれんそう</rt></ruby>や<ruby>丁寧<rt>ていねい</rt></ruby>なビジネス<ruby>敬語<rt>けいご</rt></ruby>を<ruby>身<rt>み</rt></ruby>につけた<ruby>人材<rt>じんざい</rt></ruby>は<ruby>高<rt>たか</rt></ruby>く<ruby>評価<rt>ひょうか</rt></ruby>されています。", en: "Foreign workers in Japan reached a record high. Candidates who master 'Ho-Ren-So' (report, communicate, consult) and polite business keigo are highly valued." }
    ],
    vocab: [{ word: "報連相（ほうれんそう）", meaning: "Report, communicate, consult" }, { word: "商習慣（しょうしゅうかん）", meaning: "Business customs / practices" }],
    discussionJa: ["日本の会社文化（名刺交換・報連相・チームワーク）について興味や疑問はありますか？"],
    discussionEn: ["Do you have questions about Japanese corporate culture like business cards or teamwork?"],
    teacherGuideJa: "シニア講師の長年の会社員経験を最も活かせるテーマです！リアルな職場の知恵を伝授してください。",
    teacherGuideEn: "Draw on your own corporate career to share real-world workplace insights!"
  },

  // =========================================================================
  // 4. 新提案カテゴリー①：💼 ビジネス日本語・面接対策（3記事）
  // =========================================================================
  {
    id: "b-01", category: "business", level: "中級", levelEn: "Intermediate", date: "Business 01",
    titleJa: "就職面接で好印象を与える「自己PR」と「志望動機」の伝え方",
    titleRuby: "<ruby>就職面接<rt>しゅうしょくめんせつ</rt></ruby>で<ruby>好印象<rt>こういんしょう</rt></ruby>を<ruby>与<rt>あた</rt></ruby>える「<ruby>自己<rt>じこ</rt></ruby>PR」と「<ruby>志望動機<rt>しぼうどうき</rt></ruby>」",
    titleEn: "Job Interview Mastery: Self-PR & Motivation in Japanese",
    sections: [
      { headingJa: "面接の基本構成", headingEn: "Interview Structure", ja: "結論ファーストで話すのが日本企業の面接の鉄則です。\n例：「私の強みは粘り強さです。大学時代〜の経験を通じて培いました。御社でもこの強みを活かして貢献したいです。」", ruby: "<ruby>結論<rt>けつろん</rt></ruby>ファーストで<ruby>話<rt>はな</rt></ruby>すのが<ruby>日本企業<rt>にほんきぎょう</rt></ruby>の<ruby>面接<rt>めんせつ</rt></ruby>の<ruby>鉄則<rt>てっそく</rt></ruby>です。\n<ruby>例<rt>れい</rt></ruby>：「<ruby>私<rt>わたし</rt></ruby>の<ruby>強<rt>つよ</rt></ruby>みは<ruby>粘<rt>ねば</rt></ruby>り<ruby>強<rt>づよ</rt></ruby>さです。<ruby>御社<rt>おんしゃ</rt></ruby>でもこの<ruby>強<rt>つよ</rt></ruby>みを<ruby>活<rt>いか</rt></ruby>かして<ruby>貢献<rt>こうけん</rt></ruby>したいです。」", en: "State your conclusion first in Japanese job interviews.\nEx: 'My strength is perseverance. I would love to contribute to your company using this strength.'" }
    ],
    vocab: [{ word: "御社（おんしゃ）", meaning: "Your company (spoken)" }, { word: "貢献する（こうけんする）", meaning: "To contribute" }],
    discussionJa: ["先生を面接官に見立てて、1分間の自己PR模擬面接をやってみましょう！"],
    discussionEn: ["Do a 1-minute mock interview with the teacher acting as the interviewer!"],
    teacherGuideJa: "元管理職・元人事の視点から、姿勢・話し方・結論の伝え方を優しくフィードバックしてあげてください。",
    teacherGuideEn: "Give constructive feedback on tone, clarity, and structure from a senior manager's perspective."
  },
  {
    id: "b-02", category: "business", level: "上級", levelEn: "Advanced", date: "Business 02",
    titleJa: "間違えやすい「尊敬語」と「謙譲語」をスッキリ使い分けよう",
    titleRuby: "<ruby>間違<rt>まちが</rt></ruby>えやすい「<ruby>尊敬語<rt>そんけいご</rt></ruby>」と「<ruby>謙譲語<rt>けんじょうご</rt></ruby>」をスッキリ<ruby>使<rt>つか</rt></ruby>い<ruby>分<rt>わ</rt></ruby>けよう",
    titleEn: "Mastering Honorific (Sonkeigo) vs. Humble (Kenjougo) Expressions",
    sections: [
      { headingJa: "敬語の基本ルール", headingEn: "Keigo Rules", ja: "相手の行動を高める（尊敬語）：いらっしゃる・おっしゃる・ご覧になる\n自分の行動をへりくだる（謙譲語）：伺う・申し上げる・拝見する\n例：「部長は明日いらっしゃいますか？」「はい、私が資料を拝見いたします。」", ruby: "<ruby>相手<rt>あいて</rt></ruby>の<ruby>行動<rt>こうどう</rt></ruby>（<ruby>尊敬語<rt>そんけいご</rt></ruby>）：いらっしゃる・おっしゃる・ご<ruby>覧<rt>らん</rt></ruby>になる\n<ruby>自分<rt>じぶん</rt></ruby>の<ruby>行動<rt>こうどう</rt></ruby>（<ruby>謙譲語<rt>けんじょうご</rt></ruby>）：<ruby>伺<rt>うかが</rt></ruby>う・<ruby>申<rt>もう</rt></ruby>し<ruby>上<rt>あ</rt></ruby>げる・<ruby>拝見<rt>はいけん</rt></ruby>する", en: "Elevating others (Sonkeigo): irassharu, ossharu, goran ni naru\nHumbling oneself (Kenjougo): ukagau, moushiageru, haiken suru" }
    ],
    vocab: [{ word: "拝見する（はいけんする）", meaning: "To humbly look at / read" }, { word: "伺う（うかがう）", meaning: "To humbly visit / ask" }],
    discussionJa: ["取引先との打ち合わせを想定して、敬語のロールプレイを練習しましょう！"],
    discussionEn: ["Roleplay a client meeting using proper honorific and humble expressions!"],
    teacherGuideJa: "日本人でも迷いやすい敬語を、実際のビジネスメールや会話例で分かりやすく練習しましょう。",
    teacherGuideEn: "Practice real-world business email and meeting phrases."
  },
  {
    id: "b-03", category: "business", level: "中級", levelEn: "Intermediate", date: "Business 03",
    titleJa: "日本の職場で信頼される「ビジネスメールの書き方・クッション言葉」",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>職場<rt>しょくば</rt></ruby>で<ruby>信頼<rt>しんらい</rt></ruby>される「ビジネスメールとクッション<ruby>言葉<rt>ことば</rt></ruby>」",
    titleEn: "Business Email Etiquette & Softening Phrases ('Cushion Words')",
    sections: [
      { headingJa: "クッション言葉の例", headingEn: "Cushion Phrases", ja: "「お手数をおかけしますが、〜」「恐れ入りますが、〜」「差し支えなければ、〜」\nこれらを文頭につけるだけで、依頼や断りの印象がぐっと柔らかくなります。", ruby: "「お<ruby>手数<rt>てすう</rt></ruby>をおかけしますが、〜」「<ruby>恐<rt>おそ</rt></ruby>れ<ruby>入<rt>い</rt></ruby>りますが、〜」「<ruby>差<rt>さ</rt></ruby>し<ruby>支<rt>つか</rt></ruby>えなければ、〜」", en: "'Otesuu o okake shimasu ga...' / 'Osoreirimasu ga...' — Softening phrases make requests much more polite." }
    ],
    vocab: [{ word: "お手数をおかけしますが", meaning: "Sorry to trouble you, but..." }, { word: "恐れ入りますが", meaning: "Excuse me / I'm afraid that..." }],
    discussionJa: ["上司や取引先に日程変更をお願いする場面を「クッション言葉」を使って言ってみましょう！"],
    discussionEn: ["Practice asking a manager or client to reschedule using cushion phrases!"],
    teacherGuideJa: "「お疲れ様です」「よろしくお願いいたします」の自然な使い方も教えてあげてください。",
    teacherGuideEn: "Review standard greetings like 'Otsukaresama desu'."
  },

  // =========================================================================
  // 5. 新提案カテゴリー②：🗾 日本の生活・マナー・文化（3記事）
  // =========================================================================
  {
    id: "l-01", category: "life", level: "初級", levelEn: "Beginner", date: "Life & Culture 01",
    titleJa: "日本の病院・薬局で自分の症状を正確に伝えるフレーズ集",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>病院<rt>びょういん</rt></ruby>・<ruby>薬局<rt>やっきょく</rt></ruby>で<ruby>自分<rt>じぶん</rt></ruby>の<ruby>症状<rt>しょうじょう</rt></ruby>を<ruby>正確<rt>せいかく</rt></ruby>に<ruby>伝<rt>つた</rt></ruby>える",
    titleEn: "Explaining Symptoms at a Japanese Hospital or Pharmacy",
    sections: [
      { headingJa: "病院で使える表現", headingEn: "Useful Medical Phrases", ja: "「昨日から喉が痛くて、熱があります。」「咳と鼻水が出ます。」「薬のアレルギーはありません。」\n健康保険証を持って受付へ行く流れも確認しましょう。", ruby: "「<ruby>昨日<rt>きのう</rt></ruby>から<ruby>喉<rt>のど</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>くて、<ruby>熱<rt>ねつ</rt></ruby>があります。」「<ruby>咳<rt>せき</rt></ruby>と<ruby>鼻水<rt>はなみず</rt></ruby>が<ruby>出<rt>で</rt></ruby>ます。」", en: "'My throat has hurt since yesterday and I have a fever.' / 'I have a cough and runny nose.'" }
    ],
    vocab: [{ word: "熱がある（ねつがある）", meaning: "To have a fever" }, { word: "処方箋（しょほうせん）", meaning: "Medical prescription" }],
    discussionJa: ["お医者さん役（先生）と患者さん役（生徒）で病院の受付〜診察のロールプレイをしましょう！"],
    discussionEn: ["Roleplay a doctor's visit with the teacher as the doctor and student as the patient!"],
    teacherGuideJa: "日本在住の留学生や駐在妻の方に最も感謝される実用的なサバイバル日本語です。",
    teacherGuideEn: "Invaluable survival Japanese for learners living in Japan."
  },
  {
    id: "l-02", category: "life", level: "初級", levelEn: "Beginner", date: "Life & Culture 02",
    titleJa: "日本の温泉・銭湯の楽しみ方と入浴マナー完全ガイド",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>温泉<rt>おんせん</rt></ruby>・<ruby>銭湯<rt>せんとう</rt></ruby>の<ruby>楽<rt>たの</rt></ruby>しみ<ruby>方<rt>かた</rt></ruby>と<ruby>入浴<rt>にゅうよく</rt></ruby>マナー",
    titleEn: "Complete Guide to Japanese Onsen & Bathhouse Etiquette",
    sections: [
      { headingJa: "温泉の3つの基本マナー", headingEn: "3 Basic Onsen Rules", ja: "① 湯船に入る前に必ず「かけ湯」をして体を洗う。\n② タオルはお湯の中に入れない（頭の上か縁に置く）。\n③ 脱衣所に戻る前に体よく拭く。", ruby: "① <ruby>湯船<rt>ゆぶね</rt></ruby>に<ruby>入<rt>はい</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に<ruby>必<rt>かなら</rt></ruby>ず「かけ<ruby>湯<rt>ゆ</rt></ruby>」をして<ruby>体<rt>からだ</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>う。\n② タオルはお<ruby>湯<rt>ゆ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>入<rt>い</rt></ruby>れない。", en: "1. Wash your body before entering the bath. 2. Never put your towel into the bathwater. 3. Dry off before returning to the changing room." }
    ],
    vocab: [{ word: "湯船（ゆぶね）", meaning: "Bathtub / soaking pool" }, { word: "脱衣所（だついじょ）", meaning: "Changing room" }],
    discussionJa: ["日本の温泉や銭湯に行ったことはありますか？露天風呂に入ってみたいですか？"],
    discussionEn: ["Have you ever been to a Japanese onsen or sento? Would you like to try an open-air bath?"],
    teacherGuideJa: "温泉上がりのコーヒー牛乳や卓球など、日本ならではの文化も楽しく紹介しましょう。",
    teacherGuideEn: "Share fun cultural details like drinking cold milk after a bath!"
  },
  {
    id: "l-03", category: "life", level: "中級", levelEn: "Intermediate", date: "Life & Culture 03",
    titleJa: "日本のゴミ分別ルールとご近所付き合いのマナー",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>のゴミ<ruby>分別<rt>ぶんべつ</rt></ruby>ルールとご<ruby>近所付<rt>きんじょづ</rt></ruby>き<ruby>合<rt>あ</rt></ruby>いのマナー",
    titleEn: "Garbage Sorting Rules & Neighborhood Etiquette in Japan",
    sections: [
      { headingJa: "日本の暮らしのルール", headingEn: "Daily Living Rules", ja: "日本の自治体では「燃えるゴミ」「燃えないゴミ」「資源ゴミ（ペットボトル・缶・瓶）」の分別と、決められた曜日の朝に出すルールがあります。また、引越し時の簡単な挨拶も良好なご近所関係の秘訣です。", ruby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>自治体<rt>じちたい</rt></ruby>では「<ruby>燃<rt>も</rt></ruby>えるゴミ」「<ruby>燃<rt>も</rt></ruby>えないゴミ」「<ruby>資源<rt>しげん</rt></ruby>ゴミ」の<ruby>分別<rt>ぶんべつ</rt></ruby>と、<ruby>決<rt>き</rt></ruby>められた<ruby>曜日<rt>ようび</rt></ruby>の<ruby>朝<rt>あさ</rt></ruby>に<ruby>出<rt>だ</rt></ruby>すルールがあります。", en: "Japanese municipalities require sorting burnable, non-burnable, and recyclable waste on designated mornings." }
    ],
    vocab: [{ word: "分別（ぶんべつ）", meaning: "Sorting / separation" }, { word: "資源ゴミ（しげんごみ）", meaning: "Recyclable waste" }],
    discussionJa: ["あなたの国と日本のゴミ出しルールで一番違うところはどこですか？"],
    discussionEn: ["What is the biggest difference between garbage sorting rules in your country and Japan?"],
    teacherGuideJa: "来日したばかりの外国人の方が最も戸惑いやすいポイントなので、生活の知恵として優しくアドバイスしてあげましょう。",
    teacherGuideEn: "Garbage sorting is often confusing for newcomers—offer practical, friendly guidance."
  }
];
