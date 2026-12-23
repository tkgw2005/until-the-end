/* VOICES：人物の言葉（2026-12-02 調べ、29人・45件）。status：一次＝本人の文章・投稿・書き起こしで確認／二次＝信頼できる報道で逐語を確認。
   ctx は発言の文脈のメモで、引用文ではない。写真は Wikimedia Commons（imgLic）か本人・組織のサイト（試作のみ、要確認） */
// VOICES data for the countdown site. Generated 2026-12-02. status: 一次=原典で確認 / 二次=信頼できる報道で逐語確認 / 要約=言い換えのみ
// ctx (optional) = 発言の文脈メモ（引用ではない）
const VOICES=[
 {
  "id": "altman",
  "nm": "サム・アルトマン",
  "en": "Sam Altman",
  "cat": "lab",
  "org": "OpenAI CEO",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Meeting_with_Masayoshi_Son_and_Sam_Altman_%28February_3%2C_2025%29_%283x4_cropped_on_Altman%29.jpg/330px-Meeting_with_Masayoshi_Son_and_Sam_Altman_%28February_3%2C_2025%29_%283x4_cropped_on_Altman%29.jpg",
  "imgLic": "CC BY 4.0（首相官邸）",
  "bio": "ChatGPTを作ったOpenAIのCEO。2025年には「AGIの作り方はもうわかった」と書き、目標を超知能に移した。",
  "tgt": 2026,
  "tl": "2026年に新発見、2027年にロボット",
  "quotes": [
   {
    "orig": "We are past the event horizon; the takeoff has started.",
    "ja": "私たちはもう事象の地平線を越えた。離陸は始まっている。",
    "date": "2025-06-10",
    "src": "https://blog.samaltman.com/the-gentle-singularity",
    "srcName": "ブログ「The Gentle Singularity」",
    "status": "一次"
   },
   {
    "orig": "2026 will likely see the arrival of systems that can figure out novel insights. 2027 may see the arrival of robots that can do tasks in the real world.",
    "ja": "2026年には、新しい発見ができるシステムが現れるだろう。2027年には、現実の世界で仕事をこなすロボットが現れるかもしれない。",
    "date": "2025-06-10",
    "src": "https://blog.samaltman.com/the-gentle-singularity",
    "srcName": "ブログ「The Gentle Singularity」",
    "status": "一次"
   }
  ]
 },
 {
  "id": "amodei",
  "nm": "ダリオ・アモデイ",
  "en": "Dario Amodei",
  "cat": "lab",
  "org": "Anthropic CEO",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Dario_Amodei_at_TechCrunch_Disrupt_2023_01_%28cropped%29.jpg/330px-Dario_Amodei_at_TechCrunch_Disrupt_2023_01_%28cropped%29.jpg",
  "imgLic": "CC BY 2.0（TechCrunch）",
  "bio": "Claudeを作るAnthropicの共同創業者でCEO。元OpenAIの研究担当副社長。2026年には、AIが次のAIを作る「再帰的な自己改良」が始まったと書き、開発のペースを落とす法律を求めている。",
  "tgt": 2027,
  "tl": "2027年ごろ（1〜2年以内）",
  "quotes": [
   {
    "orig": "since roughly this summer, AI has been advancing drastically faster, driven primarily by AI’s growing ability to build the next generation of AI. This dynamic is called recursive self-improvement, and it is starting to happen across the industry, including at Anthropic",
    "ja": "今年の夏ごろから、AIの進歩は劇的に速くなった。主な要因は、AIが次世代のAIを作る力を伸ばしていることだ。これは再帰的な自己改良と呼ばれ、Anthropicを含む業界全体で起き始めている。",
    "date": "2026-09",
    "src": "https://www.darioamodei.com/post/we-must-pace-the-frontier",
    "srcName": "エッセイ「We Must Pace the Frontier」",
    "status": "一次"
   },
   {
    "orig": "As I wrote in Machines of Loving Grace, powerful AI could be as little as 1–2 years away, although it could also be considerably further out.",
    "ja": "以前にも書いたとおり、強力なAIはわずか1〜2年先かもしれない。ただし、もっとずっと先になる可能性もある。",
    "date": "2026-01",
    "src": "https://www.darioamodei.com/essay/the-adolescence-of-technology",
    "srcName": "エッセイ「The Adolescence of Technology」",
    "status": "一次"
   }
  ]
 },
 {
  "id": "hassabis",
  "nm": "デミス・ハサビス",
  "en": "Demis Hassabis",
  "cat": "lab",
  "org": "Google DeepMind CEO",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Demis_Hassabis%2C_2024_Nobel_Prize_Laureate_in_Chemistry_7_%28cropped%29.jpg/330px-Demis_Hassabis%2C_2024_Nobel_Prize_Laureate_in_Chemistry_7_%28cropped%29.jpg",
  "imgLic": "CC BY-SA 4.0（John Sears）",
  "bio": "Google DeepMindの共同創業者でCEO。囲碁のAlphaGoや、タンパク質の形を当てるAlphaFoldを率いた。2024年にノーベル化学賞を受賞した。",
  "tgt": 2030,
  "tl": "2030年ごろ（前後1年）",
  "quotes": [
   {
    "orig": "I've been saying, recently, around 2030, plus or minus a year, I think is a reasonable estimate, from what I'm seeing now,",
    "ja": "いま見えている状況からすると、2030年ごろ、前後1年というのが妥当な見積もりだと最近話している。",
    "date": "2026-05",
    "src": "https://www.digit.in/news/general/google-deepmind-ceo-says-agi-may-arrive-by-2030-calls-current-ai-agents-a-practice-run.html",
    "srcName": "digit.in（Axiosのインタビューを引用。Axios本体は取得できず）",
    "status": "二次",
    "ctx": "AGIがいつ来るかを聞かれて。Google I/O 2026の会場で。"
   }
  ]
 },
 {
  "id": "zuckerberg",
  "nm": "マーク・ザッカーバーグ",
  "en": "Mark Zuckerberg",
  "cat": "lab",
  "org": "Meta CEO",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/P20260929DT-1655_%2855561811540%29_%28cropped_2%29.jpg/330px-P20260929DT-1655_%2855561811540%29_%28cropped_2%29.jpg",
  "imgLic": "Public domain（The White House）",
  "bio": "FacebookとMetaの創業者でCEO。2025年に「Meta Superintelligence Labs」を作り、超知能の開発に大きく投資している。",
  "tgt": null,
  "tl": "「超知能は視野に入った」",
  "quotes": [
   {
    "orig": "Over the last few months we have begun to see glimpses of our AI systems improving themselves. The improvement is slow for now, but undeniable. Developing superintelligence is now in sight.",
    "ja": "この数か月、私たちのAIが自らを改良する兆しが見え始めた。今はまだゆっくりだが、否定できない。超知能の開発は、もう視野に入っている。",
    "date": "2025-07-30",
    "src": "https://www.meta.com/superintelligence/",
    "srcName": "書簡「Personal Superintelligence」",
    "status": "一次"
   }
  ]
 },
 {
  "id": "wang",
  "nm": "アレクサンダー・ワン",
  "en": "Alexandr Wang",
  "cat": "lab",
  "org": "Meta 最高AI責任者",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Alexandr_Wang%2C_Chief_A.I._Officer%2C_Meta.jpg/330px-Alexandr_Wang%2C_Chief_A.I._Officer%2C_Meta.jpg",
  "imgLic": "CC BY-SA 4.0（Meta Platforms, Inc.）",
  "bio": "AIの学習データ会社Scale AIを19歳で創業。2025年からMetaの最高AI責任者として超知能の研究所を率いる。2026年11月、「超知能は到来しつつある」と題した長文をXに投稿した。",
  "tgt": null,
  "tl": "「この1年」が分かれ目",
  "quotes": [
   {
    "orig": "Superintelligence is arriving. How humanity acts over the next year will have great consequence on what future world we live in.",
    "ja": "超知能は到来しつつある。この先1年の人類の行動が、私たちがどんな未来に住むかを大きく左右する。",
    "date": "2026-11-22",
    "src": "https://x.com/alexandr_wang/status/2124636606959345776",
    "srcName": "Xの記事「Superintelligence is Arriving」",
    "status": "一次"
   },
   {
    "orig": "It is hard to imagine a world where humanity can maintain control over fully unconstrained recursive self-improvement.",
    "ja": "まったく制限のない再帰的な自己改良を、人類が制御し続けられる世界は想像しにくい。",
    "date": "2026-11-22",
    "src": "https://x.com/alexandr_wang/status/2124636606959345776",
    "srcName": "Xの記事「Superintelligence is Arriving」",
    "status": "一次"
   }
  ]
 },
 {
  "id": "musk",
  "nm": "イーロン・マスク",
  "en": "Elon Musk",
  "cat": "lab",
  "org": "SpaceX・Tesla CEO（xAIはSpaceXに統合）",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Elon_Musk_-_54820081119_%283x4_cropped%2C_Rule_of_thirds%29.jpg/330px-Elon_Musk_-_54820081119_%283x4_cropped%2C_Rule_of_thirds%29.jpg",
  "imgLic": "CC BY-SA 4.0（Gage Skidmore）",
  "bio": "Tesla、SpaceXのCEO。OpenAIの共同創業者の一人で、2023年にAI会社xAIを作った。xAIは2026年にSpaceXに買収された。",
  "tgt": 2027,
  "tl": "2027年までに人間超え、2030〜31年に全人類超え",
  "quotes": [
   {
    "orig": "I think we might have AI that is smarter than any human by the end of this year. And I would say no later than next year.",
    "ja": "今年の終わりまでに、どんな人間よりも賢いAIができるかもしれない。遅くとも来年には。",
    "date": "2026-01-22",
    "src": "https://singjupost.com/conversation-with-elon-musk-wef-2026-transcript/",
    "srcName": "ダボス会議（世界経済フォーラム）での対談の書き起こし（singjupost.com）",
    "status": "二次"
   },
   {
    "orig": "And then probably by 2030 or 2031, call it five years from now, AI will be smarter than all of humanity collectively.",
    "ja": "そしておそらく2030年か2031年、つまり5年後には、AIは人類全体を合わせたよりも賢くなる。",
    "date": "2026-01-22",
    "src": "https://singjupost.com/conversation-with-elon-musk-wef-2026-transcript/",
    "srcName": "ダボス会議（世界経済フォーラム）での対談の書き起こし（singjupost.com）",
    "status": "二次"
   }
  ]
 },
 {
  "id": "huang",
  "nm": "ジェンスン・フアン",
  "en": "Jensen Huang",
  "cat": "lab",
  "org": "NVIDIA 創業者・CEO",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Jensen_Huang_Stanford_2026-04-30_010_%28cropped%29.jpg/330px-Jensen_Huang_Stanford_2026-04-30_010_%28cropped%29.jpg",
  "imgLic": "CC BY-SA 4.0（Anderseidesvik）",
  "bio": "AIの計算に使う半導体（GPU）で世界最大手のNVIDIAを創業し、率いてきた。ゴールドラッシュに例えて、AIブームを支える「つるはし売り」とも呼ばれる。",
  "tgt": 2026,
  "tl": "「AGIはもう来た」",
  "quotes": [
   {
    "orig": "I think it’s now. I think we’ve achieved AGI.",
    "ja": "今だと思う。AGIはもう実現したと思う。",
    "date": "2026-03",
    "src": "https://lexfridman.com/jensen-huang-transcript/",
    "srcName": "Lex Fridman Podcast #494 公式書き起こし",
    "status": "一次",
    "ctx": "「10億ドル超の会社を立ち上げ、育てて経営できるAI」まで何年かと聞かれて。"
   }
  ]
 },
 {
  "id": "suleyman",
  "nm": "ムスタファ・スレイマン",
  "en": "Mustafa Suleyman",
  "cat": "lab",
  "org": "Microsoft AI CEO",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Mustafa_Suleyman_photo_%28cropped%29.jpg/330px-Mustafa_Suleyman_photo_%28cropped%29.jpg",
  "imgLic": "CC BY-SA 4.0（Christopher Wilson）",
  "bio": "DeepMindの共同創業者。今はMicrosoftのAI部門のCEO。「人間に仕える超知能」を掲げ、AIを閉じ込めて制御し続ける必要を説く。",
  "tgt": 2027,
  "tl": "12〜18か月で多くの仕事が人間並み（〜2027年）",
  "quotes": [
   {
    "orig": "With the arrival of thinking and reasoning models, we’ve crossed an inflection point on the journey towards superintelligence.",
    "ja": "思考し推論するモデルが現れたことで、超知能への道のりは転換点を越えた。",
    "date": "2025-11-06",
    "src": "https://microsoft.ai/news/towards-humanist-superintelligence/",
    "srcName": "Microsoft AI ブログ「Towards Humanist Superintelligence」",
    "status": "一次"
   },
   {
    "orig": "I think we’re going to have a human-level performance on most, if not all, professional tasks.",
    "ja": "すべてとは言わないまでも、ほとんどの専門職の仕事で、人間並みの性能に達すると思う。",
    "date": "2026-02",
    "src": "https://www.techradar.com/pro/i-think-were-going-to-have-a-human-level-performance-on-most-if-not-all-professional-tasks-microsoft-ai-chief-thinks-ai-will-replace-most-white-collar-work-in-the-12-to-18-months-so-is-this-the-end-for-human-workers",
    "srcName": "TechRadar（フィナンシャル・タイムズの対談動画を引用）",
    "status": "二次",
    "ctx": "この先12〜18か月の見通しとして語った（記事による）。"
   }
  ]
 },
 {
  "id": "sutskever",
  "nm": "イリヤ・サツケバー",
  "en": "Ilya Sutskever",
  "cat": "lab",
  "org": "Safe Superintelligence（SSI）共同創業者",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Ilya_Sutskever_and_Sam_Altman_in_TAU_%28cropped%29.jpg/330px-Ilya_Sutskever_and_Sam_Altman_in_TAU_%28cropped%29.jpg",
  "imgLic": "CC BY-SA 4.0（Eladkarmel）",
  "bio": "深層学習を広めたAlexNetの共著者で、OpenAIの共同創業者・元チーフサイエンティスト。2024年に「安全な超知能」だけを作る会社SSIを立ち上げた。",
  "tgt": 2030,
  "tl": "5〜20年後（2030〜2045年）",
  "quotes": [
   {
    "orig": "I think like 5 to 20.",
    "ja": "5年から20年くらいだと思う。",
    "date": "2025-11-25",
    "src": "https://www.dwarkesh.com/p/ilya-sutskever-2",
    "srcName": "Dwarkesh Podcast 公式書き起こし",
    "status": "一次",
    "ctx": "「人間のように学び、その結果として人間を超えるシステム」はいつかと聞かれて。聞き手が「5〜20年？」と確認し、本人は「そう」と答えた。"
   }
  ]
 },
 {
  "id": "son",
  "nm": "孫正義",
  "en": "Masayoshi Son",
  "cat": "lab",
  "org": "ソフトバンクグループ 会長兼社長",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Masayoshi_Son_%28P066533-522034%2C_cropped%29.jpg/330px-Masayoshi_Son_%28P066533-522034%2C_cropped%29.jpg",
  "imgLic": "CC BY 4.0（European Communities, 2025）",
  "bio": "ソフトバンクグループの創業者。「人類の1万倍賢いASI（人工超知能）を実現する」ことを会社の使命に掲げ、OpenAIなどに巨額を投じている。",
  "tgt": 2034,
  "tl": "2034年ごろ（10年以内にASI）",
  "quotes": [
   {
    "orig": "10年以内にASIが来ると信じている",
    "ja": "10年以内にASI（人工超知能）が来ると信じている。",
    "date": "2024-06-21",
    "src": "https://k-tai.watch.impress.co.jp/docs/news/1602335.html",
    "srcName": "ケータイWatch（第44回定時株主総会の報道）",
    "status": "二次"
   },
   {
    "orig": "どの天才よりも1万倍賢いレベルの物がASI。",
    "ja": "どの天才よりも1万倍賢いレベルの物がASI。",
    "date": "2024-06-21",
    "src": "https://k-tai.watch.impress.co.jp/docs/news/1602335.html",
    "srcName": "ケータイWatch（第44回定時株主総会の報道）",
    "status": "二次"
   }
  ]
 },
 {
  "id": "legg",
  "nm": "シェーン・レッグ",
  "en": "Shane Legg",
  "cat": "lab",
  "org": "Google DeepMind 共同創業者・チーフAGIサイエンティスト",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Shane_Legg.jpg/330px-Shane_Legg.jpg",
  "imgLic": "CC BY-SA 4.0（Libor.burian）",
  "bio": "DeepMindの共同創業者。「AGI（汎用人工知能）」という言葉を広めた一人。2009年ごろから「2028年に50%」という予測を変えていない。",
  "tgt": 2028,
  "tl": "2028年に50%",
  "quotes": [
   {
    "orig": "And so, yeah, I think there's a 50% chance that we have AGI by 2028.",
    "ja": "そう、2028年までにAGIが実現する確率は50%だと思う。",
    "date": "2023-10-26",
    "src": "https://www.dwarkesh.com/p/shane-legg",
    "srcName": "Dwarkesh Podcast 公式書き起こし",
    "status": "一次"
   }
  ]
 },
 {
  "id": "tan",
  "nm": "ローレン・タン",
  "en": "Lauren Tan",
  "cat": "lab",
  "org": "SpaceX Super Intelligence（旧xAI）エンジニア／Grok Bot",
  "img": "https://cdn.sessionize.com/image/d517-400o400o1-Twxj3zcKrybd6Z6RjRsKHN.jpg",
  "imgLic": "出典・ライセンス未確認（本人・組織のサイトの写真。試作のみ）",
  "bio": "ネット上の名前は「poteto」。Netflix、MetaのReactコンパイラ、Cursorを経て、SpaceX（旧xAI）でAIエージェント「Grok Bot」の中心メンバーとして働く。エージェントを使い、1か月に約3,000件のコード変更を本番に反映したと語った。",
  "tgt": null,
  "tl": "期日は示していない",
  "quotes": [
   {
    "orig": "with agents, anyone can now be a coding machine.",
    "ja": "エージェントがあれば、今は誰でも「コーディングマシン」になれる。",
    "date": "2026-11-14",
    "src": "https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine",
    "srcName": "AI Engineer Code 2026 講演「All Code Is Slop (Except Mine)」（動画の自動書き起こし）",
    "status": "一次"
   },
   {
    "orig": "And most product code that we land no longer really requires deep human review.",
    "ja": "私たちが出す製品のコードのほとんどは、もう人間が深く見直す必要がない。",
    "date": "2026-11-14",
    "src": "https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine",
    "srcName": "AI Engineer Code 2026 講演「All Code Is Slop (Except Mine)」（動画の自動書き起こし）",
    "status": "一次"
   }
  ]
 },
 {
  "id": "hinton",
  "nm": "ジェフリー・ヒントン",
  "en": "Geoffrey Hinton",
  "cat": "research",
  "org": "トロント大学 名誉教授",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Geoffrey_Hinton_in_2026.jpg/330px-Geoffrey_Hinton_in_2026.jpg",
  "imgLic": "CC BY-SA 4.0（Cmichel67）",
  "bio": "深層学習の基礎を築き「AIのゴッドファーザー」と呼ばれる。2024年にノーベル物理学賞を受賞。2023年にGoogleを辞め、AIの危険を自由に話すようになった。",
  "tgt": null,
  "tl": "乗っ取りの確率10〜20%",
  "quotes": [
   {
    "orig": "There is also a longer term existential threat that will arise when we create digital beings that are more intelligent than ourselves. We have no idea whether we can stay in control.",
    "ja": "長い目で見れば、人類の存続にかかわる脅威もある。私たちより賢いデジタルな存在を作ったときに生まれる脅威だ。私たちが制御し続けられるのか、まったくわからない。",
    "date": "2024-12-10",
    "src": "https://www.nobelprize.org/prizes/physics/2024/hinton/speech/",
    "srcName": "ノーベル賞晩餐会スピーチ",
    "status": "一次"
   },
   {
    "orig": "…it's sort of 10% to 20% chance that these things will take over",
    "ja": "…こうしたAIに乗っ取られる確率は、だいたい10%から20%だ。",
    "date": "2025-04",
    "src": "https://fortune.com/article/geoffrey-hinton-ai-godfather-tiger-cub/",
    "srcName": "Fortune（CBS Newsのインタビューを引用）",
    "status": "二次",
    "ctx": "本人は「当て推量」とも言っている。"
   }
  ]
 },
 {
  "id": "bengio",
  "nm": "ヨシュア・ベンジオ",
  "en": "Yoshua Bengio",
  "cat": "research",
  "org": "モントリオール大学 教授／LawZero 創設者",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/ICLR_2025_-_Yoshua_Bengio_02.jpg/330px-ICLR_2025_-_Yoshua_Bengio_02.jpg",
  "imgLic": "CC BY-SA 4.0（Xuthoria）",
  "bio": "深層学習の開拓者の一人で、2018年のチューリング賞受賞者。世界の科学者による「国際AI安全性報告書」の議長を務め、2026年には国連安全保障理事会で演説した。",
  "tgt": null,
  "tl": "数年〜10年（多くの研究者の見積もり）",
  "quotes": [
   {
    "orig": "The dangers are real and imminent.",
    "ja": "危険は本物で、差し迫っている。",
    "date": "2026-09-23",
    "src": "https://yoshuabengio.org/en/blog/professor-yoshua-bengios-speech-un-security-council",
    "srcName": "国連安全保障理事会での演説（本人サイト）",
    "status": "一次"
   },
   {
    "orig": "many leading researchers now estimate the timeline to AGI could be as short as a few years or a decade.",
    "ja": "今では多くの一流の研究者が、AGIまでの時間はわずか数年か10年ほどかもしれないと見積もっている。",
    "date": "2024-10-30",
    "src": "https://yoshuabengio.org/en/blog/implications-artificial-general-intelligence-national-and-international-security",
    "srcName": "本人ブログ",
    "status": "一次"
   }
  ]
 },
 {
  "id": "russell",
  "nm": "スチュアート・ラッセル",
  "en": "Stuart Russell",
  "cat": "research",
  "org": "カリフォルニア大学バークレー校 教授",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Stuart_Russell_01.jpg/330px-Stuart_Russell_01.jpg",
  "imgLic": "CC BY-SA 4.0（Bengt Oberger）",
  "bio": "世界で最も使われるAIの教科書『エージェントアプローチ人工知能』の共著者。著書『AI新生（Human Compatible）』で、制御できないAIの危険を説いてきた。",
  "tgt": null,
  "tl": "期日は示していない",
  "quotes": [
   {
    "orig": "For governments to allow private entities to essentially play Russian roulette with every human being on earth…",
    "ja": "政府が民間企業に、地球上のすべての人を賭けたロシアン・ルーレットを許すなど…",
    "date": "2026-02",
    "src": "https://fortune.com/2026/02/18/big-tech-russian-roulette-ai-race-humanity-extinction/",
    "srcName": "Fortune（AFPの取材を引用）",
    "status": "二次",
    "ctx": "インドのAIインパクト・サミットで。記事は文の後半を引用していない。"
   }
  ]
 },
 {
  "id": "yudkowsky",
  "nm": "エリエザー・ユドコウスキー",
  "en": "Eliezer Yudkowsky",
  "cat": "research",
  "org": "機械知能研究所（MIRI）共同創設者",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Eliezer_Yudkowsky_portrait%2C_c._2023.jpg/330px-Eliezer_Yudkowsky_portrait%2C_c._2023.jpg",
  "imgLic": "CC0",
  "bio": "20年以上前からAIの危険を訴えてきた研究者。2025年にネイト・ソアレスとの共著『If Anyone Builds It, Everyone Dies（誰かが作れば、全員が死ぬ）』を刊行した。",
  "tgt": null,
  "tl": "期日より「作れば全員死ぬ」",
  "quotes": [
   {
    "orig": "Many researchers steeped in these issues, including myself, expect that the most likely result of building a superhumanly smart AI, under anything remotely like the current circumstances, is that literally everyone on Earth will die.",
    "ja": "私を含め、この問題に深く取り組む多くの研究者はこう予想している。今のような状況のまま人間を超えて賢いAIを作れば、最も起こりうる結果は、文字どおり地球上の全員が死ぬことだ。",
    "date": "2023-03-29",
    "src": "https://time.com/6266923/ai-eliezer-yudkowsky-open-letter-not-enough/",
    "srcName": "TIME 寄稿",
    "status": "一次"
   }
  ]
 },
 {
  "id": "bostrom",
  "nm": "ニック・ボストロム",
  "en": "Nick Bostrom",
  "cat": "research",
  "org": "哲学者／元オックスフォード大学 人類の未来研究所 所長",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Prof_Nick_Bostrom_324-1.jpg/330px-Prof_Nick_Bostrom_324-1.jpg",
  "imgLic": "CC BY 4.0（Future of Humanity Institute）",
  "bio": "2014年の著書『スーパーインテリジェンス』で、超知能の危険を世界に広めた哲学者。2026年の論文では、超知能を急いで作り、配備の前に一時停止する道もありうると論じた。",
  "tgt": null,
  "tl": "期日は示していない",
  "quotes": [
   {
    "orig": "Developing superintelligence is not like playing Russian roulette; it is more like undergoing risky surgery for a condition that will otherwise prove fatal.",
    "ja": "超知能の開発は、ロシアン・ルーレットとは違う。放っておけば命にかかわる病気のために、危険な手術を受けるのに近い。",
    "date": "2026",
    "src": "https://nickbostrom.com/optimal.pdf",
    "srcName": "論文「Optimal Timing for Superintelligence」（2026年、作業版1.0）",
    "status": "一次"
   }
  ]
 },
 {
  "id": "ord",
  "nm": "トビー・オード",
  "en": "Toby Ord",
  "cat": "research",
  "org": "オックスフォード大学 哲学者",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Toby_Ord.jpg/330px-Toby_Ord.jpg",
  "imgLic": "CC BY-SA 3.0（David Fisher）",
  "bio": "人類が滅びるリスクを研究する哲学者。2020年の著書『The Precipice（崖っぷち）』で、今世紀最大のリスクは「人間の意図に沿わないAI」で、その確率は約10分の1と見積もった。",
  "tgt": null,
  "tl": "今世紀中の存亡リスク6分の1",
  "quotes": [
   {
    "orig": "And this is something where I now think that the risk is high enough, that this century, it’s about one in six.",
    "ja": "このリスクは十分に高いと今は考えている。今世紀中に起きる確率は、およそ6分の1だ。",
    "date": "2020-03-07",
    "src": "https://80000hours.org/podcast/episodes/toby-ord-the-precipice-existential-risk-future-humanity/",
    "srcName": "80,000 Hours Podcast 公式書き起こし",
    "status": "一次",
    "ctx": "AIを含むすべての人為的リスクを合わせた数字。"
   }
  ]
 },
 {
  "id": "kokotajlo",
  "nm": "ダニエル・ココタイロ",
  "en": "Daniel Kokotajlo",
  "cat": "prophet",
  "org": "AI Futures Project 代表",
  "img": "https://www.aifutures.org/Daniel.jpeg",
  "imgLic": "出典・ライセンス未確認（本人・組織のサイトの写真。試作のみ）",
  "bio": "元OpenAIの研究者。2024年に安全への姿勢を理由に退社した。2025年、AIが2027年に人間を超える筋書き「AI 2027」を中心になって書いた。",
  "tgt": 2027,
  "tl": "2027年5月（中央値）",
  "quotes": [
   {
    "orig": "let’s say May 2027 for SAR median, i.e., 50% chance of SAR by May 2027.",
    "ja": "超人的なAI研究者（SAR）の中央値は2027年5月としよう。つまり、2027年5月までにSARが実現する確率が50%ということだ。",
    "date": "2026-11-10",
    "src": "https://blog.aifutures.org/p/q35-timelines-update-looks-like-the",
    "srcName": "AI Futures Project ブログ「Looks Like the Intelligence Explosion Will Happen in 2027 After All」本人の節",
    "status": "一次"
   },
   {
    "orig": "Unfortunately, it seems like the intelligence explosion will be happening in 2027 after all.",
    "ja": "残念ながら、知能爆発はやはり2027年に起きそうだ。",
    "date": "2026-11-10",
    "src": "https://cryptobriefing.com/ai-superhuman-researcher-2027/",
    "srcName": "Crypto Briefing（本人のX投稿を引用）",
    "status": "二次"
   }
  ]
 },
 {
  "id": "lifland",
  "nm": "イーライ・リフランド",
  "en": "Eli Lifland",
  "cat": "prophet",
  "org": "AI Futures Project 共同創設者",
  "img": "https://www.aifutures.org/Eli.jpeg",
  "imgLic": "出典・ライセンス未確認（本人・組織のサイトの写真。試作のみ）",
  "bio": "予測コンテストで実績を残してきた予測者。「AI 2027」の共著者。以前はチームの中でも慎重な見方だったが、2026年11月に予測を大きく早めた。",
  "tgt": 2027,
  "tl": "2027年8月（中央値）",
  "quotes": [
   {
    "orig": "Overall, I’ll adjust longer but only by a bit. I’m at a SAR median of August 2027, and a TED-AI median of September 2028.",
    "ja": "全体としては、ほんの少しだけ後ろにずらす。超人的なAI研究者（SAR）の中央値は2027年8月、ほぼすべての知的労働を超えるAI（TED-AI）は2028年9月だ。",
    "date": "2026-11-10",
    "src": "https://blog.aifutures.org/p/q35-timelines-update-looks-like-the",
    "srcName": "AI Futures Project ブログ（本人の節）",
    "status": "一次"
   },
   {
    "orig": "Now, all of us forecast that Superhuman AI Researcher (SAR) will likely arrive at some point in 2027 (assuming no substantial deliberate slowdown).",
    "ja": "今では私たち全員が、超人的なAI研究者（SAR）はおそらく2027年のどこかで現れると予測している（意図して大きく減速しない限り）。",
    "date": "2026-11-10",
    "src": "https://blog.aifutures.org/p/q35-timelines-update-looks-like-the",
    "srcName": "AI Futures Project ブログ（共著・リフランドが筆頭）",
    "status": "一次"
   }
  ]
 },
 {
  "id": "aschenbrenner",
  "nm": "レオポルド・アッシェンブレナー",
  "en": "Leopold Aschenbrenner",
  "cat": "prophet",
  "org": "投資家／元OpenAI 研究者",
  "img": "https://storage.ghost.io/c/06/72/0672802e-16ea-4b14-9738-7e6d926836a3/content/images/size/w600/2026/05/leopoldaschenbrenner2026-1.jpeg",
  "imgLic": "出典・ライセンス未確認（本人・組織のサイトの写真。試作のみ）",
  "bio": "OpenAIの「超知能を安全にする」チームにいた若い研究者。2024年の長文の論考「Situational Awareness」で、2027年のAGIと、その後の超知能を予言して話題になった。今はAIに投資するファンドを運営する。",
  "tgt": 2027,
  "tl": "2027年（AGI）",
  "quotes": [
   {
    "orig": "AGI by 2027 is strikingly plausible.",
    "ja": "2027年までのAGI実現は、驚くほど現実味がある。",
    "date": "2024-06",
    "src": "https://situational-awareness.ai/from-gpt-4-to-agi/",
    "srcName": "論文「Situational Awareness」第1章",
    "status": "一次"
   },
   {
    "orig": "By the end of the decade, they will be smarter than you or I; we will have superintelligence, in the true sense of the word.",
    "ja": "2020年代が終わるまでに、AIはあなたや私より賢くなる。本当の意味での超知能が実現する。",
    "date": "2024-06",
    "src": "https://situational-awareness.ai/",
    "srcName": "論文「Situational Awareness」序文",
    "status": "一次"
   }
  ]
 },
 {
  "id": "kurzweil",
  "nm": "レイ・カーツワイル",
  "en": "Ray Kurzweil",
  "cat": "prophet",
  "org": "発明家・未来学者",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Ray-Kurzweil-at-SXSW_2024_7_%28cropped%29.jpg/330px-Ray-Kurzweil-at-SXSW_2024_7_%28cropped%29.jpg",
  "imgLic": "CC BY 4.0（Jay Dixit）",
  "bio": "文字読み取りや音声合成の発明家で、Googleでも働いた。2005年の『シンギュラリティは近い』で「2045年」を示し、2024年の続編でも、2029年のAGIと2045年の特異点という予測を変えていない。",
  "tgt": 2029,
  "tl": "2029年AGI、2045年シンギュラリティ",
  "quotes": [
   {
    "orig": "Passing the Turing test, which I have been anticipating for 2029, will bring us to the Fifth Epoch.",
    "ja": "私が2029年と予想してきたチューリング・テストの突破によって、私たちは「第5の時代」に入る。",
    "date": "2024-06",
    "src": "https://cdn.penguin.co.uk/dam-assets/books/9781847928290/9781847928290-sample.pdf",
    "srcName": "『The Singularity Is Nearer』（出版社公開の試し読み）",
    "status": "一次"
   },
   {
    "orig": "As I detailed in The Singularity Is Near, long-term trends suggest that the Singularity will happen around 2045.",
    "ja": "『シンギュラリティは近い』で詳しく書いたとおり、長期の傾向から見て、シンギュラリティは2045年ごろに起きる。",
    "date": "2024-06",
    "src": "https://cdn.penguin.co.uk/dam-assets/books/9781847928290/9781847928290-sample.pdf",
    "srcName": "『The Singularity Is Nearer』（出版社公開の試し読み）",
    "status": "一次"
   }
  ]
 },
 {
  "id": "vinge",
  "nm": "ヴァーナー・ヴィンジ",
  "en": "Vernor Vinge",
  "cat": "prophet",
  "org": "SF作家・数学者（1944–2024）",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Vernor_Vinge_%28cropped%29.jpg/330px-Vernor_Vinge_%28cropped%29.jpg",
  "imgLic": "CC BY-SA 3.0",
  "bio": "SF作家で、サンディエゴ州立大学の数学・計算機科学の教員だった。1993年のエッセイで「技術的特異点（シンギュラリティ）」という考えを広めた。",
  "tgt": 2030,
  "tl": "2005〜2030年",
  "quotes": [
   {
    "orig": "Within thirty years, we will have the technological means to create superhuman intelligence. Shortly after, the human era will be ended.",
    "ja": "30年以内に、私たちは人間を超える知能を作る技術を手にする。その後まもなく、人間の時代は終わる。",
    "date": "1993",
    "src": "https://edoras.sdsu.edu/~vinge/misc/singularity.html",
    "srcName": "エッセイ「The Coming Technological Singularity」",
    "status": "一次"
   },
   {
    "orig": "I'll be surprised if this event occurs before 2005 or after 2030.",
    "ja": "この出来事が2005年より前、または2030年より後に起きたら、私は驚くだろう。",
    "date": "1993",
    "src": "https://edoras.sdsu.edu/~vinge/misc/singularity.html",
    "srcName": "エッセイ「The Coming Technological Singularity」",
    "status": "一次"
   }
  ]
 },
 {
  "id": "good",
  "nm": "I・J・グッド",
  "en": "I. J. Good",
  "cat": "prophet",
  "org": "数学者・統計学者（1916–2009）",
  "img": "https://history.computer.org/pioneers/images/good.jpg",
  "imgLic": "出典・ライセンス未確認（本人・組織のサイトの写真。試作のみ）",
  "bio": "第二次世界大戦中、アラン・チューリングとともに暗号解読に取り組んだ数学者。1965年の論文で「知能爆発」という考えを初めて示した。",
  "tgt": 2000,
  "tl": "20世紀のうちに",
  "quotes": [
   {
    "orig": "Thus the first ultraintelligent machine is the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control.",
    "ja": "だから、最初の超知能機械は、人間が作る必要のある最後の発明になる。ただし、その機械が素直で、自分を制御する方法を教えてくれるならの話だ。",
    "date": "1965",
    "src": "http://incompleteideas.net/papers/Good65ultraintelligent.pdf",
    "srcName": "論文「Speculations Concerning the First Ultraintelligent Machine」（スキャン画像で確認）",
    "status": "一次"
   },
   {
    "orig": "It is more probable than not that, within the twentieth century, an ultraintelligent machine will be built and that it will be the last invention that man need make, since it will lead to an “intelligence explosion.”",
    "ja": "20世紀のうちに超知能機械が作られ、それが人間の最後の発明になる可能性のほうが高い。それは「知能爆発」を起こすからだ。",
    "date": "1965",
    "src": "http://incompleteideas.net/papers/Good65ultraintelligent.pdf",
    "srcName": "同論文「結論」（スキャン画像で確認）",
    "status": "一次"
   }
  ]
 },
 {
  "id": "korotayev",
  "nm": "アンドレイ・コロタエフ",
  "en": "Andrey Korotayev",
  "cat": "prophet",
  "org": "ロシア高等経済学院（HSE）教授",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Andrey_Korotaev.jpg/330px-Andrey_Korotaev.jpg",
  "imgLic": "CC BY-SA 3.0",
  "bio": "歴史を数式で分析する「ビッグヒストリー」の研究者。2018年の論文で、宇宙の誕生から続く出来事の加速を数式に当てはめると、特異点が2027〜2029年に出ると示した。ただし本人は、そこで爆発するより、むしろ減速に転じると読む。",
  "tgt": 2027,
  "tl": "2027〜2029年（数式上の特異点）",
  "quotes": [
   {
    "orig": "…is indeed ideally described by an extremely simple mathematical function (not known to Kurzweil himself) with a singularity in the region of 2029.",
    "ja": "…（カーツワイルの年表は）きわめて単純な数式で見事に表せる。その特異点は2029年あたりにある。",
    "date": "2018",
    "src": "https://jbh.journals.villanova.edu/index.php/JBH/article/download/2329/2251?inline=1",
    "srcName": "Journal of Big History 論文（要旨）",
    "status": "一次"
   },
   {
    "orig": "There are more grounds for interpreting this point as an indication of an inflection point, after which the pace of global evolution will begin to slow down systematically in the long term.",
    "ja": "この点は、むしろ変曲点だと読む根拠のほうが多い。そこから先、地球全体の進化のペースは長い目で見て下がり始める。",
    "date": "2018",
    "src": "https://jbh.journals.villanova.edu/index.php/JBH/article/download/2329/2251?inline=1",
    "srcName": "Journal of Big History 論文（要旨）",
    "status": "一次"
   }
  ]
 },
 {
  "id": "lecun",
  "nm": "ヤン・ルカン",
  "en": "Yann LeCun",
  "cat": "skeptic",
  "org": "AMI Labs 創業者／元Meta チーフAIサイエンティスト",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Laura_Chaubard_%26_Yann_Le_Cun_-_2024_%2853814052697%29_%28cropped%29.jpg/330px-Laura_Chaubard_%26_Yann_Le_Cun_-_2024_%2853814052697%29_%28cropped%29.jpg",
  "imgLic": "CC BY-SA 2.0（Jérémy Barande）",
  "bio": "画像認識の基礎を作った深層学習の開拓者で、2018年のチューリング賞受賞者。今の大規模言語モデルの延長では人間並みのAIにならないと主張し、2025年末にMetaを離れて新会社を作った。",
  "tgt": null,
  "tl": "「1〜2年では来ない」",
  "quotes": [
   {
    "orig": "We are going to have AI systems that have humanlike and human-level intelligence, but they’re not going to be built on LLMs, and it’s not going to happen next year or two years from now.",
    "ja": "人間のような、人間並みの知能を持つAIはいずれ実現する。だが、それは大規模言語モデルの延長線上には生まれないし、来年や再来年に起きることでもない。",
    "date": "2026-01-22",
    "src": "https://www.technologyreview.com/2026/01/22/1131661/yann-lecuns-new-venture-ami-labs/",
    "srcName": "MIT Technology Review インタビュー（編集済みQ&A）",
    "status": "一次"
   }
  ]
 },
 {
  "id": "marcus",
  "nm": "ゲイリー・マーカス",
  "en": "Gary Marcus",
  "cat": "skeptic",
  "org": "ニューヨーク大学 名誉教授",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Gary_Marcus_at_Web_Summit_2022.jpeg/330px-Gary_Marcus_at_Web_Summit_2022.jpeg",
  "imgLic": "CC BY 2.0（Web Summit）",
  "bio": "認知科学者で、AI企業を起業し売却した経験もある。今の生成AIへの過大な期待を批判し続ける、最も有名な慎重派の一人。",
  "tgt": null,
  "tl": "「AGIはまだ来ていない」",
  "quotes": [
   {
    "orig": "Importantly, the results do not mean that AGI has arrived, or anything like that.",
    "ja": "大事なのは、この結果がAGIの到来や、それに類するものを意味するわけではないという点だ。",
    "date": "2026-11-22",
    "src": "https://garymarcus.substack.com/p/levent-alpoge-has-solved-the-riemann",
    "srcName": "本人のニュースレター",
    "status": "一次",
    "ctx": "数学者がClaudeの助けを借りてリーマン予想を証明したとされる件について。"
   }
  ]
 },
 {
  "id": "narayanan",
  "nm": "アーヴィンド・ナラヤナン",
  "en": "Arvind Narayanan",
  "cat": "skeptic",
  "org": "プリンストン大学 教授",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Stanford%27s_privacy_guy_-_Arvind_Narayana.jpg/330px-Stanford%27s_privacy_guy_-_Arvind_Narayana.jpg",
  "imgLic": "CC BY 2.0（Robert Scoble）",
  "bio": "プリンストン大学の計算機科学の教授。カプールとの共著『AI Snake Oil（AIのまやかし）』で、AIの誇大な宣伝を批判した。2025年の論文「普通の技術としてのAI」で、変化は数十年かけて進むと論じた。",
  "tgt": null,
  "tl": "数十年かけて進む",
  "quotes": [
   {
    "orig": "We view AI as a tool that we can and should remain in control of, and we argue that this goal does not require drastic policy interventions or technical breakthroughs.",
    "ja": "私たちはAIを、人間が制御し続けられる道具であり、そうあるべきだと考える。そのために極端な政策介入も、技術的な大発見も必要ないと主張する。",
    "date": "2025-04-15",
    "src": "https://knightcolumbia.org/content/ai-as-normal-technology",
    "srcName": "論文「AI as Normal Technology」（カプールとの共著）",
    "status": "一次"
   }
  ]
 },
 {
  "id": "kapoor",
  "nm": "サヤシュ・カプール",
  "en": "Sayash Kapoor",
  "cat": "skeptic",
  "org": "プリンストン大学 研究者",
  "img": "https://www.cs.princeton.edu/~sayashk/sayash.png",
  "imgLic": "出典・ライセンス未確認（本人・組織のサイトの写真。試作のみ）",
  "bio": "プリンストン大学でAIの社会への影響を研究する。ナラヤナンと共著で『AI Snake Oil（AIのまやかし）』を書き、2025年の論文「普通の技術としてのAI」も共同で発表した。",
  "tgt": null,
  "tl": "数十年かけて進む",
  "quotes": [
   {
    "orig": "In Part I, we explain why we think that transformative economic and societal impacts will be slow (on the timescale of decades)",
    "ja": "第1部では、経済や社会を一変させる影響が、数十年という単位でゆっくりとしか進まないと私たちが考える理由を説明する。",
    "date": "2025-04-15",
    "src": "https://knightcolumbia.org/content/ai-as-normal-technology",
    "srcName": "論文「AI as Normal Technology」（ナラヤナンとの共著）",
    "status": "一次"
   }
  ]
 }
];
