// TOEIC文法データ（v1.4）。オリジナル問題で、TOEIC公式の問題ではありません。レベルは目安です。
// 【問題の書き方】1問ごとに固有のidを付けます。並び順は関係ありません。idは一度使ったら、ほかの問題に使い回しません。
//   id    : 固有の番号(学習の記録はこの番号で保存されます)
//   topic : 分野   lv : レベル(1〜4)
//   s     : 英文(空欄は ____)   ans : 正解
//   wrong : 不正解の選択肢3つ [選択肢, 間違いの理由]   why : 正解の理由   point : 文法の重要ポイント   ja : 日本語訳
// 【直し方のルール】誤字や解説の修正は、同じidのままにします。正解や選択肢を大きく変えるときは、新しいidを付けます。
window.GRAMMAR = {
  id: "grammar",
  name: "文法",
  levels: [
    { lv: 1, name: "基礎", range: "300〜450点" },
    { lv: 2, name: "標準", range: "450〜550点" },
    { lv: 3, name: "応用", range: "550〜700点" },
    { lv: 4, name: "上級", range: "700〜800点" }
  ],
  topics: [
    { id: "pos", name: "品詞の見分け" },
    { id: "pron", name: "代名詞" },
    { id: "art", name: "冠詞" },
    { id: "cnt", name: "可算・不可算名詞" },
    { id: "plu", name: "単数形・複数形" },
    { id: "agr", name: "主語と動詞の一致" },
    { id: "tense", name: "時制" },
    { id: "pass", name: "受動態" },
    { id: "inf", name: "不定詞・動名詞" },
    { id: "part", name: "分詞" },
    { id: "comp", name: "比較級・最上級" },
    { id: "qty", name: "数量表現" },
    { id: "conj", name: "接続詞・前置詞・副詞" },
    { id: "rel", name: "関係詞" },
    { id: "cond", name: "仮定法" },
    { id: "para", name: "並列構造" },
    { id: "usage", name: "語法" }
  ],
  questions: [
    { id: "grammar:001", topic: "pos", lv: 1,
      s: "The company's ____ growth surprised many analysts.", ans: "rapid",
      wrong: [
        ["rapidly", "副詞です。副詞は動詞や形容詞を説明する言葉で、名詞 growth(成長)を説明できるのは形容詞です。"],
        ["rapidity", "名詞(急速さ)です。名詞を2つ並べて growth を説明する形にはならず、意味も通りません。"],
        ["rapids", "名詞(急流)です。意味が合わず、growth を説明する形容詞が必要な場所です。"]
      ],
      why: "名詞 growth(成長)を説明するので、形容詞 rapid(急速な)が入ります。",
      point: "名詞の前に置いて、その名詞を説明するのは形容詞。",
      ja: "その会社の急成長は、多くのアナリストを驚かせました。" },
    { id: "grammar:002", topic: "pos", lv: 2,
      s: "Ms. Tanaka handled the complaint ____.", ans: "professionally",
      wrong: [
        ["professional", "形容詞です。形容詞は名詞を説明する言葉で、handled(対応した)という動詞を説明するには副詞が必要です。"],
        ["profession", "名詞(職業)です。動詞を説明する働きがなく、意味も合いません。"],
        ["professionalism", "名詞(プロ意識)です。handled the complaint のあとに名詞を置くと、動詞とのつながりが説明できず意味が通りません。"]
      ],
      why: "「対応した」という動詞を説明するので、副詞 professionally(プロらしく)です。",
      point: "「どのように〜した」と動作の様子を説明するのは副詞(-ly の形が多い)。",
      ja: "タナカさんはその苦情をプロらしく対応しました。" },
    { id: "grammar:003", topic: "pos", lv: 1,
      s: "The ____ of the new building will take two years.", ans: "construction",
      wrong: [
        ["construct", "動詞(建設する)です。The のあとで主語になるのは名詞で、動詞は置けません。"],
        ["constructive", "形容詞(建設的な)です。形容詞のあとには名詞が必要で、The ____ of の形に合いません。"],
        ["constructively", "副詞です。副詞は名詞の位置には入りません。"]
      ],
      why: "The のあとで主語になる名詞が必要なので、construction(建設)です。",
      point: "The や所有格のあとの主語・目的語は名詞。語尾が -tion の語は名詞の目印。",
      ja: "新しいビルの建設には2年かかります。" },
    { id: "grammar:004", topic: "pos", lv: 3,
      s: "Mr. Park is ____ responsible for the budget.", ans: "directly",
      wrong: [
        ["direct", "形容詞です。形容詞の responsible(責任がある)を説明するには副詞が必要で、形容詞どうしは並べられません。"],
        ["directness", "名詞(率直さ)です。形も意味も合いません。"],
        ["directing", "-ing の形(指揮すること)です。is directing responsible では意味が通りません。"]
      ],
      why: "形容詞 responsible を説明するのは副詞。directly responsible(直接責任がある)です。",
      point: "形容詞を説明したり強めたりするのは副詞。",
      ja: "パクさんは予算に直接の責任を負っています。" },
    { id: "grammar:005", topic: "pos", lv: 1,
      s: "We were pleased with the ____ of the new software.", ans: "performance",
      wrong: [
        ["perform", "動詞(行う)です。the のあとに動詞は置けません。"],
        ["performer", "名詞ですが「演じる人・実行する人」の意味です。「ソフトの演じる人」では意味が合いません。形が同じ名詞でも、意味で選ぶ問題です。"],
        ["performed", "過去分詞(行われた)です。the のあと、of の前の名詞の位置には入りません。"]
      ],
      why: "the のあと、of の前なので名詞。performance(性能)が入ります。",
      point: "the と of の間には名詞。語尾 -ance / -ment / -tion は名詞の目印。意味も確認する。",
      ja: "私たちは新しいソフトの性能に満足していました。" },
    { id: "grammar:006", topic: "pos", lv: 3,
      s: "The hotel offers ____ priced rooms to business travelers.", ans: "reasonably",
      wrong: [
        ["reasonable", "形容詞(手ごろな)です。priced(値段がついた)という形を説明するのは副詞で、形容詞は使えません。"],
        ["reasonableness", "名詞(妥当さ)です。priced を説明できません。"],
        ["reason", "名詞(理由)です。形も意味も合いません。"]
      ],
      why: "「priced(値段がついた)」を説明するのは副詞。reasonably priced(手ごろな価格の)です。",
      point: "形容詞や過去分詞を前から説明するのは副詞。",
      ja: "そのホテルは出張客に手ごろな価格の部屋を提供しています。" },
    { id: "grammar:007", topic: "pos", lv: 2,
      s: "Her ____ to the project was recognized by the board.", ans: "contribution",
      wrong: [
        ["contribute", "動詞(貢献する)です。Her のあとには名詞が必要です。"],
        ["contributes", "動詞(貢献する)の3人称単数の形です。Her のあとには名詞が必要です。"],
        ["contributory", "形容詞(寄与する)です。形容詞のあとには名詞が必要で、このままでは文が成り立ちません。"]
      ],
      why: "Her(彼女の)のあとには名詞が来ます。contribution(貢献)です。",
      point: "my / her / your などのあとは名詞。",
      ja: "プロジェクトへの彼女の貢献は、取締役会に認められました。" },
    { id: "grammar:008", topic: "pos", lv: 2,
      s: "The new policy will be ____ for all employees.", ans: "beneficial",
      wrong: [
        ["benefit", "名詞(利益)です。「方針が利益」と言うことになり、be動詞のあとで状態を表す言葉としては意味が合いません。"],
        ["beneficially", "副詞です。be動詞のあとで主語の様子を表すのは形容詞で、副詞は使えません。"],
        ["benefiting", "-ing の形です。「利益を得ている」という意味になり、方針が主語だと合いません。"]
      ],
      why: "be動詞のあとで「どんな状態か」を表すので形容詞。beneficial(有益な)です。",
      point: "be動詞のあとで主語の様子を言うのは形容詞。語尾 -ial / -ful / -ive は形容詞の目印。",
      ja: "新しい方針は全従業員にとって有益でしょう。" },
    { id: "grammar:009", topic: "pos", lv: 2,
      s: "Sales increased ____ during the holiday season.", ans: "significantly",
      wrong: [
        ["significant", "形容詞です。動詞 increased(増えた)を説明するのは副詞で、形容詞は使えません。"],
        ["significance", "名詞(重要性)です。動詞を説明できません。"],
        ["signify", "動詞(意味する)です。increased のあとに動詞をそのまま置けません。"]
      ],
      why: "動詞 increased(増えた)を説明するので副詞。significantly(大幅に)です。",
      point: "動詞を説明するのは副詞。語尾 -ly の語が多い。",
      ja: "休暇シーズン中、売り上げは大幅に増えました。" },
    { id: "grammar:010", topic: "pos", lv: 1,
      s: "The manager gave a ____ explanation of the new process.", ans: "clear",
      wrong: [
        ["clearly", "副詞です。名詞 explanation の前に置くのは形容詞で、副詞は使えません。"],
        ["clarity", "名詞(明快さ)です。名詞を2つ並べる形は、ここでは合いません。"],
        ["clarify", "動詞(明らかにする)です。a のあとに動詞は置けません。"]
      ],
      why: "名詞 explanation の前には形容詞。clear(分かりやすい)です。",
      point: "a / an / the と名詞の間は形容詞。",
      ja: "部長は新しい手順について分かりやすく説明しました。" },
    { id: "grammar:011", topic: "pos", lv: 3,
      s: "It is ____ that the shipment will arrive on time.", ans: "likely",
      wrong: [
        ["likelihood", "名詞(可能性)です。It is ____ that ... では状態を表す形容詞が必要です。"],
        ["likeness", "名詞(似ていること)です。形も意味も合いません。"],
        ["liken", "動詞(たとえる)です。It is のあとに動詞は置けません。"]
      ],
      why: "It is ___ that ... の形で「〜しそうだ」。形容詞 likely を使います。",
      point: "It is 形容詞 that ... の形。likely は「〜しそうだ」。",
      ja: "荷物は予定どおりに届きそうです。" },
    { id: "grammar:012", topic: "pos", lv: 1,
      s: "Ms. Rossi is a ____ employee who always meets deadlines.", ans: "reliable",
      wrong: [
        ["rely", "動詞(頼る)です。a と employee の間に動詞は置けません。"],
        ["reliably", "副詞です。名詞 employee を説明するのは形容詞で、副詞は使えません。"],
        ["reliability", "名詞(信頼性)です。名詞を2つ並べる形は不自然で、意味も合いません。"]
      ],
      why: "名詞 employee の前には形容詞。reliable(信頼できる)です。",
      point: "名詞の前の説明は形容詞。語尾 -able は形容詞の目印。",
      ja: "ロッシさんは、いつも締め切りを守る信頼できる従業員です。" },
    { id: "grammar:013", topic: "pos", lv: 2,
      s: "The restaurant is ____ popular among tourists.", ans: "extremely",
      wrong: [
        ["extreme", "形容詞です。形容詞 popular を強めるのは副詞で、形容詞どうしは並べられません。"],
        ["extremity", "名詞(極端)です。popular を強める働きがありません。"],
        ["extremes", "名詞(極端なもの)の複数形です。形も意味も合いません。"]
      ],
      why: "形容詞 popular を強めるのは副詞。extremely popular(とても人気)です。",
      point: "形容詞を強めるのは副詞(extremely, very, highly)。",
      ja: "そのレストランは観光客にとても人気があります。" },
    { id: "grammar:014", topic: "pos", lv: 2,
      s: "Please read the ____ carefully before signing the contract.", ans: "instructions",
      wrong: [
        ["instruct", "動詞(教える)です。the のあとの read の目的語には名詞が必要です。"],
        ["instructive", "形容詞(ためになる)です。形容詞だけでは read の目的語になる名詞がありません。"],
        ["instructively", "副詞です。副詞は目的語になれません。"]
      ],
      why: "the のあとで read の目的語になる名詞が必要。instructions(説明書き)です。",
      point: "動詞の目的語になるのは名詞。",
      ja: "契約書に署名する前に、説明書きをよく読んでください。" },
    { id: "grammar:015", topic: "pos", lv: 2,
      s: "We ask for your ____ in completing the survey.", ans: "cooperation",
      wrong: [
        ["cooperate", "動詞(協力する)です。your のあとには名詞が必要です。"],
        ["cooperative", "形容詞(協力的な)です。形容詞のあとには名詞が必要です。名詞の「協同組合」という意味もありますが、ここでは意味が通りません。"],
        ["cooperatively", "副詞です。your のあとに副詞は置けません。"]
      ],
      why: "your(あなたの)のあとは名詞。cooperation(協力)です。",
      point: "your のあとは名詞。語尾 -tion は名詞の目印。",
      ja: "アンケートへのご協力をお願いいたします。" },
    { id: "grammar:016", topic: "pass", lv: 1,
      s: "The report must be ____ by Friday.", ans: "submitted",
      wrong: [
        ["submit", "原形です。must be のあとに原形は置けません。"],
        ["submitting", "現在分詞(提出している)です。「報告書が提出している」となり、受け身の意味になりません。"],
        ["to submit", "to 不定詞です。must be のあとにこの形は不自然です。"]
      ],
      why: "must be のあとは「〜される」の形(過去分詞)。submitted(提出される)です。",
      point: "助動詞 + be + 過去分詞 ＝「〜される」(受け身)。",
      ja: "報告書は金曜日までに提出されなければなりません。" },
    { id: "grammar:017", topic: "inf", lv: 2,
      s: "All employees are required ____ the safety training.", ans: "to complete",
      wrong: [
        ["complete", "原形です。be required のあとに原形は置けません。"],
        ["completing", "-ing の形です。be required のあとは to 不定詞を使います。"],
        ["completed", "過去分詞です。「修了された」という意味になり、形も合いません。"]
      ],
      why: "be required to ～ で「〜することを求められる」。to complete です。",
      point: "be required / allowed / expected のあとは to + 原形。",
      ja: "全従業員は安全研修を修了することが求められています。" },
    { id: "grammar:018", topic: "tense", lv: 3,
      s: "Ms. Kim ____ the sales team since 2020.", ans: "has led",
      wrong: [
        ["leads", "現在形です。「2020年から今まで」という継続は、現在形では表せません。"],
        ["led", "過去形です。過去のある時点だけを表し、今も続いていることになりません。since とは合いません。"],
        ["is leading", "現在進行形です。since(〜から)とは組み合わせて使いません。"]
      ],
      why: "「2020年から今まで」を表す since には現在完了(has + 過去分詞)を使います。",
      point: "since(〜から)があれば、現在完了(have / has + 過去分詞)。",
      ja: "キムさんは2020年から営業チームを率いています。" },
    { id: "grammar:019", topic: "tense", lv: 3,
      s: "If the shipment ____ on time, we will begin production.", ans: "arrives",
      wrong: [
        ["will arrive", "will を使うと間違いです。時や条件を表す if の中では、未来のことでも will を使いません。"],
        ["arrived", "過去形です。これから起きることなのに、過去の形になってしまいます。"],
        ["arriving", "-ing だけでは動詞の形として足りず、文が成り立ちません。"]
      ],
      why: "if の中は未来のことでも現在形を使います。arrives が正解です。",
      point: "時・条件を表す if / when の中は、未来のことでも現在形。",
      ja: "荷物が時間どおりに届けば、生産を始めます。" },
    { id: "grammar:020", topic: "pass", lv: 1,
      s: "The meeting was ____ because of the storm.", ans: "canceled",
      wrong: [
        ["cancel", "原形です。was のあとに原形は置けません。"],
        ["canceling", "現在分詞(中止している)です。「会議が中止している」となり、受け身の意味になりません。"],
        ["cancels", "3人称単数の現在形です。was のあとに置けません。"]
      ],
      why: "was のあとは「〜された」(受け身)なので過去分詞 canceled です。",
      point: "was / were + 過去分詞 ＝「〜された」。",
      ja: "嵐のため、会議は中止されました。" },
    { id: "grammar:021", topic: "inf", lv: 3,
      s: "We are looking forward to ____ you at the conference.", ans: "seeing",
      wrong: [
        ["see", "原形です。look forward to の to は不定詞ではなく前置詞なので、原形は続きません。"],
        ["saw", "過去形です。前置詞のあとに過去形は置けません。"],
        ["seen", "過去分詞です。前置詞のあとに過去分詞は置けません。"]
      ],
      why: "look forward to の to は前置詞なので、あとは -ing の形。seeing です。",
      point: "look forward to / be used to の to は前置詞。あとは -ing(動名詞)。",
      ja: "会議でお会いできるのを楽しみにしています。" },
    { id: "grammar:022", topic: "cond", lv: 4,
      s: "The manager suggested that the deadline ____ extended.", ans: "be",
      wrong: [
        ["is", "現在形の is です。提案を表す suggest のあとの that の中では、原形を使います。"],
        ["was", "過去形です。形が合いません。"],
        ["will be", "will を使う形です。suggest のあとの that の中では will は使いません。"]
      ],
      why: "suggest(提案する)のあとの that の中は、動詞の原形を使います。be です。くだけた英語では is を使うこともありますが、TOEICでは原形が正解です。",
      point: "提案・要求・必要を表す動詞(suggest, require, recommend)のあとの that の中は、原形(be)。",
      ja: "部長は締め切りを延ばすことを提案しました。" },
    { id: "grammar:023", topic: "tense", lv: 4,
      s: "By the time the guests arrive, the staff ____ the room.", ans: "will have prepared",
      wrong: [
        ["will prepare", "未来を表しますが「〜するまでには終わっている」という完了の意味が表せません。"],
        ["prepared", "過去形です。これから起きることなので合いません。"],
        ["is preparing", "現在進行形です。「準備している最中」で、到着までに終わっていることを表せません。"]
      ],
      why: "「〜するまでには(すでに)終わっている」は未来完了。will have prepared です。",
      point: "By the time ～, 主語 will have + 過去分詞 ＝「〜するまでには終わっている」。",
      ja: "お客様が到着するまでに、スタッフは部屋を準備し終えているでしょう。" },
    { id: "grammar:024", topic: "part", lv: 3,
      s: "The new printer, ____ last month, is already broken.", ans: "purchased",
      wrong: [
        ["purchase", "原形です。名詞のあとに説明として置く形にはなりません。"],
        ["purchasing", "現在分詞(買っている)です。「プリンターが買っている」となり意味が合いません。"],
        ["purchases", "3人称単数の現在形です。形が合いません。"]
      ],
      why: "「買われたプリンター」と後ろから説明する形で、過去分詞 purchased を使います。",
      point: "名詞のあとから説明する過去分詞は「〜された」の意味。",
      ja: "先月買った新しいプリンターは、もう壊れています。" },
    { id: "grammar:025", topic: "tense", lv: 3,
      s: "Mr. Lee ____ his presentation when the projector stopped working.", ans: "was giving",
      wrong: [
        ["gives", "現在形です。when 以下が過去なので、過去の話にそろえる必要があります。"],
        ["has given", "現在完了です。「過去のある時点」の出来事を表す文には合いません。"],
        ["will give", "未来を表す形です。過去の話と合いません。"]
      ],
      why: "「〜している最中に別のことが起きた」は過去進行形(was + -ing)です。",
      point: "過去進行形(was + -ing)は「そのとき〜している最中だった」。",
      ja: "プロジェクターが動かなくなったとき、リーさんはプレゼンの最中でした。" },
    { id: "grammar:026", topic: "inf", lv: 3,
      s: "Please remember ____ the lights before you leave.", ans: "to turn off",
      wrong: [
        ["turn off", "原形です。remember のあとに原形をそのまま置けません。"],
        ["turns off", "3人称単数の現在形です。remember のあとに置けません。"],
        ["turned off", "過去形・過去分詞の形です。remember のあとに置けません。"]
      ],
      why: "remember to ～ は「忘れずに〜する」(これからすること)。remember ～ing は「〜したことを覚えている」(過去のこと)で、意味が変わります。ここは帰る前にすることなので to turn off です。",
      point: "remember to ～ は「忘れずに〜する」、remember ～ing は「〜したのを覚えている」。",
      ja: "帰る前に、忘れずに電気を消してください。" },
    { id: "grammar:027", topic: "pass", lv: 3,
      s: "The tickets ____ online since last week.", ans: "have been sold",
      wrong: [
        ["are sold", "現在形の受け身です。since last week(先週から)は「ずっと」を表す現在完了と使います。"],
        ["sold", "動詞の部分が足りず、文が成り立ちません。"],
        ["were selling", "過去進行形です。since と合わず、「チケットが売っている」となり意味も合いません。"]
      ],
      why: "「先週から今まで」なので現在完了。チケットは売られる側なので have been sold です。",
      point: "have / has been + 過去分詞 ＝「ずっと〜されている」。",
      ja: "チケットは先週からオンラインで販売されています。" },
    { id: "grammar:028", topic: "cond", lv: 4,
      s: "Had we known about the delay, we ____ a different supplier.", ans: "would have chosen",
      wrong: [
        ["would choose", "現在の仮定の形です。過去の事実の反対を言うので、would have + 過去分詞が必要です。"],
        ["chose", "過去形だけでは、仮定の結果を表せません。"],
        ["will choose", "未来を表す形です。過去の仮定の結果としては使えません。"]
      ],
      why: "過去の事実と反対の仮定(もし知っていたら)は would have + 過去分詞です。",
      point: "If を省いた倒置(Had + 主語 + 過去分詞, ... would have + 過去分詞)。",
      ja: "遅れのことを知っていたら、別の供給業者を選んでいたでしょう。" },
    { id: "grammar:029", topic: "tense", lv: 1,
      s: "Our office ____ closed next Monday for the holiday.", ans: "will be",
      wrong: [
        ["was", "過去形です。next Monday は未来なので合いません。"],
        ["has been", "現在完了です。未来のことには使えません。"],
        ["had been", "過去完了です。未来のことには使えません。"]
      ],
      why: "next Monday(来週の月曜日)は未来のことなので will be です。",
      point: "next / tomorrow など未来を表す語があれば will。",
      ja: "来週の月曜日は祝日のため、事務所は休みになります。" },
    { id: "grammar:030", topic: "inf", lv: 2,
      s: "Visitors are not allowed ____ photographs inside the museum.", ans: "to take",
      wrong: [
        ["take", "原形です。be allowed のあとは to が必要です。"],
        ["taking", "-ing の形です。be allowed のあとは to 不定詞を使います。"],
        ["took", "過去形です。be allowed のあとに置けません。"]
      ],
      why: "be allowed to ～ で「〜することを許される」。to take です。",
      point: "be allowed / permitted to + 原形。",
      ja: "来館者は館内での写真撮影を許可されていません。" },
    { id: "grammar:031", topic: "conj", lv: 1,
      s: "The meeting will be held ____ 10 a.m. on Tuesday.", ans: "at",
      wrong: [
        ["in", "in は月・年・午前午後などに使います。時刻には使いません。"],
        ["on", "on は曜日・日付に使います。時刻には使いません。"],
        ["by", "by は「〜までに」で、期限を表します。会議が開かれる時刻とは意味が合いません。"]
      ],
      why: "「何時に」と時刻を言うときは at を使います。",
      point: "at + 時刻 / on + 曜日・日付 / in + 月・年。",
      ja: "会議は火曜日の午前10時に開かれます。" },
    { id: "grammar:032", topic: "conj", lv: 2,
      s: "Please submit your application ____ May 31.", ans: "by",
      wrong: [
        ["until", "until は「〜までずっと」で、継続を表します。提出は一度の動作なので、期限を表す by が自然です。"],
        ["during", "during は「〜の間」で、期間を表します。期限の意味になりません。"],
        ["since", "since は「〜から」で、始まりの時点を表します。"]
      ],
      why: "「〜までに(期限)」は by。until は「〜までずっと」です。",
      point: "by は「期限(〜までに)」、until は「継続(〜までずっと)」。",
      ja: "5月31日までに申込書を提出してください。" },
    { id: "grammar:033", topic: "conj", lv: 3,
      s: "____ the heavy rain, the event was a success.", ans: "Despite",
      wrong: [
        ["Although", "Although は接続詞で、あとに文(主語と動詞)が続きます。ここは名詞なので使えません。"],
        ["Even though", "Even though も接続詞で、あとに文が続きます。名詞のこの位置には使えません。"],
        ["However", "However は副詞で、文と文をつなぐ接続詞ではなく、名詞の前にも置けません。"]
      ],
      why: "あとが名詞(the heavy rain)なので、前置詞 Despite(〜にもかかわらず)です。Although や Even though は、あとに文(主語と動詞)が続くときの接続詞です。",
      point: "前置詞(Despite)のあとは名詞、接続詞(Although)のあとは文。",
      ja: "大雨にもかかわらず、イベントは成功でした。" },
    { id: "grammar:034", topic: "conj", lv: 3,
      s: "____ the budget was reduced, we completed the project.", ans: "Although",
      wrong: [
        ["Despite", "Despite は前置詞で、あとに名詞が続きます。ここは文なので使えません。"],
        ["However", "However は副詞で、文と文をそのままつなげません。"],
        ["Because of", "Because of は前置詞で、あとに名詞が続きます。文は続けられません。"]
      ],
      why: "あとが文(the budget was reduced)なので接続詞 Although(〜だが)です。",
      point: "Although のあとは、主語と動詞のある文。",
      ja: "予算は減らされましたが、私たちはプロジェクトを完成させました。" },
    { id: "grammar:035", topic: "conj", lv: 2,
      s: "The store will remain open ____ 9 p.m.", ans: "until",
      wrong: [
        ["by", "by は「〜までに(期限)」です。「ずっと開いている」という継続には合いません。"],
        ["during", "during のあとには、時刻ではなく期間を表す名詞が続きます。"],
        ["within", "within は「〜以内に」で、時刻の前には使いません。"]
      ],
      why: "「9時までずっと開いている」と状態が続くので until です。",
      point: "until は「ある時点までずっと続く」。",
      ja: "その店は午後9時まで営業を続けます。" },
    { id: "grammar:036", topic: "conj", lv: 1,
      s: "She has worked here ____ five years.", ans: "for",
      wrong: [
        ["since", "since は「〜から」で、始まりの時点(例：2020年)に使います。期間の長さには使いません。"],
        ["during", "during のあとには the summer など特定の期間の名前が続きます。five years のような長さには使いません。"],
        ["while", "while は接続詞で、あとに文が続きます。"]
      ],
      why: "期間の長さ(5年間)を言うときは for。since は始まりの時点に使います。",
      point: "for + 期間の長さ、since + 始まりの時点。",
      ja: "彼女はここで5年間働いています。" },
    { id: "grammar:037", topic: "conj", lv: 3,
      s: "The package will arrive ____ three days.", ans: "within",
      wrong: [
        ["during", "during は「〜の間ずっと」で、特定の期間の名前が続きます。「3日以内」の意味になりません。"],
        ["while", "while は接続詞で、あとに文が続きます。"],
        ["since", "since は「〜から」で、始まりの時点に使います。"]
      ],
      why: "「3日以内に」は within です。",
      point: "within は「〜以内に」。",
      ja: "荷物は3日以内に届きます。" },
    { id: "grammar:038", topic: "conj", lv: 3,
      s: "Employees must wear helmets ____ they are on the construction site.", ans: "while",
      wrong: [
        ["during", "during は前置詞で、あとに名詞が続きます。あとが文(they are ...)なので使えません。"],
        ["despite", "despite は「〜にもかかわらず」で、意味が合わず、名詞が続く形です。"],
        ["among", "among は「〜の間で」で、複数の人・物の中を表します。意味が合いません。"]
      ],
      why: "あとが文(they are ...)なので接続詞 while(〜の間)です。during は名詞が続きます。",
      point: "while + 文(主語と動詞)、during + 名詞。",
      ja: "従業員は工事現場にいる間、ヘルメットをかぶらなければなりません。" },
    { id: "grammar:039", topic: "conj", lv: 2,
      s: "The CEO will speak ____ the conference.", ans: "during",
      wrong: [
        ["while", "while は接続詞で、あとに文が続きます。the conference は名詞です。"],
        ["for", "for は期間の長さ(for two hours など)に使います。"],
        ["since", "since は「〜から」で、始まりの時点に使います。"]
      ],
      why: "the conference は名詞なので前置詞 during(〜の間に)です。",
      point: "during + 名詞、while + 文。",
      ja: "CEOは会議の間に話をします。" },
    { id: "grammar:040", topic: "conj", lv: 1,
      s: "We will cancel the tour ____ fewer than ten people sign up.", ans: "if",
      wrong: [
        ["during", "during は前置詞で、あとに名詞が続きます。あとが文なので使えません。"],
        ["despite", "despite は前置詞で、あとに名詞が続きます。意味も合いません。"],
        ["because of", "because of は前置詞で、あとに名詞が続きます。文は続けられません。"]
      ],
      why: "あとが文(fewer than ten people sign up)なので、文をつなぐ接続詞が必要です。「もし〜なら」の条件を表す if です。ほかの3つは前置詞で、あとに名詞が続きます。なお unless は「〜でない限り」で意味が逆になるので、if と区別しましょう。",
      point: "if は「もし〜なら」(条件)。接続詞のあとは文が続く。",
      ja: "申込みが10人に満たなければ、ツアーを中止します。" },
    { id: "grammar:041", topic: "conj", lv: 2,
      s: "The new branch is located ____ the bank and the post office.", ans: "between",
      wrong: [
        ["among", "among は3つ以上のものの「中で」を表します。2つの場合は between です。"],
        ["during", "during は「〜の間」で時間に使います。場所には使えません。"],
        ["across", "across は「〜を横切って」で、意味が合いません。"]
      ],
      why: "2つのものの間は between です。",
      point: "between は2つの間、among は3つ以上の中。",
      ja: "新しい支店は銀行と郵便局の間にあります。" },
    { id: "grammar:042", topic: "conj", lv: 3,
      s: "____ the new system was installed, productivity has improved.", ans: "Since",
      wrong: [
        ["During", "During のあとには名詞が続きます。あとが文なので使えません。"],
        ["Despite", "Despite のあとには名詞が続きます。あとが文で、意味も合いません。"],
        ["Because of", "Because of のあとには名詞が続きます。あとが文で、現在完了とも合いません。"]
      ],
      why: "「〜してから今まで」は Since + 文 と現在完了を組み合わせます。",
      point: "Since + 文 ＝「〜して以来」。主文は現在完了にする。",
      ja: "新しいシステムを導入してから、生産性が向上しています。" },
    { id: "grammar:043", topic: "conj", lv: 3,
      s: "You can pay ____ by credit card or in cash.", ans: "either",
      wrong: [
        ["both", "both は both A and B の形で、or とは組み合わせません。"],
        ["neither", "neither は neither A nor B の形で、or とは組み合わせません。"],
        ["whether", "whether は「〜かどうか」で、この位置では文が成り立ちません。"]
      ],
      why: "either A or B で「AかBのどちらか」。either が入ります。",
      point: "either A or B ＝「AかBのどちらか」。both は and とセット。",
      ja: "支払いはクレジットカードか現金のどちらかでできます。" },
    { id: "grammar:044", topic: "conj", lv: 1,
      s: "Tickets are available ____ the box office or online.", ans: "at",
      wrong: [
        ["of", "of は「〜の」で、窓口(場所)の意味になりません。"],
        ["to", "to は「〜へ」で、場所にいることを表しません。"],
        ["among", "among は「〜の中で」で、複数のものの中を表します。"]
      ],
      why: "場所(窓口)を表すので at です。",
      point: "場所を「一点」で表すときは at。",
      ja: "チケットは窓口またはオンラインで入手できます。" },
    { id: "grammar:045", topic: "conj", lv: 2,
      s: "She was promoted ____ her excellent sales record.", ans: "because of",
      wrong: [
        ["because", "because は接続詞で、あとに文が続きます。her excellent sales record は名詞です。"],
        ["although", "although は接続詞で、あとに文が続きます。意味も合いません。"],
        ["in case", "in case は「〜するといけないので」で、あとに文が続き、意味も合いません。"]
      ],
      why: "あとが名詞(her excellent sales record)なので because of(〜のために)です。",
      point: "because of + 名詞、because + 文。",
      ja: "彼女は優れた販売実績のために昇進しました。" },
    { id: "grammar:046", topic: "pron", lv: 1,
      s: "Ms. Chen asked ____ assistant to prepare the report.", ans: "her",
      wrong: [
        ["she", "主格(彼女は)です。assistant の前には、持ち主を表す形が必要です。"],
        ["hers", "「彼女のもの」という意味で、名詞の前には置けません。"],
        ["herself", "「彼女自身」という意味で、名詞の前には置けません。"]
      ],
      why: "名詞 assistant の前なので「彼女の」を表す her です。",
      point: "名詞の前に置くのは所有格(her / his / their)。",
      ja: "チェンさんは助手に報告書を準備するよう頼みました。" },
    { id: "grammar:047", topic: "rel", lv: 3,
      s: "The woman ____ car was stolen called the police.", ans: "whose",
      wrong: [
        ["who", "who は人を表す関係詞ですが、あとに動詞が続きます。「車」の持ち主を表すには whose が必要です。"],
        ["whom", "whom は目的格で、あとに主語と動詞が続きます。持ち主の意味は表せません。"],
        ["which", "which は物を表す関係詞で、人には使いません。"]
      ],
      why: "「その人の車」という持ち主の関係を表すので whose です。",
      point: "whose + 名詞 ＝「その人の〜」。",
      ja: "車を盗まれた女性は警察に電話しました。" },
    { id: "grammar:048", topic: "rel", lv: 3,
      s: "The office ____ I work is on the fifth floor.", ans: "where",
      wrong: [
        ["which", "which のあとには、主語か目的語が欠けた文が続きます。I work は欠けのない文なので、where が必要です。"],
        ["who", "who は人を表す関係詞で、場所には使いません。"],
        ["whose", "whose は「〜の」という持ち主を表し、場所の意味ではありません。"]
      ],
      why: "場所(office)を説明し、あとに文(I work)が続くので where です。",
      point: "場所を表す名詞 + where + 文。",
      ja: "私が働いている事務所は5階にあります。" },
    { id: "grammar:049", topic: "rel", lv: 3,
      s: "This is the report ____ the director requested.", ans: "which",
      wrong: [
        ["who", "who は人を表す関係詞で、report(物)には使いません。"],
        ["whose", "whose は「〜の」という持ち主を表し、ここには合いません。"],
        ["where", "where は場所を表す関係詞で、物には使いません。"]
      ],
      why: "物(report)を説明するので which です。人には who を使います。",
      point: "物 + which。人なら who。",
      ja: "これは部長が依頼した報告書です。" },
    { id: "grammar:050", topic: "pron", lv: 2,
      s: "Mr. Ito repaired the machine by ____.", ans: "himself",
      wrong: [
        ["him", "him は「彼を」で、by のあとに置くと「自分で」の意味になりません。"],
        ["his", "his は「彼の」で、名詞の前に置く形です。"],
        ["he", "he は「彼は」で、前置詞のあとには使えません。"]
      ],
      why: "「自分自身で」は by himself です。",
      point: "by oneself ＝「自分で・ひとりで」。",
      ja: "イトウさんは機械を自分で修理しました。" },
    { id: "grammar:051", topic: "pron", lv: 3,
      s: "____ who wish to attend should register by Friday.", ans: "Those",
      wrong: [
        ["These", "These は「これら」で、These who の形は使いません。"],
        ["Them", "Them は「彼らを」で、主語の位置には置けません。"],
        ["Whose", "Whose は「だれの」で、意味も形も合いません。"]
      ],
      why: "「〜する人々」は Those who ～ です。",
      point: "Those who ～ ＝「〜する人々」。",
      ja: "出席を希望する人は、金曜日までに登録してください。" },
    { id: "grammar:052", topic: "pron", lv: 1,
      s: "Please let ____ know if you need any help.", ans: "us",
      wrong: [
        ["we", "we は主格(私たちは)で、let のあとには目的格が必要です。"],
        ["our", "our は所有格(私たちの)で、let のあとに置く形ではありません。"],
        ["ours", "ours は「私たちのもの」で、let のあとに置く形ではありません。"]
      ],
      why: "let のあとは「〜に」にあたる形(目的格)。us です。",
      point: "let / make / help のあとは目的格(me, us, him)。",
      ja: "手助けが必要でしたらお知らせください。" },
    { id: "grammar:053", topic: "agr", lv: 3,
      s: "Each of the employees ____ a security badge.", ans: "receives",
      wrong: [
        ["receive", "receive は複数の主語に使う形です。Each of ～ は単数扱いなので、receives が必要です。"],
        ["receiving", "-ing の形だけでは、動詞が足りず文が成り立ちません。"],
        ["have received", "have は複数の主語に使う形です。Each は単数扱いなので has が必要です。"]
      ],
      why: "Each of ～ は「1人1人」なので単数扱い。動詞に s が付いて receives です。",
      point: "each of ～ / one of ～ は単数扱い。",
      ja: "従業員はそれぞれセキュリティバッジを受け取ります。" },
    { id: "grammar:054", topic: "agr", lv: 2,
      s: "Both the manager and the assistant ____ attended the seminar.", ans: "have",
      wrong: [
        ["has", "has は単数の主語に使う形です。Both A and B は複数扱いなので have です。"],
        ["having", "having では、動詞が足りず文が成り立ちません。"],
        ["is", "is は単数の主語に使う形で、attended とも合いません。"]
      ],
      why: "Both A and B は複数扱い。have attended です。",
      point: "both A and B は複数扱い。",
      ja: "部長も助手も、セミナーに出席しました。" },
    { id: "grammar:055", topic: "pron", lv: 2,
      s: "The company is proud of ____ achievements.", ans: "its",
      wrong: [
        ["it", "it は「それは・それを」で、名詞の前に置く形ではありません。"],
        ["it's", "it's は it is の短縮形で、「それの」という意味ではありません。"],
        ["itself", "itself は「それ自身」で、名詞の前に置く形ではありません。"]
      ],
      why: "「その会社の」を表す所有の形は its です。it's は it is の短縮形です。",
      point: "its(それの)と it's(it is)を区別する。",
      ja: "その会社は自社の実績を誇りにしています。" },
    { id: "grammar:056", topic: "agr", lv: 3,
      s: "There are two candidates, and ____ has strong experience.", ans: "each",
      wrong: [
        ["both", "both は複数扱いなので、動詞は have になります。has とは合いません。"],
        ["all", "all も複数のものを指すので、has とは合いません。"],
        ["other", "other は単独で主語になれません。"]
      ],
      why: "動詞が has(単数)なので、「それぞれが」を表す each です。",
      point: "each は単数扱い、both は複数扱い。",
      ja: "候補者は2人いて、それぞれ豊富な経験があります。" },
    { id: "grammar:057", topic: "rel", lv: 4,
      s: "We offer many services, ____ are free of charge.", ans: "some of which",
      wrong: [
        ["some of them", "代名詞なので、文と文をつなぐ働きがありません。コンマだけで2つの文をつなぐことになってしまいます。"],
        ["some which", "some which は of が抜けていて、形が正しくありません。some of which の形にします。"],
        ["some whom", "whom は人に使う関係詞で、services(物)には使えません。of も必要です。"]
      ],
      why: "文を2つつなぐには関係詞が必要。some of which(そのうちいくつかは)です。",
      point: "数量 + of which / of whom の形で、文と文をつなぐ。",
      ja: "当社は多くのサービスを提供しており、その一部は無料です。" },
    { id: "grammar:058", topic: "rel", lv: 2,
      s: "The documents ____ are on the desk need to be signed.", ans: "which",
      wrong: [
        ["who", "who は人を表す関係詞で、documents(物)には使いません。"],
        ["whose", "whose は「〜の」という持ち主を表し、ここには合いません。"],
        ["what", "what は「〜のもの」という名詞のかたまりを作り、前の名詞を説明する働きはしません。"]
      ],
      why: "物(documents)を説明するので which です。",
      point: "物 + which(または that)。人なら who。",
      ja: "机の上の書類には署名が必要です。" },
    { id: "grammar:059", topic: "rel", lv: 4,
      s: "We have not decided ____ to hold the event.", ans: "where",
      wrong: [
        ["what", "what だと hold の目的語がもう1つ必要になりますが、すでに the event があります。"],
        ["who", "who は人を表す言葉で、場所を聞く意味になりません。"],
        ["whose", "whose は「だれの」という意味で、場所を聞く意味になりません。"]
      ],
      why: "「どこで開くか」を表すので where to ～ です。",
      point: "疑問詞 + to 不定詞 ＝「どこで〜すべきか」。",
      ja: "イベントをどこで開くか、まだ決めていません。" },
    { id: "grammar:060", topic: "rel", lv: 3,
      s: "Anyone ____ wants to join the team should contact Mr. Ito.", ans: "who",
      wrong: [
        ["whom", "whom は目的格で、あとに主語と動詞が続きます。ここは wants の主語が必要なので who です。"],
        ["which", "which は物に使う関係詞で、人(Anyone)には使いません。"],
        ["whose", "whose は「〜の」という持ち主を表し、ここには合いません。"]
      ],
      why: "人(Anyone)を説明し、あとの動詞 wants の主語になるので who です。",
      point: "人 + who + 動詞。",
      ja: "チームへの参加を希望する人は、イトウさんに連絡してください。" }
  ]
};
