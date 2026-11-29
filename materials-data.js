// KOTOHOGI デジタル教材データベース（SVGイラスト＆複数テーマ対応版）

const KOTOHOGI_MATERIALS = [
  // ==========================================
  // カテゴリー①：文法テキスト（2テーマ）
  // ==========================================
  {
    id: "grammar-experience",
    category: "grammar",
    categoryLabelJa: "📘 文法テキスト",
    categoryLabelEn: "Grammar Textbook",
    levelJa: "初級（JLPT N5〜N4）",
    levelEn: "Beginner (JLPT N5–N4)",
    date: "Unit 01",
    illustrationSvg: "",
    titleJa: "「〜たことがあります」を使って経験や趣味を話そう",
    titleRuby: "「〜たことがあります」を<ruby>使<rt>つか</rt></ruby>って<ruby>経験<rt>けいけん</rt></ruby>や<ruby>趣味<rt>しゅみ</rt></ruby>を<ruby>話<rt>はな</rt></ruby>そう",
    titleEn: "Talking About Past Experiences Using '~ta koto ga arimasu'",
    summaryJa: "これまでの人生で経験したことや、行ったことがある場所について質問したり答えたりする基本文法です。",
    summaryEn: "Learn how to ask and answer about life experiences and places you have visited.",
    sections: [
      {
        headingJa: "1. 今日の重要フレーズ（文法ポイント）",
        headingEn: "1. Key Grammar Pattern",
        ja: "【動詞のた形】＋ ことがあります（＝ I have done ~ before）\n例1：私は富士山に登ったことがあります。\n例2：お寿司を作ったことがありますか？ ― はい、あります。／ いいえ、ありません。",
        ruby: "【<ruby>動詞<rt>どうし</rt></ruby>のた<ruby>形<rt>けい</rt></ruby>】＋ ことがあります（＝ I have done ~ before）\n<ruby>例<rt>れい</rt></ruby>1：<ruby>私<rt>わたし</rt></ruby>は<ruby>富士山<rt>ふじさん</rt></ruby>に<ruby>登<rt>のぼ</rt></ruby>ったことがあります。\n<ruby>例<rt>れい</rt></ruby>2：お<ruby>寿司<rt>すし</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ったことがありますか？ ― はい、あります。／ いいえ、ありません。",
        en: "[Verb Ta-form] + koto ga arimasu (= I have experienced ~)\nEx 1: I have climbed Mt. Fuji before.\nEx 2: Have you ever made sushi? — Yes, I have. / No, I haven't."
      },
      {
        headingJa: "2. 先生と生徒のロールプレイ会話",
        headingEn: "2. Roleplay Dialogue (Teacher & Student)",
        ja: "先生：〇〇さんは、日本の温泉に入ったことがありますか？\n生徒：はい、去年箱根の温泉に入ったことがあります。とても気持ちよかったです！\n先生：それは良かったですね。日本の旅館に泊まったこともありますか？\n生徒：いいえ、まだありません。いつか泊まってみたいです。",
        ruby: "<ruby>先生<rt>せんせい</rt></ruby>：〇〇さんは、<ruby>日本<rt>にほん</rt></ruby>の<ruby>温泉<rt>おんせん</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ったことがありますか？\n<ruby>生徒<rt>せいと</rt></ruby>：はい、<ruby>去年<rt>きょねん</rt></ruby><ruby>箱根<rt>はこね</rt></ruby>の<ruby>温泉<rt>おんせん</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ったことがあります。とても<ruby>気持<rt>きも</rt></ruby>ちよかったです！\n<ruby>先生<rt>せんせい</rt></ruby>：それは<ruby>良<rt>よ</rt></ruby>かったですね。<ruby>日本<rt>にほん</rt></ruby>の<ruby>旅館<rt>りょかん</rt></ruby>に<ruby>泊<rt>と</rt></ruby>まったこともありますか？\n<ruby>生徒<rt>せいと</rt></ruby>：いいえ、まだありません。いつか<ruby>泊<rt>と</rt></ruby>まってみたいです。",
        en: "Teacher: Have you ever been to a Japanese hot spring (onsen)?\nStudent: Yes, I went to an onsen in Hakone last year. It felt wonderful!\nTeacher: That's great. Have you ever stayed at a traditional Japanese inn (ryokan)?\nStudent: No, not yet. I would love to stay at one someday."
      }
    ],
    vocab: [
      { word: "登る（のぼる）→ 登った", meaning: "To climb → climbed" },
      { word: "温泉に入る（おんせんにはいる）", meaning: "To take a hot spring bath" },
      { word: "旅館に泊まる（りょかんにとまる）", meaning: "To stay at a traditional Japanese inn" },
      { word: "まだありません", meaning: "Not yet (haven't experienced yet)" }
    ],
    discussionJa: [
      "生徒さんから先生へ「先生は〜したことがありますか？」と3つ質問してみましょう！",
      "先生からも生徒さんへ「日本の〇〇を食べたことがありますか？」と質問してみましょう。",
      "これから日本で一番経験してみたいことは何ですか？"
    ],
    discussionEn: [
      "Student: Ask the teacher 3 questions using 'Sensei wa ~ta koto ga arimasu ka?'",
      "Teacher: Ask the student about Japanese foods or places they have tried.",
      "What is the #1 thing you want to experience in Japan in the future?"
    ],
    teacherGuideJa: "会話練習では、生徒さんに「先生は海外に住んだことがありますか？」など自由に質問してもらい、先生の実際の人生経験を楽しくお話しください！",
    teacherGuideEn: "Encourage the student to ask you questions freely and share your real-life experiences!"
  },
  {
    id: "grammar-permission",
    category: "grammar",
    categoryLabelJa: "📘 文法テキスト",
    categoryLabelEn: "Grammar Textbook",
    levelJa: "初級（JLPT N5）",
    levelEn: "Beginner (JLPT N5)",
    date: "Unit 02",
    illustrationSvg: "",
    titleJa: "「〜てもいいですか」で丁寧に許可を求めよう",
    titleRuby: "「〜てもいいですか」で<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>許可<rt>きょか</rt></ruby>を<ruby>求<rt>もと</rt></ruby>めよう",
    titleEn: "Asking for Permission Politely Using '~te mo ii desu ka'",
    summaryJa: "旅行先やレストラン、日本の職場・学校で「〜してもいいですか？」と丁寧に許可を求める表現を練習します。",
    summaryEn: "Practice politely asking for permission when traveling, dining, or working in Japan.",
    sections: [
      {
        headingJa: "1. 今日の重要フレーズ（文法ポイント）",
        headingEn: "1. Key Grammar Pattern",
        ja: "【動詞のて形】＋ もいいですか（＝ May I do ~? / Is it okay if I ~?）\n例1：ここで写真を撮ってもいいですか？\n例2：すみません、この席に座ってもいいですか？",
        ruby: "【<ruby>動詞<rt>どうし</rt></ruby>のて<ruby>形<rt>けい</rt></ruby>】＋ もいいですか（＝ May I do ~? / Is it okay if I ~?）\n<ruby>例<rt>れい</rt></ruby>1：ここで<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいですか？\n<ruby>例<rt>れい</rt></ruby>2：すみません、この<ruby>席<rt>せき</rt></ruby>に<ruby>座<rt>すわ</rt></ruby>ってもいいですか？",
        en: "[Verb Te-form] + mo ii desu ka (= May I ~? / Is it alright if I ~?)\nEx 1: May I take a photo here?\nEx 2: Excuse me, may I sit in this seat?"
      },
      {
        headingJa: "2. 先生と生徒のロールプレイ会話",
        headingEn: "2. Roleplay Dialogue (Teacher & Student)",
        ja: "生徒：先生、この漢字の読み方がわかりません。辞書を使ってもいいですか？\n先生：はい、どうぞ使ってください。スマホで調べてもいいですよ。\n生徒：ありがとうございます！あと、今日の授業のメモをとってもいいですか？\n先生：もちろんです。たくさん書いてくださいね。",
        ruby: "<ruby>生徒<rt>せいと</rt></ruby>：<ruby>先生<rt>せんせい</rt></ruby>、この<ruby>漢字<rt>かんじ</rt></ruby>の<ruby>読<rt>よ</rt></ruby>み<ruby>方<rt>かた</rt></ruby>がわかりません。<ruby>辞書<rt>じしょ</rt></ruby>を<ruby>使<rt>つか</rt></ruby>ってもいいですか？\n<ruby>先生<rt>せんせい</rt></ruby>：はい、どうぞ<ruby>使<rt>つか</rt></ruby>ってください。スマホで<ruby>調<rt>しら</rt></ruby>べてもいいですよ。\n<ruby>生徒<rt>せいと</rt></ruby>：ありがとうございます！あと、<ruby>今日<rt>きょう</rt></ruby>の<ruby>授業<rt>じゅぎょう</rt></ruby>のメモをとってもいいですか？\n<ruby>先生<rt>せんせい</rt></ruby>：もちろんです。たくさん<ruby>書<rt>か</rt></ruby>いてくださいね。",
        en: "Student: Teacher, I don't know how to read this kanji. May I use a dictionary?\nTeacher: Yes, please go ahead. You may also look it up on your smartphone.\nStudent: Thank you! Also, may I take notes during today's lesson?\nTeacher: Of course! Please write down as much as you like."
      }
    ],
    vocab: [
      { word: "写真を撮る（しゃしんをとる）", meaning: "To take a photo" },
      { word: "席に座る（せきにすわる）", meaning: "To sit in a seat" },
      { word: "辞書を使う（じしょをつかう）", meaning: "To use a dictionary" },
      { word: "メモをとる", meaning: "To take notes" }
    ],
    discussionJa: [
      "日本の神社やお寺、美術館で「写真を撮ってもいいですか？」と聞くシチュエーションを練習しましょう。",
      "あなたの国のレストランや電車の中で、マナーとして気をつけていることは何ですか？"
    ],
    discussionEn: [
      "Let's roleplay asking 'May I take a photo?' at a Japanese shrine, temple, or museum.",
      "What are important manners to keep in mind at restaurants or on trains in your country?"
    ],
    teacherGuideJa: "日本旅行や日本生活ですぐに役立つ表現です。先生が店員さんや駅員さんの役になってロールプレイをすると楽しく定着します。",
    teacherGuideEn: "Play the role of a shop clerk or station attendant to make the roleplay realistic and fun."
  },

  // ==========================================
  // カテゴリー②：日本の昔話・物語（イラスト付き・2テーマ）
  // ==========================================
  {
    id: "story-kasakojizo",
    category: "story",
    categoryLabelJa: "📖 日本の昔話",
    categoryLabelEn: "Japanese Folktales",
    levelJa: "初級後半〜中級",
    levelEn: "Upper-Beginner–Intermediate",
    date: "名作 第1回",
    illustrationSvg: `<svg viewBox="0 0 240 120" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="120" rx="8" fill="#eff6ff"/>
      <circle cx="40" cy="25" r="3" fill="#fff"/><circle cx="95" cy="18" r="2.5" fill="#fff"/><circle cx="195" cy="28" r="3" fill="#fff"/><circle cx="150" cy="15" r="2" fill="#fff"/><circle cx="215" cy="60" r="2.5" fill="#fff"/>
      <path d="M0 98 Q120 88 240 98 L240 120 L0 120 Z" fill="#dbeafe"/>
      <!-- お地蔵様2体と笠 -->
      <g transform="translate(65,32)">
        <rect x="12" y="34" width="26" height="34" rx="10" fill="#94a3b8"/>
        <circle cx="25" cy="24" r="13" fill="#cbd5e1"/>
        <path d="M20 23 Q22 25 24 23 M27 23 Q29 25 31 23" stroke="#475569" stroke-width="1.8" fill="none"/>
        <polygon points="25,2 2,18 48,18" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
      </g>
      <g transform="translate(130,32)">
        <rect x="12" y="34" width="26" height="34" rx="10" fill="#94a3b8"/>
        <circle cx="25" cy="24" r="13" fill="#cbd5e1"/>
        <path d="M20 23 Q22 25 24 23 M27 23 Q29 25 31 23" stroke="#475569" stroke-width="1.8" fill="none"/>
        <polygon points="25,2 2,18 48,18" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
      </g>
    </svg>`,
    titleJa: "かさこじぞう（見返りを求めない思いやり）",
    titleRuby: "かさこじぞう（<ruby>見返<rt>みかえ</rt></ruby>りを<ruby>求<rt>もと</rt></ruby>めない<ruby>思<rt>おも</rt></ruby>いやり）",
    titleEn: "Kasako Jizo (Selfless Kindness on a Snowy New Year's Eve)",
    summaryJa: "貧しいけれど心の優しいおじいさんとおばあさんが、雪の中で寒そうなお地蔵様に笠をかぶせてあげる心温まる日本の昔話です。",
    summaryEn: "A heartwarming Japanese folktale about a poor yet kind elderly couple who place woven hats on cold Jizo statues in the snow.",
    sections: [
      {
        headingJa: "第一段：大晦日の町へ",
        headingEn: "Part 1: Heading to Town on New Year's Eve",
        ja: "むかしむかし、あるところに、貧しいけれどとても心の優しいおじいさんとおばあさんが住んでいました。大晦日の日、お正月のお餅を買うために、おじいさんは手作りの「笠（かさ）」を町へ売りに出かけました。",
        ruby: "むかしむかし、あるところに、<ruby>貧<rt>まず</rt></ruby>しいけれどとても<ruby>心<rt>こころ</rt></ruby>の<ruby>優<rt>やさ</rt></ruby>しいおじいさんとおばあさんが<ruby>住<rt>す</rt></ruby>んでいました。<ruby>大晦日<rt>おおみそか</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>、お<ruby>正月<rt>しょうがつ</rt></ruby>のお<ruby>餅<rt>もち</rt></ruby>を<ruby>買<rt>か</rt></ruby>うために、おじいさんは<ruby>手作<rt>てづく</rt></ruby>りの「<ruby>笠<rt>かさ</rt></ruby>」を<ruby>町<rt>まち</rt></ruby>へ<ruby>売<rt>う</rt></ruby>りに<ruby>出<rt>で</rt></ruby>かけました。",
        en: "Once upon a time, there lived a poor but very kind-hearted old man and old woman. On New Year's Eve, the old man went to town to sell handmade woven hats (kasa) so they could buy mochi rice cakes for the New Year."
      },
      {
        headingJa: "第二段：雪の中のお地蔵様",
        headingEn: "Part 2: The Jizo Statues in the Snow",
        ja: "しかし、雪が激しく降り、笠はひとつも売れませんでした。帰り道、おじいさんは雪をかぶって寒そうに立っている六体のお地蔵様を見つけました。「ああ、お地蔵様もさぞ寒かろう」。おじいさんは売れ残った五つの笠と、自分がかぶっていた手ぬぐいを、六体のお地蔵様の頭に優しくかぶせてあげました。",
        ruby: "しかし、<ruby>雪<rt>ゆき</rt></ruby>が<ruby>激<rt>はげ</rt></ruby>しく<ruby>降<rt>ふ</rt></ruby>り、<ruby>笠<rt>かさ</rt></ruby>はひとつも<ruby>売<rt>う</rt></ruby>れませんでした。<ruby>帰<rt>かえ</rt></ruby>り<ruby>道<rt>みち</rt></ruby>、おじいさんは<ruby>雪<rt>ゆき</rt></ruby>をかぶって<ruby>寒<rt>さむ</rt></ruby>そうに<ruby>立<rt>た</rt></ruby>っている<ruby>六体<rt>ろくたい</rt></ruby>のお<ruby>地蔵様<rt>じぞうさま</rt></ruby>を<ruby>見<rt>み</rt></ruby>つけました。「ああ、お<ruby>地蔵様<rt>じぞうさま</rt></ruby>もさぞ<ruby>寒<rt>さむ</rt></ruby>かろう」。おじいさんは<ruby>売<rt>う</rt></ruby>れ<ruby>残<rt>のこ</rt></ruby>った<ruby>五<rt>いつ</rt></ruby>つの<ruby>笠<rt>かさ</rt></ruby>と、<ruby>自分<rt>自分</rt></ruby>がかぶっていた<ruby>手<rt>て</rt></ruby>ぬぐいを、<ruby>六体<rt>ろくたい</rt></ruby>のお<ruby>地蔵様<rt>じぞうさま</rt></ruby>の<ruby>頭<rt>あたま</rt></ruby>に<ruby>優<rt>やさ</rt></ruby>しくかぶせてあげました。",
        en: "However, it snowed heavily and not a single hat sold. On his way home, he saw six Jizo statues standing in the freezing snow. 'Oh, how cold you must be,' he said, and gently placed his five unsold hats and his own headscarf onto the six statues."
      },
      {
        headingJa: "第三段：夜中の贈り物",
        headingEn: "Part 3: A Midnight Gift",
        ja: "家へ帰ったおじいさんの話を聞いたおばあさんは、怒るどころか「それは良いことをしましたね」と笑顔で迎えました。その夜遅く、外から「よいしょ、よいしょ」と掛け声が聞こえ、玄関の前にはお米やお餅、ごちそうがたくさん届けられていました。",
        ruby: "<ruby>家<rt>いえ</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>ったおじいさんの<ruby>話<rt>はなし</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いたおばあさんは、<ruby>怒<rt>おこ</rt></ruby>るどころか「それは<ruby>良<rt>よ</rt></ruby>いことをしましたね」と<ruby>笑顔<rt>えがお</rt></ruby>で<ruby>迎<rt>むか</rt></ruby>えました。その<ruby>夜遅<rt>よるおそ</rt></ruby>く、<ruby>外<rt>そと</rt></ruby>から「よいしょ、よいしょ」と<ruby>掛<rt>か</rt></ruby>け<ruby>声<rt>ごえ</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえ、<ruby>玄関<rt>げんかん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>にはお<ruby>米<rt>こめ</rt></ruby>やお<ruby>餅<rt>もち</rt></ruby>、ごちそうがたくさん<ruby>届<rt>とど</rt></ruby>けられていました。",
        en: "When the old woman heard the story, instead of getting angry, she welcomed him with a smile saying, 'What a wonderful thing you did.' Late that night, chanting voices were heard outside, and piles of rice, mochi, and feasts were left at their doorstep."
      }
    ],
    vocab: [
      { word: "大晦日（おおみそか）", meaning: "New Year's Eve (December 31)" },
      { word: "お地蔵様（おじぞうさま）", meaning: "Jizo (guardian deity statue on roadsides)" },
      { word: "〜どころか", meaning: "Far from ~ / on the contrary" },
      { word: "ごちそう", meaning: "Feast / delicious special meal" }
    ],
    discussionJa: [
      "おばあさんが怒らずに笑顔で迎えた場面について、どう感じましたか？",
      "あなたの国にも、このような「優しさや思いやり」をテーマにした有名な物語はありますか？",
      "日本の大晦日やお正月の過ごし方（お餅・おせち料理など）について聞いてみたいことはありますか？"
    ],
    discussionEn: [
      "How did you feel about the old woman welcoming him with a smile instead of getting angry?",
      "Are there famous folktales about selfless kindness in your country as well?",
      "Is there anything you would like to ask about how Japanese people spend New Year's Eve and New Year's Day?"
    ],
    teacherGuideJa: "海外の生徒さんには「お地蔵様（道端で旅人や子供を守る石像）」や「大晦日に餅を食べる日本の風習」を先生の言葉で補足してあげると、文化理解が深まります。",
    teacherGuideEn: "Explain what Jizo statues represent in Japan and share your own New Year's traditions."
  },
  {
    id: "story-warashibe",
    category: "story",
    categoryLabelJa: "📖 日本の昔話",
    categoryLabelEn: "Japanese Folktales",
    levelJa: "中級 / Intermediate",
    levelEn: "Intermediate (JLPT N3)",
    date: "名作 第2回",
    illustrationSvg: `<svg viewBox="0 0 240 120" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="120" rx="8" fill="#fefce8"/>
      <!-- わらしべ（稲わら） -->
      <path d="M35 85 L85 35" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="78" cy="42" rx="4" ry="8" transform="rotate(45 78 42)" fill="#ca8a04"/>
      <ellipse cx="68" cy="52" rx="4" ry="8" transform="rotate(45 68 52)" fill="#ca8a04"/>
      <!-- 矢印 -->
      <path d="M105 60 L135 60 M127 52 L135 60 L127 68" stroke="#f97316" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- みかん -->
      <circle cx="178" cy="64" r="24" fill="#f97316"/>
      <path d="M178 40 Q186 30 196 36 Q186 44 178 40 Z" fill="#16a34a"/>
    </svg>`,
    titleJa: "わらしべ長者（小さなご縁と助け合い）",
    titleRuby: "わらしべ<ruby>長者<rt>ちょうじゃ</rt></ruby>（<ruby>小<rt>ちい</rt></ruby>さなご<ruby>縁<rt>えん</rt></ruby>と<ruby>助<rt>たす</rt></ruby>け<ruby>合<rt>あ</rt></ruby>い）",
    titleEn: "The Straw Millionaire (Small Connections & Mutual Help)",
    summaryJa: "一本の「わら」から始まり、目の前の困っている人を助けながら物々交換を続けた結果、大きな幸せをつかむ日本の昔話です。",
    summaryEn: "A classic Japanese tale where a man starts with a single piece of straw and helps people along the way through kind exchanges, eventually finding great fortune.",
    sections: [
      {
        headingJa: "第一段：一本のわらしべとみかん",
        headingEn: "Part 1: A Piece of Straw and Tangerines",
        ja: "むかし、心優しいけれどお金のない若者がいました。お寺でお祈りをした帰り道、石につまずいて転んだとき、手に一本の「わらしべ（稲のわら）」をつかみました。若者がそのわらにアブを結びつけて歩いていると、泣いていた子供がそれを欲しがったため、若者は快くあげました。するとお母さんがお礼に「みかん」を三つくれました。",
        ruby: "むかし、<ruby>心優<rt>こころやさ</rt></ruby>しいけれどお金のない<ruby>若者<rt>わかもの</rt></ruby>がいました。お<ruby>寺<rt>てら</rt></ruby>でお<ruby>祈<rt>いの</rt></ruby>りをした<ruby>帰<rt>かえ</rt></ruby>り<ruby>道<rt>みち</rt></ruby>、<ruby>石<rt>いし</rt></ruby>につまずいて<ruby>転<rt>ころ</rt></ruby>んだとき、<ruby>手<rt>て</rt></ruby>に<ruby>一本<rt>いっぽん</rt></ruby>の「わらしべ（<ruby>稲<rt>いね</rt></ruby>のわら）」をつかみました。<ruby>若者<rt>わかもの</rt></ruby>がそのわらにアブを<ruby>結<rt>むす</rt></ruby>びつけて<ruby>歩<rt>ある</rt></ruby>いていると、<ruby>泣<rt>な</rt></ruby>いていた<ruby>子供<rt>こども</rt></ruby>がそれを<ruby>欲<rt>ほ</rt></ruby>しがったため、<ruby>若者<rt>わかもの</rt></ruby>は<ruby>快<rt>こころよ</rt></ruby>くあげました。するとお母さんがお<ruby>礼<rt>れい</rt></ruby>に「みかん」を<ruby>三<rt>みっ</rt></ruby>つくれました。",
        en: "Long ago, there was a kind-hearted but poor young man. On his way back from praying at a temple, he tripped and picked up a single piece of rice straw. When a crying child wanted the straw toy he made, he gladly gave it away, and the child's mother thanked him with three tangerines."
      },
      {
        headingJa: "第二段：目の前の人を助ける交換",
        headingEn: "Part 2: Helping Others Along the Road",
        ja: "さらに歩くと、喉が渇いて倒れそうな旅人に出会いました。若者は持っていたみかんを差し出し、旅人はとても元気になりました。お礼に旅人は立派な「反物（着物の布）」をくれました。その後も若者は、困っている侍に反物を譲って馬をもらい、最後には大きな屋敷と田んぼの持ち主「わらしべ長者」になりました。",
        ruby: "さらに<ruby>歩<rt>ある</rt></ruby>くと、<ruby>喉<rt>のど</rt></ruby>が<ruby>渇<rt>かわ</rt></ruby>いて<ruby>倒<rt>たお</rt></ruby>れそうな<ruby>旅人<rt>たびびと</rt></ruby>に<ruby>出会<rt>であ</rt></ruby>いました。<ruby>若者<rt>わかもの</rt></ruby>は<ruby>持<rt>も</rt></ruby>っていたみかんを<ruby>差<rt>さ</rt></ruby>し<ruby>出<rt>だ</rt></ruby>し、<ruby>旅人<rt>たびびと</rt></ruby>はとても<ruby>元気<rt>げんき</rt></ruby>になりました。お<ruby>礼<rt>れい</rt></ruby>に<ruby>旅人<rt>たびびと</rt></ruby>は<ruby>立派<rt>りっぱ</rt></ruby>な「<ruby>反物<rt>たんもの</rt></ruby>（<ruby>着物<rt>きもの</rt></ruby>の<ruby>布<rt>ぬの</rt></ruby>）」をくれました。その後も<ruby>若者<rt>わかもの</rt></ruby>は、<ruby>困<rt>こま</rt></ruby>っている<ruby>侍<rt>さむらい</rt></ruby>に<ruby>反物<rt>たんもの</rt></ruby>を<ruby>譲<rt>ゆず</rt></ruby>って<ruby>馬<rt>うま</rt></ruby>をもらい、<ruby>最後<rt>さいご</rt></ruby>には<ruby>大<rt>おお</rt></ruby>きな<ruby>屋敷<rt>やしき</rt></ruby>と<ruby>田<rt>た</rt></ruby>んぼの<ruby>持<rt>も</rt></ruby>ち<ruby>主<rt>ぬし</rt></ruby>「わらしべ<ruby>長者<rt>ちょうじゃ</rt></ruby>」になりました。",
        en: "Walking further, he met a traveler collapsing from thirst and offered his tangerines. Grateful, the traveler gave him fine kimono silk. Later, he gave the silk to a samurai in need in exchange for a horse, eventually becoming a wealthy landowner known as the Straw Millionaire."
      }
    ],
    vocab: [
      { word: "快く（こころよく）", meaning: "Willingly / gladly" },
      { word: "喉が渇く（のどがかわく）", meaning: "To feel thirsty" },
      { word: "反物（たんもの）", meaning: "Roll of cloth for making a kimono" },
      { word: "譲る（ゆずる）", meaning: "To hand over / give up to someone" }
    ],
    discussionJa: [
      "若者が成功した一番の理由は何だと思いますか？（運の良さ？それとも人への優しさ？）",
      "あなたがこれまでに出会った「小さな親切やご縁」のエピソードがあれば教えてください。"
    ],
    discussionEn: [
      "What do you think was the biggest reason for the young man's success—luck or kindness?",
      "Please share a story about a small act of kindness or lucky connection you have experienced."
    ],
    teacherGuideJa: "「情けは人の為ならず（人に親切にすると、巡り巡って自分にも良いことが返ってくる）」という日本のことわざを教えてあげると非常に喜ばれます。",
    teacherGuideEn: "Introduce the Japanese proverb 'Nasake wa hito no tame narazu' (Kindness to others eventually comes back to you)."
  },

  // ==========================================
  // カテゴリー③：日本のニュース記事（イラスト付き・2テーマ）
  // ==========================================
  {
    id: "news-2026-11",
    category: "news",
    categoryLabelJa: "📰 ニュース記事",
    categoryLabelEn: "News Articles",
    levelJa: "中級〜上級",
    levelEn: "Intermediate–Advanced",
    date: "2026/11/29 号",
    illustrationSvg: `<svg viewBox="0 0 240 120" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="120" rx="8" fill="#f0fdf4"/>
      <!-- スマホ本体 -->
      <rect x="65" y="16" width="54" height="88" rx="8" fill="#1e293b"/>
      <rect x="70" y="24" width="44" height="70" rx="3" fill="#fff"/>
      <circle cx="92" cy="58" r="14" fill="#22c55e"/>
      <path d="M86 58 L90 63 L99 53" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- 決済リーダー波紋 -->
      <path d="M135 45 Q148 60 135 75" stroke="#0284c7" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M145 38 Q163 60 145 82" stroke="#0284c7" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <rect x="165" y="42" width="32" height="36" rx="5" fill="#0284c7"/>
      <text x="181" y="65" font-size="14" font-weight="bold" fill="#fff" text-anchor="middle">¥</text>
    </svg>`,
    titleJa: "日本のキャッシュレス決済が急拡大、現金派のシニア世代も変化",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>のキャッシュレス<ruby>決済<rt>けっさい</rt></ruby>が<ruby>急拡大<rt>きゅうかくだい</rt></ruby>、<ruby>現金派<rt>げんきんは</rt></ruby>のシニア<ruby>世代<rt>せだい</rt></ruby>も<ruby>変化<rt>へんか</rt></ruby>",
    titleEn: "Cashless Payments Surge in Japan, Even Among Cash-Loving Seniors",
    summaryJa: "かつて「現金主義」と言われた日本でも、スマートフォン決済や交通系ICカードの利用が急速に広がっています。",
    summaryEn: "Even in Japan, once known as a cash-centric society, smartphone payments and transit IC cards are rapidly expanding.",
    sections: [
      {
        headingJa: "1. 買い物での支払いが大きく変化",
        headingEn: "1. Big Changes in Shopping Payments",
        ja: "日本のスーパーやコンビニでは、スマートフォンをかざして支払うキャッシュレス決済が当たり前になりました。政府の推進もあり、決済比率は40％を超えています。",
        ruby: "<ruby>日本<rt>にほん</rt></ruby>のスーパーやコンビニでは、スマートフォンをかざして<ruby>支払<rt>しはら</rt></ruby>うキャッシュレス<ruby>決済<rt>けっさい</rt></ruby>が<ruby>当<rt>あ</rt></ruby>たり<ruby>前<rt>まえ</rt></ruby>になりました。<ruby>政府<rt>せいふ</rt></ruby>の<ruby>推進<rt>すいしん</rt></ruby>もあり、<ruby>決済比率<rt>けっさいひりつ</rt></ruby>は40％を<ruby>超<rt>こ</rt></ruby>えています。",
        en: "At supermarkets and convenience stores in Japan, cashless payments by tapping a smartphone have become commonplace. Backed by government initiatives, the cashless ratio has exceeded 40%."
      },
      {
        headingJa: "2. シニア世代の新しいチャレンジ",
        headingEn: "2. New Challenges for the Senior Generation",
        ja: "最初は「使い方が難しい」と敬遠していた60代・70代のシニア世代も、家族に教わりながらポイント還元を楽しんで利用する人が増えています。一方で、災害時の停電に備えて少額の現金を持ち歩く知恵も大切にされています。",
        ruby: "<ruby>最初<rt>さいしょ</rt></ruby>は「<ruby>使<rt>つか</rt></ruby>い<ruby>方<rt>かた</rt></ruby>が<ruby>難<rt>むずか</rt></ruby>しい」と<ruby>敬遠<rt>けいえん</rt></ruby>していた60<ruby>代<rt>だい</rt></ruby>・70<ruby>代<rt>だい</rt></ruby>のシニア<ruby>世代<rt>せだい</rt></ruby>も、<ruby>家族<rt>かぞく</rt></ruby>に<ruby>教<rt>おそ</rt></ruby>わりながらポイント<ruby>還元<rt>かんげん</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しんで<ruby>利用<rt>りよう</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えています。<ruby>一方<rt>いっぽう</rt></ruby>で、<ruby>災害時<rt>さいがいじ</rt></ruby>の<ruby>停電<rt>ていでん</rt></ruby>に<ruby>備<rt>そな</rt></ruby>えて<ruby>少額<rt>しょうがく</rt></ruby>の<ruby>現金<rt>げんきん</rt></ruby>を<ruby>持<rt>も</rt></ruby>ち<ruby>歩<rt>ある</rt></ruby>く<ruby>知恵<rt>ちえ</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>にされています。",
        en: "Many seniors in their 60s and 70s, who initially hesitated thinking it was too difficult, are now learning from their families and enjoying reward points. Meanwhile, the wisdom of carrying a small amount of cash for power outages during disasters is still valued."
      }
    ],
    vocab: [
      { word: "急拡大（きゅうかくだい）", meaning: "Rapid expansion / surge" },
      { word: "当たり前（あたりまえ）", meaning: "Natural / commonplace / standard" },
      { word: "敬遠する（けいえんする）", meaning: "To shy away from / avoid" },
      { word: "停電に備える（ていでんにそなえる）", meaning: "To prepare for a power outage" }
    ],
    discussionJa: [
      "あなたの国では、現金とキャッシュレス決済のどちらがよく使われていますか？",
      "先生は普段、スーパーやカフェでどの支払い方法を使っていますか？",
      "日本で買い物をしていて驚いたことや便利だと思ったことはありますか？"
    ],
    discussionEn: [
      "In your country, which is used more often: cash or cashless payments?",
      "Which payment method do you (the teacher) usually use at supermarkets or cafes?",
      "Have you ever been surprised or impressed by anything while shopping in Japan?"
    ],
    teacherGuideJa: "まずは生徒と1段落ずつ交互に音読しましょう。その後、先生が実際に使っているお財布やICカード（Suica等）のエピソードを交えて話すと会話が大きく盛り上がります。",
    teacherGuideEn: "Take turns reading each paragraph aloud, then share your own experience using IC cards or cash in Japan."
  },
  {
    id: "news-2026-10",
    category: "news",
    categoryLabelJa: "📰 ニュース記事",
    categoryLabelEn: "News Articles",
    levelJa: "中級 / Intermediate",
    levelEn: "Intermediate (JLPT N3–N2)",
    date: "2026/11/15 号",
    illustrationSvg: `<svg viewBox="0 0 240 120" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="120" rx="8" fill="#eff6ff"/>
      <!-- 富士山 -->
      <polygon points="175,20 125,85 225,85" fill="#3b82f6"/>
      <polygon points="175,20 158,42 168,38 175,44 182,38 192,42" fill="#fff"/>
      <!-- 新幹線 -->
      <path d="M15 82 L135 82 Q165 82 175 72 Q155 62 125 62 L15 62 Z" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <path d="M15 74 L168 74" stroke="#0284c7" stroke-width="4"/>
      <rect x="35" y="65" width="14" height="6" rx="1.5" fill="#38bdf8"/>
      <rect x="58" y="65" width="14" height="6" rx="1.5" fill="#38bdf8"/>
      <rect x="81" y="65" width="14" height="6" rx="1.5" fill="#38bdf8"/>
      <rect x="104" y="65" width="14" height="6" rx="1.5" fill="#38bdf8"/>
      <line x1="0" y1="86" x2="240" y2="86" stroke="#64748b" stroke-width="3"/>
    </svg>`,
    titleJa: "日本の新幹線が開業60周年超、世界に誇る定時運行と清掃技術",
    titleRuby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>新幹線<rt>しんかんせん</rt></ruby>が<ruby>開業<rt>かいぎょう</rt></ruby>60<ruby>周年超<rt>しゅうねんちょう</rt></ruby>、<ruby>世界<rt>せかい</rt></ruby>に<ruby>誇<rt>ほこ</rt></ruby>る<ruby>定時運行<rt>ていじうんこう</rt></ruby>と<ruby>清掃技術<rt>せいそうぎじゅつ</rt></ruby>",
    titleEn: "Japan's Shinkansen Celebrates Over 60 Years of Punctuality & Cleaning Excellence",
    summaryJa: "1964年の東京オリンピックに合わせて開業した東海道新幹線は、高い安全性とわずか7分間の清掃技術で世界中から注目されています。",
    summaryEn: "Opened for the 1964 Tokyo Olympics, the Tokaido Shinkansen is admired worldwide for its safety and famous 7-minute cleaning routine.",
    sections: [
      {
        headingJa: "1. 平均遅延時間はわずか1分未満",
        headingEn: "1. Average Delay Under One Minute",
        ja: "日本の新幹線は、1日に何百本も運行していながら、年間を通じた平均遅延時間が1分未満という驚異的な正確さを誇ります。開業以来、乗客の死亡事故ゼロという安全記録も続けています。",
        ruby: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>新幹線<rt>しんかんせん</rt></ruby>は、1<ruby>日<rt>にち</rt></ruby>に<ruby>何百本<rt>なんびゃっぽん</rt></ruby>も<ruby>運行<rt>うんこう</rt></ruby>していながら、<ruby>年間<rt>ねんかん</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じた<ruby>平均遅延時間<rt>へいきんちえんじかん</rt></ruby>が1<ruby>分未満<rt>ふんみまん</rt></ruby>という<ruby>驚異的<rt>きょういてき</rt></ruby>な<ruby>正確<rt>せいかく</rt></ruby>さを<ruby>誇<rt>ほこ</rt></ruby>ります。<ruby>開業以来<rt>かいぎょういらい</rt></ruby>、<ruby>乗客<rt>じょうきゃく</rt></ruby>の<ruby>死亡事故<rt>しぼうじこ</rt></ruby>ゼロという<ruby>安全記録<rt>あんぜんきろく</rt></ruby>も<ruby>続<rt>つづ</rt></ruby>けています。",
        en: "Despite operating hundreds of trains daily, Japan's Shinkansen boasts an astonishing average annual delay of under one minute, maintaining a zero-passenger-fatality safety record since its opening."
      },
      {
        headingJa: "2. 世界のビジネススクールが注目する「7分間の奇跡」",
        headingEn: "2. The '7-Minute Miracle' Studied by Business Schools",
        ja: "東京駅に到着した新幹線が折り返し出発するまでのわずかな時間で、専門スタッフが全車両の座席転換と清掃を完璧に仕上げます。このチームワークは海外の大学でも研究対象になっています。",
        ruby: "<ruby>東京駅<rt>とうきょうえき</rt></ruby>に<ruby>到着<rt>とうちゃく</rt></ruby>した<ruby>新幹線<rt>しんかんせん</rt></ruby>が<ruby>折<rt>お</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>し<ruby>出発<rt>しゅっぱつ</rt></ruby>するまでのわずかな<ruby>時間<rt>じかん</rt></ruby>で、<ruby>専門<rt>せんもん</rt></ruby>スタッフが<ruby>全車両<rt>ぜんしゃりょう</rt></ruby>の<ruby>座席転換<rt>ざせきてんかん</rt></ruby>と<ruby>清掃<rt>せいそう</rt></ruby>を<ruby>完璧<rt>かんぺき</rt></ruby>に<ruby>仕上<rt>しあ</rt></ruby>げます。このチームワークは<ruby>海外<rt>かいがい</rt></ruby>の<ruby>大学<rt>だいがく</rt></ruby>でも<ruby>研究対象<rt>けんきゅうたいしょう</rt></ruby>になっています。",
        en: "During the brief turnaround at Tokyo Station, specialized staff perfectly clean all cars and rotate every seat in just seven minutes. This teamwork is even studied at business schools abroad."
      }
    ],
    vocab: [
      { word: "定時運行（ていじうんこう）", meaning: "Punctual / on-time operation" },
      { word: "〜未満（〜みまん）", meaning: "Less than ~ / under ~" },
      { word: "折り返し（おりかえし）", meaning: "Turnaround / return trip" },
      { word: "駅弁（えきべん）", meaning: "Train station boxed lunch (bento)" }
    ],
    discussionJa: [
      "あなたは日本の新幹線に乗ったことがありますか？どこへ行きましたか？",
      "新幹線の中で食べる「駅弁」や、車窓から見る富士山について話しましょう！",
      "あなたの国の鉄道や交通機関と比べて、日本の電車はどう感じますか？"
    ],
    discussionEn: [
      "Have you ever ridden the Japanese Shinkansen? Where did you go?",
      "Let's talk about 'Ekiben' (train bento boxes) and seeing Mt. Fuji from the window!",
      "How do Japanese trains compare to railways and public transit in your country?"
    ],
    teacherGuideJa: "先生の出張や旅行での新幹線の思い出、おすすめの「駅弁」の話などを交えると、生徒さんの日本旅行へのワクワク感が高まります。",
    teacherGuideEn: "Share your memories of Shinkansen trips and your favorite 'Ekiben' boxed lunches!"
  }
];
