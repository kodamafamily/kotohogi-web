// KOTOHOGI デジタル教材データベース
// ※新しいニュース記事や物語を追加する際は、この配列の先頭にデータを追加するだけで自動反映されます。

const KOTOHOGI_MATERIALS = [
  // ==========================================
  // カテゴリー③：定期的に発行するニュース記事
  // ==========================================
  {
    id: "news-2026-11",
    category: "news",
    categoryLabel: "📰 日本のニュース記事",
    level: "中級〜上級 / Intermediate–Advanced",
    date: "2026/11/29 号",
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
    teacherGuide: "【指導のポイント】まずは生徒と1段落ずつ交互に音読しましょう。その後、先生が実際に使っているお財布やICカード（Suica等）のエピソードを交えて話すと会話が大きく盛り上がります。"
  },

  // ==========================================
  // カテゴリー②：海外の価値観にも合う日本の昔話
  // ==========================================
  {
    id: "story-kasakojizo",
    category: "story",
    categoryLabel: "📖 日本の昔話・物語",
    level: "初級後半〜中級 / Upper-Beginner–Intermediate",
    date: "名作シリーズ 第1回",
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
        ruby: "しかし、<ruby>雪<rt>ゆき</rt></ruby>が<ruby>激<rt>はげ</rt></ruby>しく<ruby>降<rt>ふ</rt></ruby>り、<ruby>笠<rt>かさ</rt></ruby>はひとつも<ruby>売<rt>う</rt></ruby>れませんでした。<ruby>帰<rt>かえ</rt></ruby>り<ruby>道<rt>みち</rt></ruby>、おじいさんは<ruby>雪<rt>ゆき</rt></ruby>をかぶって<ruby>寒<rt>さむ</rt></ruby>そうに<ruby>立<rt>た</rt></ruby>っている<ruby>六体<rt>ろくたい</rt></ruby>のお<ruby>地蔵様<rt>じぞうさま</rt></ruby>を<ruby>見<rt>み</rt></ruby>つけました。「ああ、お<ruby>地蔵様<rt>じぞうさま</rt></ruby>もさぞ<ruby>寒<rt>さむ</rt></ruby>かろう」。おじいさんは<ruby>売<rt>う</rt></ruby>れ<ruby>残<rt>のこ</rt></ruby>った<ruby>五<rt>いつ</rt></ruby>つの<ruby>笠<rt>かさ</rt></ruby>と、<ruby>自分<rt>じぶん</rt></ruby>がかぶっていた<ruby>手<rt>て</rt></ruby>ぬぐいを、<ruby>六体<rt>ろくたい</rt></ruby>のお<ruby>地蔵様<rt>じぞうさま</rt></ruby>の<ruby>頭<rt>あたま</rt></ruby>に<ruby>優<rt>やさ</rt></ruby>しくかぶせてあげました。",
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
    teacherGuide: "【指導のポイント】海外の生徒さんには「お地蔵様（道端で旅人や子供を守る石像）」や「大晦日に餅を食べる日本の風習」を先生の言葉で補足してあげると、文化理解が深まります。"
  },

  // ==========================================
  // カテゴリー①：簡単な文法を学べる教科書スタイル
  // ==========================================
  {
    id: "grammar-experience",
    category: "grammar",
    categoryLabel: "📘 基礎・日常文法テキスト",
    level: "初級 / Beginner (JLPT N5–N4)",
    date: "文法ユニット 01",
    titleJa: "「〜たことがあります」を使って経験や趣味を話そう",
    titleRuby: "「〜たことがあります」を<ruby>使<rt>つか</rt></ruby>って<ruby>経験<rt>けいけん</rt></ruby>や<ruby>趣味<rt>しゅみ</rt></ruby>を<ruby>話<rt>はな</rt></ruby>そう",
    titleEn: "Talking About Experiences Using '~ta koto ga arimasu'",
    summaryJa: "これまでの人生で経験したことや、行ったことがある場所について質問したり答えたりする基本文法を学びます。",
    summaryEn: "Learn the essential grammar pattern to ask and talk about past life experiences and places you have visited.",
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
    teacherGuide: "【指導のポイント】会話練習では、生徒さんに「先生は海外に住んだことがありますか？」「先生はアニメを見たことがありますか？」など自由に質問してもらい、先生の実際の人生経験を楽しくお話しください！"
  }
];
