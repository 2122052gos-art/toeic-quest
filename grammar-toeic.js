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
      why: "あとが文なので、文をつなぐ接続詞が必要です。「もし〜なら」は if です。ほかは前置詞です。なお unless(〜でない限り)は意味が逆になります。",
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
      ja: "チームへの参加を希望する人は、イトウさんに連絡してください。" },
    { id: "grammar:061", topic: "art", lv: 1,
      s: "The seminar will last about ____ hour.", ans: "an",
      wrong: [
        ["a", "a は子音の音で始まる語の前に使います。hour の h は発音しないので、母音の音(アワー)で始まり、an が必要です。"],
        ["the", "the は特定のものを指すときに使います。「約1時間」と数えるときには、a / an を使います。"],
        ["any", "any は「どんな〜でも」などの意味で、「1時間」と数える言い方にはなりません。"]
      ],
      why: "「約1時間」は a / an + 数えられる名詞です。hour の h は発音しないので、母音の音で始まる語の前に使う an になります。",
      point: "a / an は、つづりではなく発音で決まる(an hour, an MBA, a university)。",
      ja: "そのセミナーは約1時間続きます。" },
    { id: "grammar:062", topic: "art", lv: 1,
      s: "Mr. Lee is ____ excellent negotiator.", ans: "an",
      wrong: [
        ["a", "excellent は母音の音(エ)で始まるので、a ではなく an を使います。"],
        ["many", "many は複数のものに使う言葉です。negotiator は1人なので合いません。"],
        ["these", "these は複数のものに使う言葉です。negotiator は1人を表す単数形なので合いません。"]
      ],
      why: "negotiator(交渉人)は1人で、数えられる名詞です。excellent は母音の音で始まるので、an を使います。",
      point: "a / an は、次に来る語(形容詞を含む)の最初の音で決まる。",
      ja: "リーさんは優れた交渉人です。" },
    { id: "grammar:063", topic: "art", lv: 2,
      s: "She was ____ first employee to reach the sales goal.", ans: "the",
      wrong: [
        ["a", "「最初の」のように順番を表す語(first, second)の前には、a ではなく the を使います。"],
        ["an", "an は母音の音で始まる語の前に使います。first は子音の音で、順番を表す語には the を使います。"],
        ["each", "each は「それぞれの」という意味で、「最初の1人」という順番の意味と合いません。"]
      ],
      why: "first(最初の)のような順番を表す語の前には、ふつう the を付けます。「最初に達成した1人」とひとつに決まるからです。",
      point: "first / second / last / only / same の前は the。",
      ja: "彼女は、売上目標に最初に到達した社員でした。" },
    { id: "grammar:064", topic: "art", lv: 2,
      s: "We ordered ____ same printer as last year.", ans: "the",
      wrong: [
        ["a", "same(同じ)の前には a は使えません。same は the とセットで使います。"],
        ["an", "same の前には a / an とも使えません。「同じ〜」は the same と言います。"],
        ["some", "some は「いくつかの」という意味で、same とは一緒に使いません。"]
      ],
      why: "「同じ〜」は the same と言います。the same ～ as … で「…と同じ〜」です。",
      point: "the same ～ as … ＝「…と同じ〜」。same の前は必ず the。",
      ja: "私たちは、昨年と同じプリンターを注文しました。" },
    { id: "grammar:065", topic: "art", lv: 3,
      s: "Mr. Abe received ____ MBA from a university in Canada.", ans: "an",
      wrong: [
        ["a", "MBA は「エム・ビー・エー」と母音の音(エ)で始まるので、a ではなく an を使います。"],
        ["many", "many は複数のものに使います。MBA(学位)は1つなので合いません。"],
        ["these", "these は複数のものに使います。ここは学位が1つなので合いません。"]
      ],
      why: "MBA は「エム」と母音の音で始まるので an を使います。(つづりは M で子音ですが、発音で決まります。)",
      point: "a / an は、つづりでなく発音で決める。MBA, FAQ, X-ray は an。",
      ja: "アベさんは、カナダの大学でMBA(経営学修士)を取得しました。" },
    { id: "grammar:066", topic: "art", lv: 2,
      s: "It was such ____ successful event that we plan to hold it again next year.", ans: "a",
      wrong: [
        ["an", "successful は子音の音(サ)で始まるので、an ではなく a です。"],
        ["the", "such のあとに the は置きません。such a + 形容詞 + 名詞 の形です。"],
        ["one", "one は such のあとには置けません。単数の event には a が必要です。"]
      ],
      why: "such のあとは a / an + 形容詞 + 名詞 の順になります。successful は子音の音で始まるので a です。",
      point: "such a + 形容詞 + 名詞(「とても〜な…」)。",
      ja: "それはとても成功したイベントだったので、来年もまた開催するつもりです。" },
    { id: "grammar:067", topic: "art", lv: 1,
      s: "What ____ great opportunity this is for our team!", ans: "a",
      wrong: [
        ["an", "great は子音の音(グ)で始まるので、an ではなく a を使います。"],
        ["the", "「なんて〜な…だ」という感嘆の文は What a + 形容詞 + 名詞 の形で、the は使いません。"],
        ["any", "any は What のあとに置く形がなく、「なんて〜な」の意味になりません。"]
      ],
      why: "「なんて〜な…だ」という感嘆の文は What a / an + 形容詞 + 名詞 の形です。great は子音の音で始まるので a です。",
      point: "What a + 形容詞 + 名詞！＝「なんて〜な…だ」。a / an は次の語の音で決まる。",
      ja: "これは私たちのチームにとって、なんて素晴らしい機会でしょう。" },
    { id: "grammar:068", topic: "art", lv: 2,
      s: "Ms. Cruz is by far ____ most experienced member of the team.", ans: "the",
      wrong: [
        ["a", "by far(はるかに)のあとの「最も〜」という最上級には、a ではなく the を付けます。"],
        ["an", "an は母音の音の前に使います。most は子音の音で、最上級には the が必要です。"],
        ["that", "that は「あの」と指す言葉で、最上級の most とは一緒に使いません。"]
      ],
      why: "most experienced(最も経験豊富な)は最上級です。最上級にはふつう the を付けます。",
      point: "最上級(the most ～ / the ～est)の前は the。",
      ja: "クルーズさんは、チームの中でずば抜けて経験豊富な人です。" },
    { id: "grammar:069", topic: "art", lv: 2,
      s: "She is ____ only employee who speaks Portuguese.", ans: "the",
      wrong: [
        ["a", "only(唯一の)の前には a は使いません。「ひとつに決まる」ので the です。"],
        ["an", "「唯一の」と言うときは the only です。an only は an only child(ひとりっ子)のように、決まった言い方でしか使いません。"],
        ["each", "each は「それぞれの」の意味で、「唯一の」という意味と矛盾します。"]
      ],
      why: "「唯一の〜」は the only ～ と言います。ひとつに決まるので the です。",
      point: "the only / the same / the first など、ひとつに決まる語の前は the。",
      ja: "彼女はポルトガル語を話せる唯一の社員です。" },
    { id: "grammar:070", topic: "art", lv: 4,
      s: "It was too difficult ____ problem for the new staff to solve.", ans: "a",
      wrong: [
        ["an", "problem は子音の音で始まるので、an ではなく a です。"],
        ["the", "too + 形容詞 のあとの形は a + 名詞 です。the は使いません。"],
        ["one", "one は too difficult のあとに置く形が成り立ちません。"]
      ],
      why: "too + 形容詞 + a + 名詞 の語順です(a difficult problem の a が、形容詞のうしろに移ります)。problem は子音の音なので a です。",
      point: "too / so / as / how + 形容詞 + a + 名詞 の語順になる。",
      ja: "それは新人スタッフが解くには難しすぎる問題でした。" },
    { id: "grammar:071", topic: "cnt", lv: 1,
      s: "Please give me some ____ about the new schedule.", ans: "information",
      wrong: [
        ["informations", "information は数えられない名詞(不可算名詞)なので、s を付けて複数形にしません。"],
        ["informational", "形容詞(情報の)です。some のあとには名詞が必要です。"],
        ["inform", "動詞(知らせる)です。some のあとには名詞が必要です。information(名詞)とつづりが似ているので注意しましょう。"]
      ],
      why: "information(情報)は数えられない名詞で、some information の形で使います。",
      point: "information / advice / equipment / furniture / luggage / news は数えられない。a や s を付けない。",
      ja: "新しいスケジュールについて、情報を教えてください。" },
    { id: "grammar:072", topic: "cnt", lv: 2,
      s: "The company bought new ____ for the factory.", ans: "equipment",
      wrong: [
        ["equipments", "equipment は数えられない名詞で、複数形の s は付けません。"],
        ["equipped", "equip(備え付ける)の過去分詞です。new のあとには名詞が必要で、for the factory とも合いません。"],
        ["equipment's", "「機器の」という所有を表す形で、for the factory の前に置く形としては合いません。"]
      ],
      why: "equipment(機器)は数えられない名詞です。複数形にせず、そのまま使います。",
      point: "数えるときは a piece of equipment。",
      ja: "その会社は、工場のために新しい機器を購入しました。" },
    { id: "grammar:073", topic: "cnt", lv: 2,
      s: "Ms. Lee gave us useful ____ on how to write a résumé.", ans: "advice",
      wrong: [
        ["advices", "advice は数えられない名詞で、複数形にしません。"],
        ["advise", "動詞(助言する)です。useful のあとには名詞が必要です。advice(名詞)とつづりが似ているので注意しましょう。"],
        ["advised", "advise(助言する)の過去形・過去分詞で、「助言した」「助言された」という動詞の形です。useful のあとには名詞が必要です。"]
      ],
      why: "advice(助言)は数えられない名詞です。useful advice の形で使います。動詞は advise です。",
      point: "名詞は advice(ス)、動詞は advise(ズ)。",
      ja: "リーさんは、履歴書の書き方について役に立つ助言をしてくれました。" },
    { id: "grammar:074", topic: "cnt", lv: 3,
      s: "We received a lot of positive ____ from our customers.", ans: "feedback",
      wrong: [
        ["feedbacks", "feedback は数えられない名詞で、複数形の s は付けません。"],
        ["feedback's", "「意見の」という所有を表す形で、a lot of positive のあとの名詞としては合いません。"],
        ["feeding", "「食べ物を与えること」という別の意味の語で、「お客様からの意見」には合いません。"]
      ],
      why: "feedback(意見・反応)は数えられない名詞です。a lot of positive feedback の形になります。",
      point: "a lot of は、数えられる名詞にも数えられない名詞にも使える。",
      ja: "私たちはお客様から、多くの好意的なご意見をいただきました。" },
    { id: "grammar:075", topic: "cnt", lv: 2,
      s: "Please keep your ____ with you at all times.", ans: "luggage",
      wrong: [
        ["luggages", "luggage は数えられない名詞で、複数形にしません。"],
        ["baggages", "baggage(手荷物)も数えられない名詞で、複数形にしません。"],
        ["carrying", "動詞 carry の -ing の形で、your のあとの名詞としては合いません。"]
      ],
      why: "luggage(手荷物)は数えられない名詞です。your luggage の形で、s は付けません。",
      point: "数えるときは a piece of luggage / two pieces of luggage。",
      ja: "手荷物は、常にお手元に置いてください。" },
    { id: "grammar:076", topic: "cnt", lv: 2,
      s: "The showroom has a large selection of ____.", ans: "furniture",
      wrong: [
        ["furnitures", "furniture は数えられない名詞で、複数形の s は付けません。"],
        ["furnish", "動詞(備え付ける)です。of のあとには名詞が必要です。"],
        ["furnished", "furnish の過去分詞(備え付けられた)で、of のあとの名詞としては合いません。"]
      ],
      why: "furniture(家具)は数えられない名詞です。a large selection of furniture の形になります。",
      point: "家具1つは a piece of furniture。",
      ja: "そのショールームには、豊富な種類の家具があります。" },
    { id: "grammar:077", topic: "cnt", lv: 2,
      s: "The ____ about the merger surprised everyone.", ans: "news",
      wrong: [
        ["newses", "news は s で終わりますが、複数形ではなく数えられない名詞です。newses という形はありません。"],
        ["new", "new は形容詞(新しい)です。The のあとには名詞が必要です。"],
        ["newly", "副詞(最近)です。The のあとには名詞が必要です。"]
      ],
      why: "news(ニュース)は数えられない名詞です。s で終わっていても複数形ではありません。",
      point: "news は単数扱い。1つは a piece of news。",
      ja: "合併についての知らせは、みんなを驚かせました。" },
    { id: "grammar:078", topic: "cnt", lv: 3,
      s: "We thank everyone for the ____ provided during the renovation.", ans: "assistance",
      wrong: [
        ["assistances", "assistance は数えられない名詞で、複数形にしません。"],
        ["assisting", "assist の -ing の形で、「手伝うこと」という動作の意味です。the assisting provided では意味が通りません。"],
        ["assisted", "assist の過去分詞(手伝われた)で、the のあとの名詞としては合いません。"]
      ],
      why: "assistance(手助け)は数えられない名詞です。the assistance provided(提供された手助け)の形になります。",
      point: "assistance は数えられない名詞。provided は「提供された」と後ろから説明している。",
      ja: "改装中にお力添えくださった皆さまに感謝いたします。" },
    { id: "grammar:079", topic: "plu", lv: 1,
      s: "Two ____ from the Tokyo office will attend the meeting.", ans: "employees",
      wrong: [
        ["employee", "Two(2人の)のあとの名詞は複数形が必要です。employee は単数形です。"],
        ["employee's", "「従業員の」という持ち主を表す形で、「2人の従業員」という人数を表せません。"],
        ["employed", "動詞 employ(雇う)の過去分詞です。Two のあとには名詞が必要です。"]
      ],
      why: "Two(2つの)のあとには、複数形の名詞が来ます。employees です。",
      point: "2つ以上の数のあとは複数形(two employees)。",
      ja: "東京オフィスの従業員2人が会議に出席します。" },
    { id: "grammar:080", topic: "plu", lv: 1,
      s: "Each ____ must sign the form before the interview.", ans: "applicant",
      wrong: [
        ["applicants", "Each(それぞれの)のあとには単数形が来ます。複数形の applicants は合いません。"],
        ["applicants'", "複数の人の持ち物を表す形で、Each のあとの主語になる名詞ではありません。"],
        ["apply", "動詞(応募する)です。Each のあとには名詞が必要です。"]
      ],
      why: "Each のあとの名詞は、1人1人を表す単数形です。applicant(応募者)が入ります。",
      point: "each / every + 単数名詞。",
      ja: "応募者は、面接の前にそれぞれ書類に署名しなければなりません。" },
    { id: "grammar:081", topic: "plu", lv: 2,
      s: "The two ____ of the building are both open to the public.", ans: "entrances",
      wrong: [
        ["entrance", "two(2つの)のあとは複数形が必要です。entrance は単数形で、動詞 are とも合いません。"],
        ["entrance's", "「入口の」という所有を表す形で、主語になる名詞としては合いません。"],
        ["entering", "動詞 enter の -ing の形で、「入ること」の意味になり、both open(どちらも開いている)と合いません。"]
      ],
      why: "two と both(どちらも)があるので、複数形の entrances です。動詞も are になっています。",
      point: "two / both / several / many のあとは複数形。",
      ja: "そのビルの2つの入口は、どちらも一般に開放されています。" },
    { id: "grammar:082", topic: "plu", lv: 2,
      s: "We have received many ____ about the delayed shipment.", ans: "complaints",
      wrong: [
        ["complaint", "many のあとには複数形が来ます。complaint は単数形です。"],
        ["complaint's", "「苦情の」という所有を表す形で、many のあとの名詞としては合いません。"],
        ["complained", "動詞 complain(苦情を言う)の過去形です。many のあとには名詞が必要です。"]
      ],
      why: "many(多くの)のあとは複数形の名詞です。complaints(苦情)が入ります。",
      point: "many + 複数名詞 / much + 数えられない名詞。",
      ja: "配送の遅れについて、多くの苦情が寄せられています。" },
    { id: "grammar:083", topic: "plu", lv: 3,
      s: "One of our ____ will contact you within two days.", ans: "representatives",
      wrong: [
        ["representative", "One of(〜のうちの1人)のあとは複数形が来ます。representative は単数形です。"],
        ["representative's", "「担当者の」という所有を表す形で、One of のあとには使えません。"],
        ["representing", "動詞 represent の -ing の形で、One of our のあとの名詞としては合いません。"]
      ],
      why: "One of ～ の「～」は、複数形の名詞です。「私たちの担当者たちのうちの1人」という意味になります。",
      point: "one of + 複数名詞 + 単数の動詞。",
      ja: "担当者の1人が、2日以内にご連絡いたします。" },
    { id: "grammar:084", topic: "plu", lv: 3,
      s: "Several ____ were left on the desk after the meeting.", ans: "documents",
      wrong: [
        ["document", "Several(いくつかの)のあとには複数形が来ます。document は単数形で、were とも合いません。"],
        ["document's", "「書類の」という所有を表す形で、Several のあとの名詞としては合いません。"],
        ["documentary", "documentary は単数形です。Several のあとには複数形が必要です。"]
      ],
      why: "Several のあとは複数形で、動詞も were になっています。documents が入ります。",
      point: "several / a few / both のあとは複数形。",
      ja: "会議のあと、机の上に何枚かの書類が置き忘れられていました。" },
    { id: "grammar:085", topic: "plu", lv: 3,
      s: "The two ____ produced different results.", ans: "analyses",
      wrong: [
        ["analysis", "two のあとには複数形が必要です。analysis は単数形です。"],
        ["analysises", "analysis の複数形は analyses です。-es を付けた analysises という形はありません。"],
        ["analyst", "「分析する人」という別の意味の単数形で、two のあとには複数形が必要です。"]
      ],
      why: "analysis(分析)の複数形は analyses です。-is で終わる語は、複数形で -es になります。",
      point: "特別な複数形：analysis → analyses、crisis → crises。",
      ja: "2つの分析は、異なる結果を出しました。" },
    { id: "grammar:086", topic: "plu", lv: 2,
      s: "The conference includes a three-____ workshop on marketing.", ans: "day",
      wrong: [
        ["days", "ハイフンでつないで名詞を説明するとき、day は単数形のままにします。three-days とは言いません。"],
        ["days'", "「日々の」という所有の形で、ハイフンでつなぐ形には使いません。"],
        ["daily", "形容詞(毎日の)です。three-daily という言い方はありません。"]
      ],
      why: "three-day workshop(3日間の研修)のように、数字+名詞をハイフンでつなぐときは、名詞は単数形にします。",
      point: "a three-day trip / a ten-page report。数字のあとの名詞は単数形。",
      ja: "その会議には、マーケティングについての3日間のワークショップがあります。" },
    { id: "grammar:087", topic: "qty", lv: 2,
      s: "We have ____ time left, so please finish quickly.", ans: "little",
      wrong: [
        ["few", "few は数えられる名詞(複数形)に使います。time は数えられないので合いません。"],
        ["many", "many は数えられる名詞(複数形)に使います。time には使えません。"],
        ["a number of", "a number of は複数形の名詞に使います。time は数えられないので合いません。"]
      ],
      why: "time(時間)は数えられない名詞なので little です。little time は「ほとんどない」、a little time なら「少しある」という意味です。",
      point: "little / few は「ほとんどない」(否定的)、a little / a few は「少しある」(肯定的)。little は数えられない名詞(time, money)、few は数えられる複数名詞(seats, people)に使う。",
      ja: "残り時間がほとんどないので、急いで終えてください。" },
    { id: "grammar:088", topic: "qty", lv: 2,
      s: "____ of the participants completed the survey.", ans: "Most",
      wrong: [
        ["Much", "Much は数えられない名詞に使います。participants は複数形で、数えられます。"],
        ["Every", "Every のあとに of は続きません(Every one of ～ なら使えます)。"],
        ["Almost", "Almost は副詞で、of の前には置けません。Almost all of ～ の形なら使えます。"]
      ],
      why: "Most of ～ で「～のほとんど」です。participants(参加者)のような数えられる複数形にも使えます。",
      point: "most of / all of / some of + the + 名詞。almost は all や every と一緒に使う。",
      ja: "参加者のほとんどがアンケートに答えました。" },
    { id: "grammar:089", topic: "qty", lv: 3,
      s: "A number of applicants ____ interviewed on Monday.", ans: "were",
      wrong: [
        ["was", "A number of ～ は「たくさんの～」で、複数扱いです。was は単数用なので合いません。"],
        ["has been", "has been は単数用の形です。A number of ～ は複数扱いなので合いません。"],
        ["is", "is は単数用の形です。A number of ～ は複数扱いなので合いません。"]
      ],
      why: "A number of + 複数名詞 は「たくさんの～」で複数扱いなので were です。were interviewed は「面接された」という受け身(be動詞 + 過去分詞)です。",
      point: "a number of(たくさんの)は複数扱い、the number of(～の数)は単数扱い。受け身は be動詞 + 過去分詞(were interviewed)。",
      ja: "月曜日に、多数の応募者が面接を受けました。" },
    { id: "grammar:090", topic: "qty", lv: 2,
      s: "Only a ____ of the seats were still available.", ans: "few",
      wrong: [
        ["little", "a little は数えられない名詞に使います。seats は数えられる複数形です。"],
        ["much", "much は数えられない名詞に使い、「a much of」という形はありません。"],
        ["least", "least は「最も少ない」という意味で、「a least of」という形はありません。"]
      ],
      why: "a few of ～ で「～のうちのいくつか」です。Only a few は「ほんの少ししかない」という意味です。seats は数えられる複数形なので few を使います。",
      point: "a few は「少しある」、a のない few は「ほとんどない」。only a few は「ほんの少しだけ」と少なさを強める。数えられる名詞に使う(数えられない名詞は a little)。",
      ja: "座席は、ほんの数席だけが空いていました。" },
    { id: "grammar:091", topic: "tense", lv: 1,
      s: "Mr. Evans ____ the monthly report already.", ans: "has finished",
      wrong: [
        ["finish", "主語が Mr. Evans(1人)なので、現在形なら finishes になります。ここは「もう終えた」という意味で、動詞の形そのものが合いません。"],
        ["finishing", "finishing だけでは動詞の働きをしません。is finishing のように be動詞が必要です。"],
        ["to finish", "to finish は動詞の代わりにはなりません。文に動詞(述語)が必要です。"]
      ],
      why: "already は現在完了とよく使われる言葉です。ただし、文脈によっては過去形と一緒に使われることもあります。ここは「もう終えた」という今の状態なので、現在完了(has + 過去分詞)が自然です。",
      point: "現在完了 = have / has + 過去分詞。already, yet, just と相性がよい。",
      ja: "Evans さんは月次報告書をすでに仕上げました。" },
    { id: "grammar:092", topic: "tense", lv: 2,
      s: "The new manager ____ the company last Monday.", ans: "joined",
      wrong: [
        ["has joined", "last Monday のように「過去のはっきりした時」を表す言葉があるときは、現在完了ではなく過去形を使います。"],
        ["will join", "will join は未来のことです。last Monday(先週の月曜日)は過去なので合いません。"],
        ["is joining", "is joining は「いま加わろうとしている」という意味で、過去の last Monday とは合いません。"]
      ],
      why: "last Monday は過去のはっきりした時を表すので、動詞は過去形 joined にします。",
      point: "過去のはっきりした時(yesterday, last week, in 2020)→ 過去形。現在完了は使えない。",
      ja: "新しいマネージャーは先週の月曜日に入社しました。" },
    { id: "grammar:093", topic: "tense", lv: 3,
      s: "The train ____ already left when we reached the station.", ans: "had",
      wrong: [
        ["has", "has already left は「もう出た(いま)」の形です。when we reached(着いたとき)という過去の時点と合いません。"],
        ["was", "was already left という形はありません。left は「出発した」という意味の動詞の過去分詞です。"],
        ["will have", "will have は未来の形です。reached(着いた)という過去のことと合いません。"]
      ],
      why: "「着いた」という過去より前に、すでに「出発していた」ので、過去完了(had + 過去分詞)を使います。",
      point: "過去のある時点より前のこと → 過去完了(had + 過去分詞)。",
      ja: "私たちが駅に着いたときには、電車はすでに出発していました。" },
    { id: "grammar:094", topic: "tense", lv: 2,
      s: "At this time tomorrow, I ____ to Singapore.", ans: "will be flying",
      wrong: [
        ["was flying", "was flying は過去の「飛んでいた」です。tomorrow(明日)は未来なので合いません。"],
        ["have flown", "have flown は「飛んだことがある・飛び終えた」で、tomorrow(明日)と一緒には使えません。"],
        ["had flown", "had flown は過去のある時点より前のことを表します。tomorrow(明日)という未来とは合いません。"]
      ],
      why: "At this time tomorrow(明日のこの時間)は、未来のある時点で「〜している最中」を表す未来進行形(will be + -ing)がぴったりです。",
      point: "未来のある時点で「〜しているところ」→ will be + -ing。",
      ja: "明日のこの時間、私はシンガポールに向けて飛行機に乗っています。" },
    { id: "grammar:095", topic: "tense", lv: 1,
      s: "Mr. Davis ____ his report right now.", ans: "is writing",
      wrong: [
        ["write", "主語が Mr. Davis(1人)なので、現在形なら writes です。また right now(今まさに)には進行形が合います。"],
        ["wrote", "wrote は過去形です。right now(今まさに)は現在のことなので合いません。"],
        ["writing", "writing だけでは動詞になりません。be動詞(is)が必要です。"]
      ],
      why: "right now(今まさに)は「いま〜している最中」なので、現在進行形(is + -ing)を使います。",
      point: "right now, at the moment → 現在進行形(be動詞 + -ing)。",
      ja: "Davis さんは今まさに報告書を書いているところです。" },
    { id: "grammar:096", topic: "tense", lv: 2,
      s: "Over the past five years, the firm ____ its overseas offices from two to nine.", ans: "has expanded",
      wrong: [
        ["expands", "expands は「いつも広げる」という現在形です。over the past five years(この5年間で)は、いまにつながる期間なので合いません。"],
        ["will expand", "will expand は未来のことです。the past five years(この5年間)は過去からいままでの話です。"],
        ["had expanded", "had expanded は、過去のある時点より前のことを表します。ここにはそのような基準の時点がありません。"]
      ],
      why: "「この5年間で」は過去から今までの期間です。その間の変化は現在完了(has + 過去分詞)で表します。",
      point: "over the past + 期間 → 現在完了。",
      ja: "この5年間で、その会社は海外拠点を2つから9つに増やしました。" },
    { id: "grammar:097", topic: "tense", lv: 4,
      s: "The film ____ for two hours when the power went out.", ans: "had been running",
      wrong: [
        ["has been running", "has been running は「今までずっと続いている」という現在までの形です。when the power went out(停電したとき)という過去の時点と合いません。"],
        ["is running", "is running は現在進行形です。went out(停電した)という過去の話と合いません。"],
        ["will have been running", "will have been running は未来のある時点までの話です。停電は過去のことなので合いません。"]
      ],
      why: "停電した(過去)時点までの2時間「ずっと上映が続いていた」ので、過去完了進行形(had been + -ing)を使います。",
      point: "過去のある時点まで続いていた動作 → had been + -ing。",
      ja: "停電したとき、その映画は2時間上映され続けていました。" },
    { id: "grammar:098", topic: "tense", lv: 2,
      s: "Our department ____ be on the third floor, but it moved last year.", ans: "used to",
      wrong: [
        ["is used to", "is used to の後ろには、ふつう -ing の形が来ます。be on にはつながりません。"],
        ["uses to", "uses to という言い方はありません。「以前は〜だった」は used to を使います。"],
        ["using to", "using to という言い方はありません。「以前は〜だった」は used to です。"]
      ],
      why: "「以前は〜だった(いまは違う)」は used to + 動詞のもとの形で表します。but it moved(でも移った)という流れにも合います。",
      point: "used to + 動詞のもとの形 = 以前は〜だった。be used to + -ing = 〜に慣れている。",
      ja: "私たちの部署は以前は3階にありましたが、昨年移転しました。" },
    { id: "grammar:099", topic: "pass", lv: 1,
      s: "The new software ____ by our IT team last week.", ans: "was installed",
      wrong: [
        ["install", "install だけでは、「だれが何をした」という文になりません。「インストールされた」と言うには、was + 過去分詞が必要です。"],
        ["installing", "installing だけでは動詞になりません。be動詞が必要ですし、意味も「インストールされた」になりません。"],
        ["has installed", "has installed は「インストールした」という能動の形で、後ろに目的語(何を)が必要です。ここは「された」側の文です。"]
      ],
      why: "software(ソフトウェア)は「インストールされる」側です。by our IT team(ITチームによって)があるので、受動態(was + 過去分詞)にします。",
      point: "「〜される」= be動詞 + 過去分詞。by ～ で「だれによって」を表す。",
      ja: "新しいソフトウェアは、先週ITチームによってインストールされました。" },
    { id: "grammar:100", topic: "pass", lv: 2,
      s: "All visitors ____ to sign in at the front desk.", ans: "are asked",
      wrong: [
        ["asks", "主語 All visitors は複数なので、asks(3人称単数の形)は合いません。また、「求められる」側なので受動態が必要です。"],
        ["asking", "asking だけでは動詞になりません。be動詞が必要です。意味も「求められる」にはなりません。"],
        ["is asked", "受動態の形は合っていますが、主語 All visitors は複数なので be動詞は is ではなく are です。"]
      ],
      why: "visitors(訪問者)は「求められる」側なので受動態にします。主語が複数なので are asked です。",
      point: "受動態は主語に合わせて be動詞を選ぶ(複数 → are / were)。",
      ja: "訪問者は全員、受付で記帳するよう求められます。" },
    { id: "grammar:101", topic: "pass", lv: 3,
      s: "The main bridge is currently being ____ by city workers.", ans: "repaired",
      wrong: [
        ["repair", "being の後ろに動詞のもとの形は置けません。being + 過去分詞で「〜されているところ」を表します。"],
        ["repairing", "being repairing という形はありません。「修理されている」は being + 過去分詞(repaired)です。"],
        ["repairs", "being の後ろに repairs(3人称単数の形)は置けません。過去分詞が必要です。"]
      ],
      why: "橋は「修理されている最中」です。進行中の受動態は is / are being + 過去分詞で表します。",
      point: "「〜されているところ」= be動詞 + being + 過去分詞。",
      ja: "メインの橋は、現在、市の作業員によって修理されているところです。" },
    { id: "grammar:102", topic: "pass", lv: 3,
      s: "The accident ____ on Route 9 yesterday.", ans: "occurred",
      wrong: [
        ["was occurred", "occur(起こる)は、「〜される」の受動態にしない動詞です。was occurred という形は誤りです。"],
        ["has been occurred", "occur は受動態にしません。また、yesterday(昨日)があるので現在完了も合いません。"],
        ["is occurred", "occur は受動態にしません。また、yesterday は過去なので is では合いません。"]
      ],
      why: "occur(起こる)は「自然に起こる」という意味の動詞で、受動態にしません。yesterday があるので過去形 occurred です。",
      point: "occur, happen, arrive などは受動態にしない(自動詞)。",
      ja: "その事故は昨日、国道9号線で起こりました。" },
    { id: "grammar:103", topic: "pass", lv: 3,
      s: "The report needs to ____ before noon.", ans: "be reviewed",
      wrong: [
        ["review", "needs to review の後ろには目的語(何を)が必要です。報告書は「確認される」側なので、受動態にします。"],
        ["reviewing", "needs to の後ろは動詞のもとの形です。reviewing は合いません。"],
        ["have reviewed", "have reviewed は「確認し終えている」という能動の形で、目的語が必要です。報告書は「確認される」側です。"]
      ],
      why: "report(報告書)は「確認される」側です。to の後ろで受動態にするときは、to be + 過去分詞の形になります。",
      point: "to + be + 過去分詞 = 〜される(ように)。need to be done など。",
      ja: "その報告書は正午までに確認される必要があります。" },
    { id: "grammar:104", topic: "pass", lv: 2,
      s: "When ____ the new policy announced?", ans: "was",
      wrong: [
        ["did", "did の後ろには動詞のもとの形が来ます。announced(過去分詞)が続く形は誤りです。"],
        ["does", "does の後ろには動詞のもとの形が来ます。announced(過去分詞)が続く形は誤りです。"],
        ["were", "主語 the new policy は単数なので were は合いません。単数の過去は was です。"]
      ],
      why: "policy(方針)は「発表された」側です。疑問文の受動態は、be動詞(was)を主語の前に出します。主語は単数なので was です。",
      point: "受動態の疑問文 = be動詞 + 主語 + 過去分詞?",
      ja: "新しい方針はいつ発表されましたか。" },
    { id: "grammar:105", topic: "pass", lv: 4,
      s: "The building is said ____ in 1920.", ans: "to have been built",
      wrong: [
        ["to build", "to build は「建てる」という能動の形で、目的語が必要です。建物は「建てられた」側です。"],
        ["building", "is said の後ろに building だけを置く形はありません。"],
        ["to have built", "to have built は「建てた」という能動の形で、目的語が必要です。建物は「建てられた」側です。"]
      ],
      why: "建物は「建てられた」側で、しかも話している今より前のことです。完了形の受動 to have been + 過去分詞を使います。",
      point: "is said to have + 過去分詞 = 〜だったと言われている。受動態なら to have been + 過去分詞。",
      ja: "その建物は1920年に建てられたと言われています。" },
    { id: "grammar:106", topic: "inf", lv: 1,
      s: "The company plans ____ a new branch in Osaka.", ans: "to open",
      wrong: [
        ["open", "plan の後ろに動詞のもとの形だけを置くことはできません。plan は to + 動詞のもとの形を続けます。"],
        ["opening", "plan は -ing の形を続けません。plan to + 動詞のもとの形です。"],
        ["opened", "opened は過去形・過去分詞です。plan の後ろには to + 動詞のもとの形を使います。"]
      ],
      why: "plan は、後ろに to + 動詞の原形を続ける動詞です。plan to open で「開く予定だ」となります。",
      point: "plan / decide / hope / want + to + 動詞の原形。続ける形は動詞ごとに決まっている。",
      ja: "その会社は大阪に新しい支店を開く予定です。" },
    { id: "grammar:107", topic: "inf", lv: 2,
      s: "Ms. Reed enjoys ____ with international clients.", ans: "working",
      wrong: [
        ["to work", "enjoy の後ろは to + 動詞ではなく、-ing の形(動名詞)です。"],
        ["work", "enjoy の後ろに動詞のもとの形だけを置くことはできません。-ing の形にします。"],
        ["worked", "worked は過去形・過去分詞です。enjoy の後ろは -ing の形です。"]
      ],
      why: "enjoy は、-ing の形(動名詞)を続ける動詞です。「〜することを楽しむ」という意味になります。",
      point: "enjoy / avoid / finish / consider + -ing(to は不可)。",
      ja: "Reed さんは海外のお客様と仕事をするのを楽しんでいます。" },
    { id: "grammar:108", topic: "inf", lv: 2,
      s: "Please avoid ____ personal calls during working hours.", ans: "making",
      wrong: [
        ["to make", "avoid の後ろは to + 動詞ではなく、-ing の形(動名詞)です。"],
        ["make", "avoid の後ろに動詞のもとの形だけを置くことはできません。-ing の形にします。"],
        ["made", "made は過去形・過去分詞です。avoid の後ろは -ing の形です。"]
      ],
      why: "avoid(避ける)は、-ing の形(動名詞)を続けます。「〜することを避ける」という意味になります。",
      point: "avoid + -ing = 〜するのを避ける。",
      ja: "勤務時間中の私用電話は控えてください。" },
    { id: "grammar:109", topic: "inf", lv: 2,
      s: "Thank you for ____ us about the schedule change.", ans: "informing",
      wrong: [
        ["inform", "for は前置詞です。前置詞の後ろに動詞のもとの形は置けません。-ing の形にします。"],
        ["to inform", "for の後ろに to + 動詞は置けません。前置詞の後ろは -ing の形です。"],
        ["informed", "for の後ろに過去形は置けません。前置詞の後ろは -ing の形です。"]
      ],
      why: "for は前置詞なので、後ろには名詞か -ing の形(動名詞)が来ます。「知らせてくれてありがとう」となります。",
      point: "前置詞(for, by, after など)の後ろ → 名詞か -ing の形。",
      ja: "日程変更についてお知らせくださり、ありがとうございます。" },
    { id: "grammar:110", topic: "inf", lv: 3,
      s: "She sent the file by e-mail instead of ____ it by post.", ans: "mailing",
      wrong: [
        ["mail", "instead of は前置詞のまとまりです。後ろに動詞のもとの形は置けません。-ing の形にします。"],
        ["to mail", "instead of の後ろに to + 動詞は置けません。前置詞の後ろは -ing の形です。"],
        ["mailed", "instead of の後ろに過去形は置けません。前置詞の後ろは -ing の形です。"]
      ],
      why: "instead of(〜の代わりに)は前置詞のまとまりです。後ろは -ing の形(動名詞)になります。",
      point: "instead of / in addition to / without + -ing。",
      ja: "彼女は、そのファイルを郵送せず、メールで送りました。" },
    { id: "grammar:111", topic: "inf", lv: 3,
      s: "It is essential ____ all safety rules at the plant.", ans: "to follow",
      wrong: [
        ["follow", "It is essential の後ろに動詞のもとの形だけを置く形は誤りです。「〜することが大切」は to + 動詞のもとの形です。"],
        ["following", "It is essential の後ろに -ing の形を置く形は、ここでは合いません。to + 動詞のもとの形を使います。"],
        ["followed", "followed は過去形・過去分詞です。It is essential の後ろには合いません。"]
      ],
      why: "It is essential の It は形式主語です。実際に「何が不可欠なのか」を表すのは、後ろの to follow all safety rules です。",
      point: "It is + 形容詞 + to + 動詞の原形 = 〜することは…だ。この形では It を形式主語、to 不定詞を真主語と呼ぶ。",
      ja: "工場では、すべての安全規則に従うことが不可欠です。" },
    { id: "grammar:112", topic: "inf", lv: 3,
      s: "The old printer is not worth ____ any more.", ans: "repairing",
      wrong: [
        ["to repair", "worth の後ろは to + 動詞ではなく、-ing の形です。"],
        ["repaired", "worth の後ろに過去分詞は置けません。-ing の形にします。"],
        ["to be repaired", "worth の後ろに to be + 過去分詞は置けません。-ing の形にします。"]
      ],
      why: "worth(〜する価値がある)の後ろには、-ing の形(動名詞)が来ます。not worth repairing で「修理する価値がない」です。",
      point: "be worth + -ing = 〜する価値がある。",
      ja: "その古いプリンターは、もう修理する価値がありません。" },
    { id: "grammar:113", topic: "inf", lv: 3,
      s: "____ the deadline will require extra staff.", ans: "Meeting",
      wrong: [
        ["Meets", "文の先頭で主語になる動詞は、-ing の形にします。Meets は主語になれません。"],
        ["Met", "Met は過去形・過去分詞です。文の主語にはなれません。"],
        ["Meet", "Meet だけでは主語になりません。「〜すること」は -ing の形にします。"]
      ],
      why: "文の主語が「〜すること」のときは、-ing の形(動名詞)にします。Meeting the deadline で「締め切りを守ること」です。",
      point: "動名詞(-ing)は「〜すること」として主語になれる。",
      ja: "締め切りを守るには、追加の人員が必要になります。" },
    { id: "grammar:114", topic: "part", lv: 2,
      s: "The audience was ____ by the long speech.", ans: "bored",
      wrong: [
        ["boring", "boring は「退屈させる」という意味です。聴衆は退屈させられた側なので、「退屈した」の bored を使います。"],
        ["bore", "bore は動詞のもとの形です。was の後ろには置けません。"],
        ["bores", "bores は 3人称単数の現在形です。was の後ろには置けません。"]
      ],
      why: "聴衆は話によって「退屈させられた」側です。人の気持ちを表すときは、過去分詞(-ed)の bored を使います。",
      point: "人の気持ち → -ed(bored)。気持ちを起こさせるもの → -ing(boring)。",
      ja: "聴衆は、その長い演説にうんざりしていました。" },
    { id: "grammar:115", topic: "part", lv: 1,
      s: "Please review the ____ document before the meeting.", ans: "attached",
      wrong: [
        ["attach", "attach は動詞のもとの形です。document を説明する言葉としては使えません。"],
        ["attaching", "attaching は「添付している」という意味で、書類が自分で添付することになり、合いません。"],
        ["attaches", "attaches は 3人称単数の現在形で、名詞の前には置けません。"]
      ],
      why: "書類は「添付された」ものです。名詞の前で「〜された」を表すときは、過去分詞(attached)を使います。",
      point: "名詞を説明する過去分詞 = 「〜された」。the attached file / document。",
      ja: "会議の前に、添付の書類に目を通してください。" },
    { id: "grammar:116", topic: "part", lv: 2,
      s: "Anyone ____ the lab must wear a safety badge.", ans: "entering",
      wrong: [
        ["entered", "entered だけでは、Anyone の後ろで「〜する人」を表せません。-ing の形が必要です。"],
        ["enters", "enters を置くと、Anyone の後ろに動詞が2つ並び、must wear と合わせて文として成立しません。"],
        ["enter", "enter を置くと、Anyone の後ろに動詞が2つ並び、must wear と合わせて文として成立しません。"]
      ],
      why: "Anyone を後ろから説明して「その研究室に入る人」とするには、現在分詞(-ing)の entering を使います。",
      point: "名詞 + -ing + 〜 = 〜している(する)名詞。",
      ja: "研究室に入る人は全員、安全バッジを着用しなければなりません。" },
    { id: "grammar:117", topic: "part", lv: 3,
      s: "____ the instructions carefully, Ms. Gray assembled the desk in an hour.", ans: "Following",
      wrong: [
        ["Followed", "Followed は過去分詞で、「〜された」という意味です。Ms. Gray が「従った」側なので合いません。"],
        ["Follow", "Follow だけでは、文の前に置いて「〜して」という意味になりません。-ing の形が必要です。"],
        ["To following", "To の後ろに -ing の形は置けません。To following という形は誤りです。"]
      ],
      why: "Ms. Gray が「従って」組み立てたので、「〜して」を表す分詞構文(-ing)の Following を使います。",
      point: "分詞構文: -ing + 〜, 主語 + 動詞 = 〜して、…する。",
      ja: "説明書に注意深く従って、Gray さんは1時間で机を組み立てました。" },
    { id: "grammar:118", topic: "part", lv: 3,
      s: "While ____ the report, I noticed several errors.", ans: "reviewing",
      wrong: [
        ["reviewed", "この文では I が確認する側なので、能動の意味を表す reviewing が適切です。reviewed は「確認された」側を表します。"],
        ["review", "While の後ろに動詞のもとの形だけを置く形は誤りです。-ing の形が必要です。"],
        ["to review", "While の後ろに to + 動詞は置けません。-ing の形にします。"]
      ],
      why: "主節の主語 I と、報告書を確認する人が同じです。while I was reviewing the report の「I was」を省略して、while reviewing the report とできます。",
      point: "主節と主語が同じ場合、接続詞 + 主語 + be動詞を省略して、while + -ing などの形にできることがある。",
      ja: "報告書を確認している間に、私はいくつか誤りに気づきました。" },
    { id: "grammar:119", topic: "part", lv: 3,
      s: "____ to improve her sales, Ms. Tanaka enrolled in a course.", ans: "Hoping",
      wrong: [
        ["Hoped", "Hoped は過去形・過去分詞です。文の前に置いて「〜して」を表す形としては合いません。"],
        ["Hope", "Hope だけでは、文の前に置いて「〜して」という意味になりません。-ing の形が必要です。"],
        ["Hopes", "Hopes は 3人称単数の現在形です。文の前に置く形としては誤りです。"]
      ],
      why: "「〜したいと思って」という理由を表す分詞構文(-ing)です。主語が「望む」側なので Hoping を使います。",
      point: "分詞構文(-ing)は理由などを表せる。",
      ja: "売上を伸ばしたいと考え、Tanaka さんは講座に申し込みました。" },
    { id: "grammar:120", topic: "part", lv: 4,
      s: "____ the training, Ms. Wu is now qualified to manage the team.", ans: "Having completed",
      wrong: [
        ["Completed", "Completed は過去分詞で「完了された」という受け身です。Ms. Wu は研修を修了した側なので合いません。"],
        ["Being completed", "Being completed は「完了されている」という受け身で、意味が合いません。"],
        ["Completes", "Completes は 3人称単数の現在形です。文の前に置いて「〜して」を表す形としては誤りです。"]
      ],
      why: "「今、資格がある」より前に研修を修了しています。主節より前に完了したことは Having + 過去分詞で表します。",
      point: "完了形の分詞構文は、主節より前に完了した動作を表す。(Having + 過去分詞)",
      ja: "必要な研修を修了したため、Wu さんは現在チームを管理する資格を持っています。" },
    { id: "grammar:121", topic: "comp", lv: 1,
      s: "This laptop is ____ than the old one.", ans: "lighter",
      wrong: [
        ["light", "than(〜より)があるので、比べる形(比較級)が必要です。light のままでは「より軽い」になりません。"],
        ["lightest", "lightest は最上級で「いちばん軽い」です。than を使う比べ方には合いません。"],
        ["the lighter", "than を使う比べ方では、lighter の前に the は付けません。"]
      ],
      why: "than(〜より)があるときは、2つを比べる形(比較級)にします。短い語は -er を付けて lighter です。",
      point: "〜 + than = 比較級(短い語は -er、長い語は more + 原形)。",
      ja: "このノートパソコンは、古いものより軽いです。" },
    { id: "grammar:122", topic: "comp", lv: 2,
      s: "Of the three plans, Plan B is by far the ____ expensive.", ans: "least",
      wrong: [
        ["lesser", "lesser は「小さいほうの」という別の意味の形容詞で、expensive の前には置けません。"],
        ["little", "little を the little expensive の形では使えません。「いちばん〜でない」は least を使います。"],
        ["lessen", "lessen は「減らす」という動詞です。expensive の前には置けません。"]
      ],
      why: "3つの中で「いちばん高くない」と言うときは、the least + 形容詞を使います。least は little の最上級です。",
      point: "the least + 形容詞 = いちばん〜でない。the most + 形容詞 = いちばん〜。",
      ja: "3つの案のうち、B案が断然いちばん安いです。" },
    { id: "grammar:123", topic: "comp", lv: 2,
      s: "The new model is ____ more reliable than the previous one.", ans: "much",
      wrong: [
        ["very", "very は more reliable のような比較級を強めることができません。"],
        ["so", "so は so much more reliable のように much と組むなら使えますが、so だけを more reliable の前に置くことはできません。"],
        ["too", "too は more reliable のような比較級を強めることができません。"]
      ],
      why: "much は比較級を強めて「はるかに」の意味にします。much, far, even, still などが使えます。",
      point: "比較級を強める言葉: much, far, even, still(very は不可)。",
      ja: "新モデルは、前のモデルよりずっと信頼できます。" },
    { id: "grammar:124", topic: "comp", lv: 1,
      s: "Our sales this year are higher ____ last year.", ans: "than",
      wrong: [
        ["that", "that は「比べる相手」を導く言葉ではありません。higher の後ろは than です。"],
        ["as", "as は as 〜 as の形で使います。higher(比較級)の後ろには than が必要です。"],
        ["from", "from は「〜から」という意味で、比べる相手を表す言葉ではありません。"]
      ],
      why: "higher のような比較級の後ろには、比べる相手を導く than が来ます。",
      point: "比較級 + than = 〜より…。",
      ja: "今年の売上は昨年より高いです。" },
    { id: "grammar:125", topic: "comp", lv: 2,
      s: "The new office is not ____ spacious as the old one.", ans: "as",
      wrong: [
        ["than", "not 〜 than という形はありません。「同じくらい〜でない」は not as 〜 as です。"],
        ["more", "more spacious の後ろには than が来ます。後ろが as なので合いません。"],
        ["much", "much spacious という形はありません。ここは not as 〜 as の形です。"]
      ],
      why: "「〜ほど…ではない」は not as + 形容詞 + as で表します。後ろに as があるので、前も as です。",
      point: "as + 形容詞 + as = 〜と同じくらい…。not as 〜 as = 〜ほど…ではない。",
      ja: "新しい事務所は、古い事務所ほど広くありません。" },
    { id: "grammar:126", topic: "comp", lv: 3,
      s: "The more you practice, the ____ you become.", ans: "better",
      wrong: [
        ["best", "best は最上級で「いちばん」です。the + 比較級, the + 比較級 の形には合いません。"],
        ["good", "good は原級です。the + 比較級 の形にするので、good のままでは合いません。"],
        ["well", "well は原級です。「上手になる」の意味では、比較級 better が必要です。"]
      ],
      why: "「〜すればするほど…」は、the + 比較級, the + 比較級 の形です。前が the more なので、後ろも比較級 the better にします。",
      point: "the + 比較級, the + 比較級 = 〜すればするほど…。",
      ja: "練習すればするほど、上達します。" },
    { id: "grammar:127", topic: "comp", lv: 2,
      s: "Our new warehouse is twice as ____ as the old one.", ans: "large",
      wrong: [
        ["larger", "as 〜 as の間には、比較級ではなく原級(large)を入れます。"],
        ["largest", "as 〜 as の間に最上級は入りません。原級の large です。"],
        ["more large", "as 〜 as の間に more は入りません。原級の large を使います。"]
      ],
      why: "「〜の2倍…」は twice as + 原級 + as の形です。as 〜 as の間は、形容詞をそのままの形(原級)にします。",
      point: "twice as + 原級 + as = 〜の2倍…。as 〜 as の間は原級。",
      ja: "新しい倉庫は、古いものの2倍の広さです。" },
    { id: "grammar:128", topic: "comp", lv: 3,
      s: "Our new design is far superior ____ the old one.", ans: "to",
      wrong: [
        ["than", "superior は than ではなく to を使います。(superior to 〜 = 〜より優れている)"],
        ["as", "as は superior の後ろに使いません。superior の後ろは to です。"],
        ["from", "from は superior の後ろに使いません。superior の後ろは to です。"]
      ],
      why: "superior(優れている)や inferior(劣っている)は、比べる相手の前に than ではなく to を使います。",
      point: "superior to 〜 / inferior to 〜 / prefer A to B は than ではなく to。",
      ja: "新しいデザインは、古いものよりはるかに優れています。" },
    { id: "grammar:129", topic: "conj", lv: 2,
      s: "The product is expensive. ____, it is very durable.", ans: "However",
      wrong: [
        ["Because", "Because は従属接続詞で、後ろの節を別の文(主節)につなぐ言葉です。ここは後ろが独立した文なので使えません。"],
        ["Although", "Although は従属接続詞で、後ろの節を別の文(主節)につなぐ言葉です。独立した文の前には置けません。"],
        ["Unless", "Unless は従属接続詞で「〜でない限り」の意味です。独立した文の前には置けず、意味も合いません。"]
      ],
      why: "However は接続副詞で、前の文と対比する内容をつなぎ、後ろに独立した文を続けられます。Because や Although は従属接続詞で、節を別の文につなぐ言葉です。",
      point: "However = 接続副詞(前の文と対比)。Because / Although = 従属接続詞(節と節をつなぐ)。",
      ja: "その製品は高価です。しかし、とても丈夫です。" },
    { id: "grammar:130", topic: "conj", lv: 3,
      s: "We must reduce costs. ____, the company may not survive.", ans: "Otherwise",
      wrong: [
        ["Although", "Although は従属接続詞で、後ろの節を別の文につなぐ言葉です。独立した文の前には適しません。"],
        ["Because", "Because は従属接続詞で、後ろの節を別の文につなぐ言葉です。独立した文の前には適しません。"],
        ["Unless", "Unless は従属接続詞で「〜でない限り」の意味です。独立した文の前には適しません。"]
      ],
      why: "Otherwise は「そうしなければ」の意味で、前の文をしなかった場合の結果を示す副詞です。",
      point: "Otherwise, 〜 = そうしなければ〜(副詞)。",
      ja: "経費を減らさねば。さもなくば会社は存続できないかもしれません。" },
    { id: "grammar:131", topic: "conj", lv: 2,
      s: "Please speak clearly ____ everyone can hear you.", ans: "so that",
      wrong: [
        ["so as", "so as の後ろには、to + 動詞の原形が続きます。everyone can hear のような文は続きません。"],
        ["in order", "in order の後ろには、to + 動詞の原形が続きます。文は続きません。"],
        ["because of", "because of の後ろには名詞が来ます。everyone can hear のような文は続きません。"]
      ],
      why: "「〜するように」と目的を表し、後ろに文(主語 + 動詞)を続けられるのは so that です。",
      point: "so that + 主語 + 動詞 = 〜するように。so as to / in order to + 動詞の原形。",
      ja: "みんなに聞こえるように、はっきり話してください。" },
    { id: "grammar:132", topic: "conj", lv: 2,
      s: "The software is not only fast ____ also easy to use.", ans: "but",
      wrong: [
        ["so", "not only の後ろは so ではなく but also の形で使います。"],
        ["or", "not only の後ろは or ではなく but also の形で使います。"],
        ["than", "than は比べるときの言葉です。not only 〜 but also の形には合いません。"]
      ],
      why: "not only A but also B で「A だけでなく B も」という意味です。決まった組み合わせで覚えます。",
      point: "not only A but also B = A だけでなく B も。",
      ja: "そのソフトは速いだけでなく、使いやすくもあります。" },
    { id: "grammar:133", topic: "conj", lv: 3,
      s: "Please bring an umbrella ____ it rains.", ans: "in case",
      wrong: [
        ["in case of", "in case of の後ろには名詞が来ます。it rains のような文は続きません。"],
        ["because of", "because of の後ろには名詞が来ます。it rains のような文は続きません。"],
        ["instead of", "instead of の後ろには名詞か -ing の形が来ます。文は続きません。"]
      ],
      why: "「雨が降るといけないから」と、備えを表すのは in case です。後ろには文(it rains)が続きます。",
      point: "in case + 文 = 〜といけないから。in case of + 名詞 = 〜の場合には。",
      ja: "雨が降るといけないので、傘を持ってきてください。" },
    { id: "grammar:134", topic: "conj", lv: 1,
      s: "Both Ms. Ito ____ Mr. Lee attended the workshop.", ans: "and",
      wrong: [
        ["or", "both は or ではなく and と組み合わせて使います。"],
        ["nor", "nor は neither と組み合わせて使います。both とは使いません。"],
        ["but", "both は but ではなく and と組み合わせて使います。"]
      ],
      why: "both A and B で「A も B も両方」という意味です。決まった組み合わせです。",
      point: "both A and B = A も B も両方。",
      ja: "Ito さんも Lee さんも、そのワークショップに出席しました。" },
    { id: "grammar:135", topic: "conj", lv: 2,
      s: "The shipment has ____ arrived, so you can pick it up.", ans: "just",
      wrong: [
        ["yet", "yet は否定文や疑問文で使います。肯定の文に has yet arrived とは言いません。"],
        ["ever", "ever は「今までに」という意味で、「ちょうど届いた」という意味にはなりません。"],
        ["still", "still は「まだ〜している」という意味です。has still arrived という形では使いません。"]
      ],
      why: "has と過去分詞の間に入れて、「ちょうど〜したところ」を表す副詞は just です。",
      point: "has just + 過去分詞 = ちょうど〜したところ。",
      ja: "荷物はちょうど届いたので、受け取れます。" },
    { id: "grammar:136", topic: "conj", lv: 3,
      s: "The instructions were ____ clear that no one had any questions.", ans: "so",
      wrong: [
        ["such", "such は名詞の前に付く言葉です。clear(形容詞)の前には so を使います。"],
        ["too", "too は「〜すぎる」という意味で、that 以下の「とても〜なので…」にはなりません。"],
        ["enough", "enough は形容詞の後ろに置きます。clear の前には置きません。"]
      ],
      why: "「とても〜なので…」は、so + 形容詞 + that + 文 の形です。clear は形容詞なので so を使います。",
      point: "so + 形容詞 + that 〜 = とても…なので〜。such + 名詞 + that 〜。",
      ja: "説明がとても分かりやすかったので、だれも質問がありませんでした。" },
    { id: "grammar:137", topic: "agr", lv: 1,
      s: "The manager ____ the report every Friday.", ans: "reviews",
      wrong: [
        ["review", "主語 The manager は1人(単数)です。現在形では動詞に s を付けて reviews にします。"],
        ["reviewing", "reviewing だけでは動詞になりません。be動詞が必要です。"],
        ["have reviewed", "主語 The manager は単数なので have は合いません。また every Friday は習慣を表します。"]
      ],
      why: "主語 The manager は1人(単数)で、every Friday(毎週金曜)は習慣です。現在形の動詞に s を付けて reviews にします。",
      point: "主語が単数(he / she / it など)の現在形 → 動詞に s。",
      ja: "マネージャーは毎週金曜日に報告書を確認します。" },
    { id: "grammar:138", topic: "agr", lv: 2,
      s: "A list of new products ____ attached to this e-mail.", ans: "is",
      wrong: [
        ["are", "主語は A list(1つ)です。of new products は list を説明しているだけなので、be動詞は is です。"],
        ["were", "主語は A list(単数)なので were は合いません。"],
        ["have been", "主語は A list(単数)なので have been は合いません。"]
      ],
      why: "主語は A list(リスト1つ)です。of new products は後ろからの説明で、動詞の形は list に合わせます。単数なので is です。",
      point: "動詞は、名詞 + of 〜 の「名詞」(主語の中心)に合わせる。",
      ja: "新製品のリストが、このメールに添付されています。" },
    { id: "grammar:139", topic: "agr", lv: 2,
      s: "There ____ several errors in the invoice.", ans: "are",
      wrong: [
        ["is", "errors は複数なので、be動詞は is ではなく are です。There is / are の後ろの名詞に合わせます。"],
        ["was", "errors は複数で、was は単数用です。"],
        ["has", "There has という形はありません。There is / are を使います。"]
      ],
      why: "There is / are の後ろの名詞が、本当の主語です。errors は複数なので are を使います。",
      point: "There + be動詞 + 名詞 → be動詞は後ろの名詞に合わせる。",
      ja: "請求書にはいくつか間違いがあります。" },
    { id: "grammar:140", topic: "agr", lv: 3,
      s: "Neither the director nor the managers ____ the new plan.", ans: "support",
      wrong: [
        ["supports", "近いほうの managers は複数なので、s の付く supports は合いません。"],
        ["supporting", "supporting だけでは動詞になりません。"],
        ["has supported", "has は単数用です。近いほうの managers は複数なので合いません。"]
      ],
      why: "neither A nor B は、動詞に近いほうの名詞に合わせます。近いのは複数の the managers なので support です。",
      point: "neither A nor B / either A or B → 動詞は近いほうの名詞に合わせる。",
      ja: "部長もマネージャーたちも、新しい計画を支持していません。" },
    { id: "grammar:141", topic: "agr", lv: 3,
      s: "The number of applicants ____ increased this year.", ans: "has",
      wrong: [
        ["have", "主語の中心は number(単数)なので、have は合いません。"],
        ["are", "主語の中心は number(単数)なので、are は合いません。"],
        ["were", "were は、this year があるからではなく、主語が単数なので合いません。"]
      ],
      why: "The number of 〜 は「〜の数」で、主語の中心は number(単数)です。現在完了は has increased になります。",
      point: "The number of 〜 = 〜の数(単数扱い)。A number of 〜 = 多数の〜(複数扱い)。",
      ja: "応募者の数は、今年増えました。" },
    { id: "grammar:142", topic: "agr", lv: 4,
      s: "Mr. Ito, along with his team members, ____ attending the conference.", ans: "is",
      wrong: [
        ["are", "along with 〜 は主語を増やしません。主語は Mr. Ito(1人)なので、are は合いません。"],
        ["were", "主語は Mr. Ito(単数)なので、複数用の were は合いません。"],
        ["have", "have attending という形は文法的に成立しません。進行形は be動詞 + -ing です。"]
      ],
      why: "along with 〜 は「〜と一緒に」の意味で、主語の数を変えません。主語の中心は Mr. Ito なので、単数の is です。",
      point: "along with / as well as / together with 〜 は、動詞を最初の主語に合わせる。",
      ja: "Ito さんは、チームメンバーとともに会議に出席する予定です。" },
    { id: "grammar:143", topic: "rel", lv: 3,
      s: "Please check ____ is written in the contract.", ans: "what",
      wrong: [
        ["that", "that の前には、説明される名詞(先行詞)が必要です。ここには名詞がないので、that は合いません。"],
        ["whom", "whom は人を表し、目的語になる形です。is written の主語としては合いません。"],
        ["whose", "whose は「〜の」という意味で、後ろに名詞が来ます。ここは is written の主語が必要です。"]
      ],
      why: "what is written は「書かれていること」です。what 自体に「〜すること」の意味が含まれ、前に名詞(先行詞)を置く必要はありません。",
      point: "what = the thing(s) that。先行詞を含むので、前に名詞はいらない。",
      ja: "契約書に書かれていることを確認してください。" },
    { id: "grammar:144", topic: "rel", lv: 3,
      s: "The colleague with ____ I worked on the project has retired.", ans: "whom",
      wrong: [
        ["who", "前置詞 with の直後には、who ではなく whom を使います。"],
        ["which", "which は人には使いません。colleague は人なので合いません。"],
        ["whose", "whose は後ろに名詞が来ます。with whose I worked という形はありません。"]
      ],
      why: "空欄の前に前置詞 with があるので、目的格の whom を使います。with whom I worked は、フォーマルな語順です。",
      point: "前置詞 + 関係代名詞(人)= whom。話し言葉では the colleague who I worked with とも言う。",
      ja: "いっしょにそのプロジェクトで働いた同僚は、退職しました。" },
    { id: "grammar:145", topic: "rel", lv: 2,
      s: "The day ____ the system will be updated has not been decided.", ans: "when",
      wrong: [
        ["where", "where は場所に使います。day(日)は時なので合いません。"],
        ["which", "which だけでは、後ろの文(the system will be updated)に「いつ」の意味が足りません。on which なら使えます。"],
        ["whose", "whose は「〜の」という意味で、後ろに名詞が来ます。ここには合いません。"]
      ],
      why: "day(日)のような「時」を表す名詞の後ろで、「その日に」の意味をつなぐ言葉は when です。",
      point: "時(day, time, year)→ when。場所 → where。理由 → why。",
      ja: "システムを更新する日は、まだ決まっていません。" },
    { id: "grammar:146", topic: "rel", lv: 3,
      s: "That is the reason ____ we changed the schedule.", ans: "why",
      wrong: [
        ["where", "where は場所に使います。reason(理由)には合いません。"],
        ["when", "when は時に使います。reason(理由)には合いません。"],
        ["what", "what の前には名詞を置けません。reason の後ろには why を使います。"]
      ],
      why: "reason(理由)の後ろで「その理由で」の意味をつなぐ言葉は why です。",
      point: "reason + why 〜 = 〜する理由。",
      ja: "それが、私たちが日程を変更した理由です。" },
    { id: "grammar:147", topic: "rel", lv: 3,
      s: "Ms. Kato, ____ is our sales director, will lead the meeting.", ans: "who",
      wrong: [
        ["that", "カンマの後ろで説明を足すときは、that は使えません。人なら who を使います。"],
        ["whom", "whom は目的語になる形です。後ろの is の主語が必要なので who です。"],
        ["which", "which は人には使いません。Ms. Kato は人です。"]
      ],
      why: "カンマの後ろで人の説明を足すとき、主語になる関係代名詞は who です。この場合 that は使えません。",
      point: "カンマの後ろの関係代名詞は that 不可。人は who、物は which。",
      ja: "営業部長の Kato さんが、会議を進行します。" },
    { id: "grammar:148", topic: "rel", lv: 2,
      s: "Everything ____ you need is in this folder.", ans: "that",
      wrong: [
        ["what", "what は先行詞を含む関係代名詞なので、Everything の後ろに重ねて置けません。"],
        ["who", "who は人に使います。Everything は物なので合いません。"],
        ["whose", "whose は「〜の」という意味で、後ろに名詞が来ます。ここには合いません。"]
      ],
      why: "that は need の目的語になる関係代名詞です。目的語の関係代名詞は省略できるので、Everything you need is in this folder. も正しい文です。",
      point: "all / everything / anything の後ろは that。目的語の that は省略できる。",
      ja: "必要なものはすべて、このフォルダーに入っています。" },
    { id: "grammar:149", topic: "rel", lv: 4,
      s: "She is an employee ____ I believe deserves a promotion.", ans: "who",
      wrong: [
        ["whom", "I believe を取り除くと、「〜が昇進に値する」と、who が deserves の主語になります。主語の働きなので whom は誤りです。"],
        ["whose", "whose は「〜の」という意味で、後ろに名詞が来ます。ここには合いません。"],
        ["which", "which は人には使いません。employee は人です。"]
      ],
      why: "I believe は「私は〜と思う」という挿入です。取り除くと、she is an employee who deserves a promotion となり、who が deserves の主語です。",
      point: "I believe / I think が入っても、関係代名詞は後ろの動詞との関係で決める。",
      ja: "彼女は、昇進に値すると私が思う従業員です。" },
    { id: "grammar:150", topic: "rel", lv: 2,
      s: "The firm, ____ clients include several banks, was founded in 1998.", ans: "whose",
      wrong: [
        ["that", "カンマの後ろで説明を足すときは、that は使えません。また that は「〜の」の意味になりません。"],
        ["whom", "whom は人を表す目的語の形で、「〜の」の意味にはなりません。"],
        ["which", "which は所有を表せません。「その会社の顧客」という関係が作れないので、この文には適しません。"]
      ],
      why: "whose は「その会社の〜」と所有を表します。whose は人だけでなく、会社や物にも使えます。",
      point: "whose + 名詞 = その〜の…。人にも会社・物にも使える。",
      ja: "その会社は、顧客にいくつかの銀行を含み、1998年に設立されました。" },
    { id: "grammar:151", topic: "cond", lv: 2,
      s: "If I ____ you, I would accept the offer.", ans: "were",
      wrong: [
        ["am", "「もし私があなたなら」は、現実とは違う仮定です。この場合 If の後ろは過去の形(were)にします。"],
        ["be", "If I be という形は、ふつうの会話や仕事の文では使いません。仮定の話では were にします。"],
        ["will be", "If の後ろに will は置きません。また、現実と違う仮定には were を使います。"]
      ],
      why: "「もし私があなたなら」は、現実とは違う仮定です。If の後ろは過去の形にし、be動詞は主語に関係なく were を使います。",
      point: "現実と違う仮定(いま) → If + 過去形(be動詞は were), 主語 + would + 動詞の原形。",
      ja: "もし私があなたなら、その申し出を受けるでしょう。" },
    { id: "grammar:152", topic: "cond", lv: 2,
      s: "If we had more staff, we ____ the project sooner.", ans: "would finish",
      wrong: [
        ["will finish", "If we had(過去形)は、現実と違う仮定です。後ろは will ではなく would にします。"],
        ["finishing", "finishing だけでは動詞になりません。仮定の文の主節には would + 動詞の原形が必要です。"],
        ["to finish", "to finish だけでは動詞になりません。仮定の文の主節には would + 動詞の原形が必要です。"]
      ],
      why: "If we had(過去形)は、「いま人手が足りない」という現実と違う仮定です。主節は would + 動詞の原形にします。",
      point: "If + 過去形, 主語 + would + 動詞の原形 = もし〜なら…するのに。",
      ja: "もっと人手があれば、そのプロジェクトをもっと早く終えられるのに。" },
    { id: "grammar:153", topic: "cond", lv: 3,
      s: "If the supplier had delivered on time, we ____ the deadline.", ans: "would have met",
      wrong: [
        ["will meet", "If の後ろが had delivered(過去完了)なので、主節は would have + 過去分詞です。will meet は合いません。"],
        ["meeting", "meeting だけでは動詞になりません。主節には would have + 過去分詞が必要です。"],
        ["to meet", "to meet だけでは動詞になりません。主節には would have + 過去分詞が必要です。"]
      ],
      why: "If の後ろが had + 過去分詞なので、「過去に実際はそうならなかった」ことの仮定です。主節は would have + 過去分詞にします。",
      point: "If + had + 過去分詞, 主語 + would have + 過去分詞 = もし〜だったら…だったのに。",
      ja: "もし納入業者が時間どおりに納品していたら、私たちは納期に間に合ったでしょう。" },
    { id: "grammar:154", topic: "cond", lv: 3,
      s: "I wish I ____ more time to prepare.", ans: "had",
      wrong: [
        ["have", "I wish の後ろで、今の現実と違う願いを言うときは過去形(had)を使います。have は現在の事実を表すので合いません。"],
        ["will have", "I wish の後ろの will have は、「今の願い」を表す形としては合いません。過去形 had を使います。"],
        ["would have", "would have は、ここでは「今の願い」を表す形として合いません。過去形 had を使います。"]
      ],
      why: "I wish + 過去形は、現在の現実と異なる願いを表します。「今、準備する時間がもっとあればいいのに」なので had です。",
      point: "I wish + 過去形 = 〜だったらいいのに(いまの願い)。",
      ja: "準備する時間がもっとあればいいのに。" },
    { id: "grammar:155", topic: "cond", lv: 1,
      s: "If you ____ any questions, please contact our office.", ans: "have",
      wrong: [
        ["will have", "ふつうの条件文では、If の後ろは will ではなく現在形にします。(特別な用法を除きます。)"],
        ["would have", "このふつうの条件文では、If の後ろは would ではなく現在形にします。"],
        ["having", "having だけでは動詞になりません。If の後ろには主語 + 動詞が続きます。"]
      ],
      why: "ふつうの条件文では、未来のことでも If の後ろは現在形にします。「もし質問があれば」は have です。",
      point: "ふつうの条件文 → If + 現在形, 〜(未来のことでも現在形)。",
      ja: "ご質問があれば、事務所までご連絡ください。" },
    { id: "grammar:156", topic: "cond", lv: 4,
      s: "____ you need further assistance, please call us.", ans: "Should",
      wrong: [
        ["Would", "Would you need は疑問文の語順としては存在します。ただし「もし〜なら」の条件を表す倒置にはならず、Should you need が使われます。"],
        ["Could", "Could you need は疑問文の語順としては存在します。ただし「もし〜なら」の条件を表す倒置にはならず、Should you need が使われます。"],
        ["Did", "Did you need は「必要でしたか」という疑問文としては成り立ちますが、今回の「もし〜なら」とは意味が違います。"]
      ],
      why: "If you should need を倒置すると Should you need になります。かたい言い方の「もし〜なら」です。",
      point: "Should + 主語 + 動詞 = もし〜なら(If you should 〜 の省略)。",
      ja: "さらにお手伝いが必要でしたら、お電話ください。" },
    { id: "grammar:157", topic: "cond", lv: 3,
      s: "Unless you ____ the form by Friday, your application will not be processed.", ans: "submit",
      wrong: [
        ["don't submit", "Unless に don't を加えると、否定が打ち消し合い、意味が変わります。「提出する場合」という意味になってしまいます。"],
        ["won't submit", "条件を表す節では、未来のことでも will ではなく現在形にするのがふつうです。won't を加えると意味も変わります。"],
        ["will submit", "条件を表す節では、未来のことでも will ではなく現在形(submit)にするのがふつうです。"]
      ],
      why: "unless は「〜しない限り」の意味です。「金曜日までに提出しない限り」なので submit を使います。",
      point: "unless = 〜しない限り(if 〜 not の意味)。後ろは現在形。",
      ja: "金曜日までに用紙を提出しない限り、あなたの申請は処理されません。" },
    { id: "grammar:158", topic: "cond", lv: 4,
      s: "I would rather you ____ the report today.", ans: "submitted",
      wrong: [
        ["will submit", "would rather you の後ろは、ふつう過去形にします。will submit は合いません。"],
        ["submitting", "would rather you の後ろは、ふつう過去形にします。submitting だけでは動詞になりません。"],
        ["to submit", "would rather you の後ろは、ふつう過去形にします。to submit は合いません。"]
      ],
      why: "would rather + 主語 + 過去形は、相手にしてほしいことを表します。submitted は過去の出来事ではなく、「今日提出してほしい」という希望です。",
      point: "would rather + 主語 + 過去形 = (人に)〜してほしい。形は過去形でも過去の話ではない。",
      ja: "今日中に報告書を提出してほしいのですが。" },
    { id: "grammar:159", topic: "para", lv: 2,
      s: "The job requires patience, honesty, and ____.", ans: "creativity",
      wrong: [
        ["creative", "patience と honesty は名詞です。and でつなぐものは同じ品詞にそろえるので、名詞が必要です。"],
        ["creatively", "creatively は副詞です。patience と honesty(名詞)とそろいません。"],
        ["create", "create は動詞です。patience と honesty(名詞)とそろいません。"]
      ],
      why: "patience, honesty, and ____ は、並べて同じ種類の言葉をつなぎます。前が名詞なので、後ろも名詞の creativity にします。",
      point: "A, B, and C は同じ形・同じ品詞でそろえる(並列構造)。",
      ja: "その仕事には、忍耐力、誠実さ、創造力が求められます。" },
    { id: "grammar:160", topic: "para", lv: 2,
      s: "Ms. Lee is responsible for training staff and ____ budgets.", ans: "managing",
      wrong: [
        ["manage", "for の後ろは -ing の形です。training と並ぶので、manage のままでは合いません。"],
        ["to manage", "for の後ろに to + 動詞は置けません。training と並ぶ -ing の形にします。"],
        ["manages", "for の後ろに manages は置けません。training と並ぶ -ing の形です。"]
      ],
      why: "for の後ろの training と and でつなぐので、同じ -ing の形 managing にそろえます。",
      point: "and でつなぐ言葉は同じ形にする(training and managing)。",
      ja: "Lee さんは、スタッフの研修と予算の管理を担当しています。" },
    { id: "grammar:161", topic: "para", lv: 1,
      s: "The new phone is light, durable, and ____ to use.", ans: "easy",
      wrong: [
        ["easily", "easily は副詞です。light, durable(形容詞)とそろいません。"],
        ["ease", "ease は名詞です。light, durable(形容詞)とそろいません。"],
        ["easiness", "easiness は名詞です。light, durable(形容詞)とそろいません。また easiness to use という形はありません。"]
      ],
      why: "is の後ろに light, durable, easy と、形容詞を並べます。同じ品詞でそろえるので easy です。",
      point: "A, B, and C → 品詞をそろえる(形容詞なら形容詞)。",
      ja: "その新しい携帯電話は、軽く、丈夫で、使いやすいです。" },
    { id: "grammar:162", topic: "para", lv: 2,
      s: "The company aims to reduce costs and ____ customer satisfaction.", ans: "improve",
      wrong: [
        ["improving", "to reduce と並ぶので、to の後ろの形(動詞の原形)にそろえます。improving は合いません。"],
        ["improved", "to reduce と並ぶので、動詞の原形にそろえます。improved は合いません。"],
        ["improves", "to reduce と並ぶので、動詞の原形にそろえます。improves は合いません。"]
      ],
      why: "to reduce costs と and でつなぐので、to の後ろの形と同じ動詞の原形 improve にそろえます。",
      point: "to + 動詞の原形 and 動詞の原形 → 形をそろえる。",
      ja: "その会社は、コストを減らし、顧客満足度を高めることを目指しています。" },
    { id: "grammar:163", topic: "para", lv: 2,
      s: "The system processes orders both quickly and ____.", ans: "accurately",
      wrong: [
        ["accurate", "quickly は副詞です。both A and B なので、同じ副詞 accurately にそろえます。"],
        ["accuracy", "quickly は副詞です。accuracy(名詞)とはそろいません。"],
        ["more accurate", "quickly は副詞です。形容詞の比較級とはそろいません。"]
      ],
      why: "both quickly and ____ では、quickly(副詞)と同じ品詞の accurately にそろえます。",
      point: "both A and B の A と B は同じ品詞・同じ形。",
      ja: "そのシステムは、注文を速く、しかも正確に処理します。" },
    { id: "grammar:164", topic: "para", lv: 3,
      s: "She enjoys not only painting but also ____ photographs.", ans: "taking",
      wrong: [
        ["to take", "not only painting と並ぶので、同じ -ing の形にします。to take は合いません。"],
        ["take", "not only painting と並ぶので、同じ -ing の形にします。take は合いません。"],
        ["takes", "not only painting と並ぶので、同じ -ing の形にします。takes は合いません。"]
      ],
      why: "not only A but also B の A と B は同じ形にします。A が painting(-ing の形)なので、B も taking にします。",
      point: "not only A but also B は、A と B の形をそろえる。",
      ja: "彼女は絵を描くだけでなく、写真を撮ることも楽しんでいます。" },
    { id: "grammar:165", topic: "para", lv: 3,
      s: "Mr. Han opened the box, checked the contents, and ____ the receipt.", ans: "signed",
      wrong: [
        ["signing", "opened, checked と並ぶ動詞なので、同じ過去形にします。signing は合いません。"],
        ["to sign", "opened, checked と並ぶ動詞なので、同じ過去形にします。to sign は合いません。"],
        ["signs", "opened, checked は過去形です。signs(現在形)とは時制がそろいません。"]
      ],
      why: "Mr. Han が順番に行ったことを、opened, checked, ____ と並べています。時制をそろえて過去形の signed にします。",
      point: "A, B, and C の動詞は、時制をそろえる。",
      ja: "Han さんは箱を開け、中身を確認し、受領書に署名しました。" },
    { id: "grammar:166", topic: "para", lv: 3,
      s: "Candidates should be able to work independently and ____ with colleagues.", ans: "collaborate",
      wrong: [
        ["collaborating", "be able to の後ろで work と並ぶので、動詞の原形 collaborate にそろえます。collaborating は合いません。"],
        ["collaboration", "collaboration は名詞です。work(動詞)とそろいません。"],
        ["collaborative", "collaborative は形容詞です。work(動詞)とそろいません。"]
      ],
      why: "work independently と collaborate with colleagues が and で並びます。be able to の後ろの動詞の原形をそろえます。",
      point: "be able to + 動詞の原形 A and 動詞の原形 B。",
      ja: "単独でも、同僚と協力しても働ける人が望まれます。" },
    { id: "grammar:167", topic: "usage", lv: 2,
      s: "The committee will ____ the proposal next week.", ans: "discuss",
      wrong: [
        ["talk", "talk は、ふつう talk about the proposal のように about を付けます。直後に the proposal が続く形には合いません。"],
        ["speak", "speak は、ふつう speak about the proposal のように about を付けます。直後に the proposal が続く形には合いません。"],
        ["tell", "tell は「人に伝える」という使い方が中心です。tell the proposal という形は自然ではありません。"]
      ],
      why: "discuss は後ろに名詞を直接続けて「〜について話し合う」となります。空欄の後ろに the proposal が直接続くので discuss です。",
      point: "discuss + 名詞。talk about / speak about + 名詞。",
      ja: "委員会は来週、その提案について話し合います。" },
    { id: "grammar:168", topic: "usage", lv: 2,
      s: "Mr. Park will ____ the seminar on Friday.", ans: "attend",
      wrong: [
        ["participate", "participate は、後ろに in が必要です。participate in the seminar なら使えます。"],
        ["take part", "take part は、後ろに in が必要です。take part in the seminar なら使えます。"],
        ["belong", "belong は「所属する」という意味で、to が必要です。意味も合いません。"]
      ],
      why: "attend(出席する)は、後ろに直接名詞を置ける動詞です。in や to は付けません。",
      point: "attend + 名詞(前置詞は不要)。participate / take part は in が必要。",
      ja: "Park さんは金曜日のセミナーに出席します。" },
    { id: "grammar:169", topic: "usage", lv: 1,
      s: "Please ____ me know if you have any questions.", ans: "let",
      wrong: [
        ["make", "make me know という形はありません。「知らせて」は let me know です。"],
        ["tell", "tell me know という形はありません。「知らせて」は let me know です。"],
        ["say", "say me know という形はありません。「知らせて」は let me know です。"]
      ],
      why: "let me know で「私に知らせて」という決まった言い方です。let + 人 + 動詞の原形の形です。",
      point: "let + 人 + 動詞の原形 = 人に〜させる(させておく)。",
      ja: "ご質問があれば、私に知らせてください。" },
    { id: "grammar:170", topic: "usage", lv: 3,
      s: "Mr. Cho ____ the procedure to the new staff.", ans: "explained",
      wrong: [
        ["informed", "inform は inform + 人 + of / about + 物 の形で使います。informed the procedure to the new staff という形は誤りです。"],
        ["talked", "talk は、ふつう talk about the procedure のように about を付けます。直後に the procedure を置く形は合いません。"],
        ["spoke", "speak は、ふつう speak about 〜 のように使います。直後に the procedure を置く形は合いません。"]
      ],
      why: "explain は explain + 物 + to + 人 の形で使います。inform は inform + 人 + of / about + 物 の形で、物を直接続ける形ではありません。",
      point: "explain + 物 + to + 人。inform + 人 + of / about + 物。",
      ja: "Cho さんは新しいスタッフに手順を説明しました。" },
    { id: "grammar:171", topic: "usage", lv: 3,
      s: "Heavy rain ____ in delays across the region.", ans: "resulted",
      wrong: [
        ["caused", "caused in という形はありません。caused delays と言います。"],
        ["led", "led in という形はありません。led to delays と言います。"],
        ["made", "made in という形はありません。意味も合いません。"]
      ],
      why: "result in 〜 で「〜という結果になる」という意味です。in と一緒に使います。",
      point: "result in 〜 = 〜という結果になる。cause 〜 / lead to 〜 と区別する。",
      ja: "大雨のため、地域全体で遅れが出ました。" },
    { id: "grammar:172", topic: "usage", lv: 2,
      s: "Ms. Park is capable ____ handling difficult clients.", ans: "of",
      wrong: [
        ["for", "capable の後ろは for ではなく of を使います。capable of + -ing です。"],
        ["to", "capable の後ろは to ではなく of を使います。capable of + -ing です。"],
        ["with", "capable の後ろは with ではなく of を使います。capable of + -ing です。"]
      ],
      why: "capable の後ろは of を使い、「〜することができる」を表します。of の後ろは -ing の形です。",
      point: "be capable of + -ing = 〜することができる。",
      ja: "Park さんは、難しいお客様にも対応できます。" },
    { id: "grammar:173", topic: "usage", lv: 3,
      s: "Employees must comply ____ the safety regulations.", ans: "with",
      wrong: [
        ["to", "comply の後ろは to ではなく with を使います。"],
        ["for", "comply の後ろは for ではなく with を使います。"],
        ["of", "comply の後ろは of ではなく with を使います。"]
      ],
      why: "comply(従う)は、with と一緒に使います。comply with 〜 で「〜に従う」です。",
      point: "comply with 〜 = 〜に従う。",
      ja: "従業員は安全規則に従わなければなりません。" },
    { id: "grammar:174", topic: "usage", lv: 2,
      s: "The new policy applies ____ all full-time staff.", ans: "to",
      wrong: [
        ["with", "apply の後ろで「〜に当てはまる」というときは with ではなく to を使います。"],
        ["of", "apply の後ろで「〜に当てはまる」というときは of ではなく to を使います。"],
        ["on", "apply の後ろで「〜に当てはまる」というときは on ではなく to を使います。"]
      ],
      why: "apply to 〜 で「〜に当てはまる」という意味です。apply for 〜 は「〜に申し込む」と意味が違います。",
      point: "apply to 〜 = 〜に当てはまる。apply for 〜 = 〜に申し込む。",
      ja: "新しい方針は、すべての正社員に当てはまります。" },
    { id: "grammar:175", topic: "qty", lv: 2,
      s: "____ employees attended the training session.", ans: "Most",
      wrong: [
        ["Almost", "Almost employees とは言えません。Almost all employees(ほとんどすべての従業員)なら正しい形です。"],
        ["Every", "every の後ろは単数名詞(every employee)です。employees は複数形なので合いません。"],
        ["Much", "Much は数えられない名詞に使います。employees は数えられる複数形です。"]
      ],
      why: "「ほとんどの従業員」は most + 名詞です。almost は almost all のように all を付けて使います。",
      point: "most + 名詞 = ほとんどの〜。almost all + 名詞 とも言う。",
      ja: "ほとんどの従業員が、その研修に出席しました。" },
    { id: "grammar:176", topic: "qty", lv: 2,
      s: "There is not ____ time left before the deadline.", ans: "much",
      wrong: [
        ["many", "many は数えられる複数名詞に使います。time は数えられません。"],
        ["few", "few は数えられる複数名詞に使います。time は数えられません。"],
        ["a few", "a few は数えられる複数名詞に使います。time は数えられません。"]
      ],
      why: "time(時間)は数えられない名詞です。数えられないものの量は much で表します。",
      point: "much + 数えられない名詞。many / few / a few + 数えられる複数名詞。",
      ja: "締め切りまで、あまり時間が残っていません。" },
    { id: "grammar:177", topic: "qty", lv: 1,
      s: "____ employee must wear a badge at all times.", ans: "Every",
      wrong: [
        ["All", "All の後ろには複数形の名詞(all employees)が来ます。employee は単数です。"],
        ["Both", "Both の後ろには複数形の名詞(2人・2つ)が来ます。employee は単数です。"],
        ["Many", "Many の後ろには複数形の名詞が来ます。employee は単数です。"]
      ],
      why: "employee は1人(単数)です。単数名詞の前に置けるのは every です。「どの従業員も」という意味になります。",
      point: "every + 単数名詞 = どの〜も。all / both / many + 複数名詞。",
      ja: "従業員は全員、常にバッジを着用しなければなりません。" },
    { id: "grammar:178", topic: "qty", lv: 3,
      s: "____ of the budget has been spent on advertising.", ans: "Most",
      wrong: [
        ["Many", "Many of は複数の可算名詞に使います。the budget は単数形なので合いません。"],
        ["Few", "Few of は複数の可算名詞に使います。the budget は単数形なので合いません。"],
        ["Several", "Several of は複数の可算名詞に使います。the budget は単数形なので合いません。"]
      ],
      why: "budget は可算名詞ですが、the budget は予算全体を表します。most of the budget で「予算全体の大部分」です。most of は可算・不可算のどちらにも使えます。",
      point: "most of the + 名詞は、可算・不可算どちらにも使える。many / few / several は複数形の名詞。",
      ja: "予算の大部分が、広告に使われています。" },
    { id: "grammar:179", topic: "conj", lv: 4,
      s: "Not until the invoice was approved ____ the team process the payment.", ans: "did",
      wrong: [
        ["does", "主節は過去のことです。does(現在形)とは時制が合いません。"],
        ["has", "has の後ろに process(原形)は続きません。また時制も合いません。"],
        ["was", "was の後ろに process(原形)は続きません。did + 主語 + 動詞の原形です。"]
      ],
      why: "Not until 〜 が文頭に出ると、主節の主語と助動詞が入れかわります(倒置)。過去のことなので did です。疑問文ではありません。",
      point: "Not until 〜 + did + 主語 + 動詞の原形(倒置)。疑問文ではない。",
      ja: "請求書が承認されて初めて、チームは支払い手続きをしました。" },
    { id: "grammar:180", topic: "usage", lv: 4,
      s: "Rarely ____ such detailed reports from our suppliers.", ans: "do we receive",
      wrong: [
        ["we receive", "Rarely が文の前に出ると、あとは疑問文の語順になります。we receive のままでは誤りです。"],
        ["we do receive", "Rarely が文の前に出ると、あとは do we receive の語順になります。we do receive は誤りです。"],
        ["receive we", "do などの助動詞がありません。Rarely の後ろは do we receive の語順です。"]
      ],
      why: "Rarely(めったに〜ない)が文頭に出ると、主語と助動詞が倒置します。現在の事実なので do です。疑問文ではありません。",
      point: "Rarely / Seldom / Never + do + 主語 + 動詞(倒置)。",
      ja: "仕入先から、これほど詳しい報告書はめったに届きません。" },
    { id: "grammar:181", topic: "tense", lv: 1,
      s: "She ____ to the office by train every day.", ans: "goes",
      wrong: [
        ["go", "主語が She(3人称単数)のときは、現在形の動詞に s をつけて goes にします。"],
        ["going", "going だけでは動詞になりません。進行形にするには is going のように be動詞が必要です。"],
        ["gone", "gone は過去分詞で、これだけでは文の動詞になりません。"]
      ],
      why: "毎日の習慣は現在形で表します。主語が She(3人称単数)なので、動詞に s をつけて goes にします。",
      point: "習慣・いつもすること = 現在形。主語が he / she / it のとき、動詞に s(es)をつける。",
      ja: "彼女は毎日、電車で会社に通っています。" },
    { id: "grammar:182", topic: "pos", lv: 1,
      s: "Please read the ____ carefully.", ans: "instructions",
      wrong: [
        ["instruct", "instruct は動詞です。the の後ろには名詞が必要です。"],
        ["instructive", "instructive は「ためになる」という形容詞で、後ろに名詞が必要です。"],
        ["instructed", "instructed は動詞の過去形・過去分詞で、the の後ろには置けません。"]
      ],
      why: "the の後ろには名詞が入ります。「指示、説明書き」の意味の名詞は instructions です。",
      point: "the + 名詞。動詞や形容詞だけを the の後ろに置くことはできない。",
      ja: "説明書きをよく読んでください。" },
    { id: "grammar:183", topic: "art", lv: 1,
      s: "I need ____ umbrella because it is raining.", ans: "an",
      wrong: [
        ["a", "umbrella は母音(ア)で始まるので、a ではなく an を使います。"],
        ["many", "many は複数のものに使います。umbrella は1本なので合いません。"],
        ["these", "these は複数のものに使います。umbrella は1本なので合いません。"]
      ],
      why: "umbrella は母音の音で始まる単数の名詞なので、an を使います。",
      point: "母音の音で始まる単数名詞の前は an、子音の音で始まるときは a。",
      ja: "雨が降っているので、傘が必要です。" },
    { id: "grammar:184", topic: "plu", lv: 1,
      s: "The company has three new ____.", ans: "offices",
      wrong: [
        ["office", "three のように数が複数のときは、名詞も複数形にします。"],
        ["officees", "office の複数形は offices です。officees という形はありません。"],
        ["office's", "office's は「事務所の」という所有を表す形で、複数を表しません。"]
      ],
      why: "three(3つ)があるので、名詞は複数形にします。office は s をつけて offices です。",
      point: "数が2つ以上 = 名詞は複数形(多くは s をつける)。",
      ja: "その会社には、新しい事務所が3つあります。" },
    { id: "grammar:185", topic: "pass", lv: 1,
      s: "The meeting was ____ until next week.", ans: "postponed",
      wrong: [
        ["postpone", "was の後ろに動詞の原形は置けません。受け身は be動詞 + 過去分詞です。"],
        ["postponing", "was postponing は「延期していた」の意味になり、会議が自分で延期するという変な文になります。"],
        ["postpones", "postpones は現在形で、was の後ろには置けません。"]
      ],
      why: "会議は延期される側なので、受け身(be動詞 + 過去分詞)にします。postpone の過去分詞は postponed です。",
      point: "受け身 = be動詞 + 過去分詞。「〜される」という意味を表す。",
      ja: "会議は来週まで延期されました。" },
    { id: "grammar:186", topic: "conj", lv: 1,
      s: "We stayed home ____ it was raining.", ans: "because",
      wrong: [
        ["so", "so は「だから」と結果を導きます。雨が降っていたことは、家にいた理由なので合いません。"],
        ["but", "but は「しかし」と反対の内容をつなぎます。ここでは理由を表すので合いません。"],
        ["or", "or は「または」と選択肢をつなぎます。ここでは合いません。"]
      ],
      why: "「雨が降っていたので、家にいた」と理由を表すので、because(〜なので)が合います。",
      point: "because = 理由を表す接続詞。後ろに「主語 + 動詞」が続く。",
      ja: "雨が降っていたので、私たちは家にいました。" },
    { id: "grammar:187", topic: "comp", lv: 1,
      s: "This laptop is ____ than that one.", ans: "lighter",
      wrong: [
        ["light", "than(〜より)があるときは、比較級にします。light のままでは合いません。"],
        ["lightest", "lightest は最上級で、「いちばん軽い」の意味です。than とは使いません。"],
        ["more light", "light のような短い形容詞は、more ではなく er をつけて比べます。"]
      ],
      why: "than があるので比較級にします。短い形容詞 light は、er をつけて lighter にします。",
      point: "短い形容詞の比較級 = 語尾に er。比べる相手は than で表す。",
      ja: "このノートパソコンは、あれより軽いです。" },
    { id: "grammar:188", topic: "inf", lv: 1,
      s: "I would like ____ a table for two.", ans: "to reserve",
      wrong: [
        ["reserve", "would like の後ろは、to + 動詞の原形の形にします。"],
        ["reserving", "would like の後ろに〜ing の形は使いません。to + 動詞の原形です。"],
        ["reserved", "reserved だけでは、would like の後ろの形になりません。"]
      ],
      why: "would like の後ろは、「to + 動詞の原形」を置きます。",
      point: "would like to + 動詞の原形 = 〜したいのですが(ていねいな言い方)。",
      ja: "2名の席を予約したいのですが。" },
    { id: "grammar:189", topic: "agr", lv: 2,
      s: "The list of items ____ on the desk.", ans: "is",
      wrong: [
        ["are", "主語は list(1つ)です。items(複数)にまどわされず、単数の is を使います。"],
        ["were", "were は複数の主語に使う過去形です。主語の list は単数なので合いません。"],
        ["be", "be は原形で、ふつうこの形では主語のすぐ後ろに置けません。"]
      ],
      why: "主語は The list(単数)で、of items は説明の部分です。単数の主語なので is を使います。",
      point: "主語と動詞の一致：of 〜 の部分は無視して、中心の名詞(ここでは list)に合わせる。",
      ja: "品物の一覧は、机の上にあります。" },
    { id: "grammar:190", topic: "rel", lv: 2,
      s: "The woman ____ called yesterday is my client.", ans: "who",
      wrong: [
        ["which", "which は「もの」に使います。人(The woman)には who を使います。"],
        ["whose", "whose は「〜の」と所有を表します。ここでは主語の働きが必要です。"],
        ["whom", "whom は後ろに主語が来る形で使います。ここでは called の主語が必要なので who です。"]
      ],
      why: "先行詞が人(The woman)で、called の主語の働きをするので、who を使います。",
      point: "主格の関係代名詞：人 = who、もの = which / that。後ろに動詞が続く。",
      ja: "昨日電話をくれた女性は、私の顧客です。" },
    { id: "grammar:191", topic: "part", lv: 2,
      s: "The ____ report was sent to all managers.", ans: "revised",
      wrong: [
        ["revise", "revise は動詞の原形で、名詞 report の前に置けません。"],
        ["revising", "revising は「修正している」の意味で、報告書が自分で修正するという変な意味になります。"],
        ["revises", "revises は動詞の3単現で、名詞 report の前に置けません。"]
      ],
      why: "報告書は「修正された」ものなので、過去分詞の revised で report を説明します。",
      point: "名詞を説明する過去分詞 = 「〜された」(受け身の意味)。",
      ja: "修正された報告書が、全管理職に送られました。" },
    { id: "grammar:192", topic: "tense", lv: 2,
      s: "By next Friday, we ____ the new system.", ans: "will have installed",
      wrong: [
        ["installed", "By next Friday(来週の金曜日まで)は未来の話です。過去形は合いません。"],
        ["had installed", "had installed は過去より前のことを表します。未来の話には合いません。"],
        ["install", "install は現在形で、「来週の金曜日までに完了している」という意味を表せません。"]
      ],
      why: "未来のある時点までに完了している内容なので、未来完了形(will have + 過去分詞)を使います。",
      point: "未来完了 = will have + 過去分詞。By + 未来の時点とよく使う。",
      ja: "来週の金曜日までに、新しいシステムを設置し終えます。" },
    { id: "grammar:193", topic: "conj", lv: 2,
      s: "____ the heavy rain, the event was held outdoors.", ans: "Despite",
      wrong: [
        ["Although", "Although は後ろに「主語 + 動詞」が必要です。ここは名詞(the heavy rain)だけです。"],
        ["Because", "Because は後ろに「主語 + 動詞」が必要です。また意味も合いません。"],
        ["Since", "Since は後ろに「主語 + 動詞」が必要です。意味も合いません。"]
      ],
      why: "後ろが名詞(the heavy rain)だけなので、前置詞の Despite(〜にもかかわらず)を使います。",
      point: "Despite + 名詞(〜にもかかわらず)。Although + 主語 + 動詞。",
      ja: "大雨にもかかわらず、イベントは屋外で行われました。" },
    { id: "grammar:194", topic: "cnt", lv: 2,
      s: "We have received ____ information about the product.", ans: "some",
      wrong: [
        ["many", "information は数えられない名詞です。many は数えられる名詞の複数形に使います。"],
        ["a", "information は数えられない名詞なので、a はつけられません。"],
        ["several", "several は数えられる名詞の複数形に使います。information には使えません。"]
      ],
      why: "information は数えられない名詞です。数えられない名詞には some が使えます。",
      point: "数えられない名詞(information など)= a をつけない・複数形にしない。some や much を使う。",
      ja: "その製品について、いくつかの情報を受け取りました。" },
    { id: "grammar:195", topic: "pass", lv: 3,
      s: "The new policy is expected ____ next month.", ans: "to take effect",
      wrong: [
        ["taking effect", "be expected の後ろは to 不定詞を使います。〜ing の形は使いません。"],
        ["takes effect", "is expected の後ろに現在形の動詞は続けられません。to が必要です。"],
        ["take effect", "to がないと be expected の後ろの形になりません。"]
      ],
      why: "be expected to + 動詞の原形で「〜すると見込まれている」という意味です。",
      point: "be expected to + 動詞の原形 = 〜する見込みだ。",
      ja: "新しい方針は、来月から始まる見込みです。" },
    { id: "grammar:196", topic: "inf", lv: 3,
      s: "She is looking forward to ____ you at the conference.", ans: "meeting",
      wrong: [
        ["meet", "look forward to の to は前置詞です。後ろは名詞か〜ing の形にします。"],
        ["to meet", "to が重なってしまいます。look forward to の後ろは〜ing です。"],
        ["met", "met は過去形・過去分詞で、look forward to の後ろには置けません。"]
      ],
      why: "look forward to の to は前置詞なので、後ろは〜ing の形(meeting)にします。",
      point: "look forward to + 名詞 / 〜ing = 〜を楽しみにする。",
      ja: "彼女は、会議であなたに会うのを楽しみにしています。" },
    { id: "grammar:197", topic: "rel", lv: 3,
      s: "The firm, ____ headquarters is in Boston, plans to expand.", ans: "whose",
      wrong: [
        ["who", "who は人に使い、主語の働きをします。firm(会社)の本社を表すには「〜の」の形が必要です。"],
        ["which", "which の後ろに名詞が直接続くと、「〜の」の意味にはなりません。"],
        ["that", "that は前に , をつけた説明には使えません。「〜の」の意味にもなりません。"]
      ],
      why: "「その会社の本社」と所有を表すので、whose を使います。後ろに名詞(headquarters)が続きます。",
      point: "whose + 名詞 = 〜の(所有を表す関係代名詞)。人にもものにも使える。",
      ja: "本社がボストンにあるその会社は、事業を広げる予定です。" },
    { id: "grammar:198", topic: "comp", lv: 3,
      s: "The ____ the deadline, the harder we worked.", ans: "closer",
      wrong: [
        ["close", "「The + 比較級, the + 比較級」の形では、形容詞を比較級にします。"],
        ["closest", "closest は最上級です。「The + 比較級, the + 比較級」には使えません。"],
        ["more close", "close のような短い形容詞は、more ではなく er をつけて比べます。"]
      ],
      why: "「The + 比較級, the + 比較級」の形で「〜すればするほど…」を表します。close の比較級は closer です。",
      point: "The + 比較級, the + 比較級 = 〜すればするほど、ますます…。",
      ja: "締め切りが近づくほど、私たちは一生懸命に働きました。" },
    { id: "grammar:199", topic: "conj", lv: 3,
      s: "Please call me ____ you have any questions.", ans: "if",
      wrong: [
        ["unless", "unless は「〜でない限り」の意味です。質問があれば電話してほしいので合いません。"],
        ["although", "although は「〜だけれども」という意味で、ここでは意味が合いません。"],
        ["during", "during は前置詞で、後ろに主語と動詞は続きません。"]
      ],
      why: "「もし質問があれば」という条件を表すので、if を使います。",
      point: "if = もし〜なら(条件)。unless = 〜でない限り。",
      ja: "質問があれば、私に電話してください。" },
    { id: "grammar:200", topic: "agr", lv: 3,
      s: "Neither the manager nor the employees ____ aware of the change.", ans: "were",
      wrong: [
        ["was", "「A でも B でもない」では、動詞は近い方の B(employees・複数)に合わせます。was は単数です。"],
        ["is", "近い方の名詞 employees が複数なので、単数の is は合いません。"],
        ["be", "be は原形で、この文の動詞の形として合いません。"]
      ],
      why: "Neither A nor B では、動詞を近い方の B に合わせます。employees は複数なので were を使います。",
      point: "neither A nor B / either A or B：動詞は近い方の名詞に合わせる。",
      ja: "部長も従業員も、その変更に気づいていませんでした。" },
    { id: "grammar:201", topic: "usage", lv: 3,
      s: "The store is ____ for its fast delivery.", ans: "known",
      wrong: [
        ["knowing", "be known for の形で「〜で知られている」と受け身にします。knowing は合いません。"],
        ["know", "be動詞の後ろに動詞の原形は置けません。"],
        ["knew", "knew は過去形で、be動詞の後ろには置けません。"]
      ],
      why: "「〜で知られている」は be known for と受け身で表します。",
      point: "be known for 〜 = 〜で知られている。",
      ja: "その店は、配達が早いことで知られています。" },
    { id: "grammar:202", topic: "part", lv: 3,
      s: "____ the report, she found several errors.", ans: "Reviewing",
      wrong: [
        ["Reviewed", "Reviewed は「見直された」の受け身の意味になり、主語 she が見直されることになってしまいます。"],
        ["Review", "Review は動詞の原形で、この位置には置けません。"],
        ["To reviewed", "to の後ろは動詞の原形です。reviewed は置けません。"]
      ],
      why: "she が報告書を見直す側なので、「〜しているときに」を表す現在分詞の Reviewing を使います。",
      point: "分詞構文：主語が「する側」なら〜ing、「される側」なら過去分詞。",
      ja: "報告書を見直していて、彼女はいくつか誤りを見つけました。" },
    { id: "grammar:203", topic: "cond", lv: 4,
      s: "____ I known about the delay, I would have called you.", ans: "Had",
      wrong: [
        ["Have", "Have は現在完了などの形で、ここでは文頭の倒置の形になりません。"],
        ["Did", "Did は過去形の疑問文などで使い、過去完了の仮定を表す倒置には使いません。"],
        ["Was", "Was の後ろに known を置くと別の受け身の文になり、仮定の意味になりません。"]
      ],
      why: "If I had known の If を省くと、Had I known(倒置)になります。過去の事実と違う仮定です。",
      point: "If + had + 過去分詞 = Had + 主語 + 過去分詞(If を省いた倒置)。",
      ja: "遅れを知っていたら、あなたに電話していたでしょう。" },
    { id: "grammar:204", topic: "cond", lv: 4,
      s: "Should you need help, please ____ us.", ans: "contact",
      wrong: [
        ["contacting", "please の後ろは命令の形(動詞の原形)です。〜ing は使いません。"],
        ["contacted", "contacted は過去形で、please の後ろの命令の形になりません。"],
        ["to contact", "please の後ろに to は置きません。動詞の原形をそのまま使います。"]
      ],
      why: "Should you need 〜 は「もし〜が必要なら」の意味です。後ろの命令文は please + 動詞の原形です。",
      point: "Should + 主語 + 動詞の原形 = もし〜なら(If の省略形)。",
      ja: "助けが必要なときは、ご連絡ください。" },
    { id: "grammar:205", topic: "rel", lv: 4,
      s: "The figures, some of ____ were incorrect, were withdrawn.", ans: "which",
      wrong: [
        ["whom", "whom は人に使います。figures(数字)はものなので合いません。"],
        ["that", "that は前置詞(of)の後ろには置けません。"],
        ["what", "what は「〜すること」という意味で、先行詞を持つ関係詞としては使えません。"]
      ],
      why: "some of の後ろにものを表す関係詞が必要です。「前置詞 + which」の形で、figures を指します。",
      point: "前置詞 + which / whom：some of which(そのうちのいくつか)。",
      ja: "数字のうちいくつかが誤っていたため、その数字は取り下げられました。" },
    { id: "grammar:206", topic: "tense", lv: 4,
      s: "The project ____ for three years by the time it finally ended.", ans: "had been running",
      wrong: [
        ["has been running", "has been running は現在も続いていることを表します。「終わった時点で」という過去の話には合いません。"],
        ["was running", "was running だけでは、「終わるまでの3年間続いていた」という期間の意味が弱くなります。"],
        ["is running", "is running は現在の話で、過去の話に合いません。"]
      ],
      why: "過去のある時点(終わったとき)までの継続を表すので、過去完了進行形(had been + 〜ing)を使います。",
      point: "had been + 〜ing = 過去のある時点まで続いていたこと。",
      ja: "そのプロジェクトは、ようやく終わるまでに3年間続いていました。" },
    { id: "grammar:207", topic: "pass", lv: 4,
      s: "The contract is said ____ signed last week.", ans: "to have been",
      wrong: [
        ["to be", "to be は現在のことを表します。「先週署名された」は、それより前のことなので合いません。"],
        ["being", "is said の後ろに〜ing の形は使いません。"],
        ["have been", "have been の前に to が必要です。is said の後ろは to 不定詞です。"]
      ],
      why: "「先週署名された」は、「言われている」時点より前のことなので、完了形の to have been を使います。",
      point: "be said to have + 過去分詞 = 〜したと言われている。",
      ja: "その契約は、先週署名されたと言われています。" },
    { id: "grammar:208", topic: "inf", lv: 4,
      s: "The manager insisted that the report ____ revised.", ans: "be",
      wrong: [
        ["is", "insist that の後ろ(提案・要求の内容)では、動詞は原形(be)にします。is は合いません。"],
        ["was", "insist that の後ろ(提案・要求)では was ではなく、動詞の原形 be を使います。"],
        ["being", "being だけでは、that の後ろの文の動詞になりません。"]
      ],
      why: "insist(強く求める)のあとの that の中では、動詞の原形を使います。受け身なので be revised です。",
      point: "要求・提案の動詞(insist / suggest / require など)+ that + 主語 + 動詞の原形。",
      ja: "部長は、報告書を修正するよう強く求めました。" },
    { id: "grammar:209", topic: "comp", lv: 4,
      s: "Sales this year were twice ____ they were last year.", ans: "what",
      wrong: [
        ["as", "twice の後ろに as を置くと、「as + 形容詞 + as」の形が必要になります。ここでは合いません。"],
        ["than", "than は比較級の後ろで使います。twice の後ろには置けません。"],
        ["that", "that では「昨年の売上」という意味の名詞の働きが足りません。what を使います。"]
      ],
      why: "twice what 〜 で「〜の2倍」を表します。what は「〜のもの(売上の額)」の意味です。",
      point: "倍数 + what + 主語 + 動詞 = 〜の○倍。",
      ja: "今年の売上は、昨年の2倍でした。" },
    { id: "grammar:210", topic: "conj", lv: 4,
      s: "____ the budget was cut, the team completed the project.", ans: "Even though",
      wrong: [
        ["Because of", "Because of は後ろに名詞が必要です。ここは「主語 + 動詞」が続きます。"],
        ["In spite", "In spite は後ろに of が必要で、さらに名詞が続きます。"],
        ["Despite", "Despite は前置詞で、後ろに「主語 + 動詞」を置けません。"]
      ],
      why: "後ろが「主語 + 動詞」の文なので、接続詞の Even though(〜だけれども)を使います。",
      point: "Even though / Although + 主語 + 動詞。Despite + 名詞。",
      ja: "予算が削られたけれども、チームはそのプロジェクトをやり遂げました。" },
    { id: "grammar:211", topic: "part", lv: 4,
      s: "The package, ____ last week, still has not arrived.", ans: "sent",
      wrong: [
        ["sending", "荷物は「送られた」側です。sending は「送っている」の意味になり合いません。"],
        ["sends", "sends は動詞の3単現で、名詞 package を説明する形になりません。"],
        ["to send", "to send は「送るための」の意味で、「先週送られた」の意味になりません。"]
      ],
      why: "荷物は「送られた」ものなので、過去分詞の sent で説明します。",
      point: "名詞 + 過去分詞 = 〜された(名詞)。受け身の意味。",
      ja: "先週送られた荷物が、まだ届いていません。" },
    { id: "grammar:212", topic: "agr", lv: 4,
      s: "A number of employees ____ requested time off.", ans: "have",
      wrong: [
        ["has", "A number of 〜(たくさんの〜)は複数として扱います。単数の has は合いません。"],
        ["is", "is は単数用で、requested と合わせる形にもなりません。have が必要です。"],
        ["was", "was は単数用で、requested と合わせる形になりません。"]
      ],
      why: "A number of 〜は「たくさんの〜」の意味で、複数扱いです。have requested になります。",
      point: "a number of + 複数名詞 = 複数扱い。the number of + 複数名詞 = 単数扱い。",
      ja: "多くの従業員が休暇を申請しています。" },
    { id: "grammar:213", topic: "usage", lv: 4,
      s: "I'd like to ____ my appreciation for your help.", ans: "express",
      wrong: [
        ["say", "say は「言う」の意味で、appreciation(感謝)とは結びつきません。express がよく使われます。"],
        ["tell", "tell は「人に伝える」の意味で、後ろに人が必要です。"],
        ["speak", "speak は「話す」の意味で、appreciation とは結びつきません。"]
      ],
      why: "「感謝を表す」は express (my) appreciation と言います。",
      point: "express appreciation / gratitude = 感謝を伝える(決まった組み合わせ)。",
      ja: "お力添えに感謝いたします。" },
    { id: "grammar:214", topic: "pos", lv: 4,
      s: "The ____ of the new software was faster than expected.", ans: "installation",
      wrong: [
        ["install", "install は動詞です。The の後ろには名詞が必要です。"],
        ["installed", "installed は動詞の過去形・過去分詞で、名詞の位置には置けません。"],
        ["installable", "installable は「設置できる」という形容詞で、名詞の位置には置けません。"]
      ],
      why: "The の後ろ、of の前なので名詞が入ります。install の名詞形は installation です。",
      point: "動詞 + ation で名詞になることが多い(install → installation)。",
      ja: "新しいソフトの設置は、思ったより早く終わりました。" },
    { id: "grammar:215", topic: "para", lv: 4,
      s: "She is responsible for training, ____ schedules, and answering calls.", ans: "preparing",
      wrong: [
        ["prepare", "training / answering が〜ing の形なので、〜ing にそろえます。"],
        ["to prepare", "to 不定詞は、〜ing の並びと形がそろいません。"],
        ["prepared", "prepared は過去形・過去分詞で、〜ing の並びとそろいません。"]
      ],
      why: "A, B, and C を並べるときは、同じ形にそろえます。training / answering に合わせて preparing にします。",
      point: "並列構造：A, B, and C は同じ形(〜ing、to 不定詞など)にそろえる。",
      ja: "彼女は研修、予定表の作成、電話対応を担当しています。" },
    { id: "grammar:216", topic: "qty", lv: 4,
      s: "____ of the applicants has submitted a resume.", ans: "Each",
      wrong: [
        ["All", "All of 〜 は複数扱いなので、has ではなく have になります。"],
        ["Both", "Both は2つ・2人を表し、複数扱いなので has は合いません。"],
        ["Many", "Many は複数扱いなので、has は合いません。"]
      ],
      why: "has(単数形)が続くので、単数扱いの Each(それぞれ)を使います。",
      point: "each of + 複数名詞 + 単数動詞。all / both / many は複数扱い。",
      ja: "応募者のそれぞれが履歴書を提出しています。" },
    { id: "grammar:217", topic: "tense", lv: 4,
      s: "I ____ my report by the time you arrive tomorrow.", ans: "will have finished",
      wrong: [
        ["finish", "finish は現在形で、「明日までに終えている」という完了を表せません。"],
        ["finished", "finished は過去形で、明日の話には合いません。"],
        ["am finishing", "am finishing は「いま終えようとしている」の意味で、期限までの完了を表しません。"]
      ],
      why: "「明日あなたが着くまでに終わっている」は、未来の完了を表す未来完了形(will have + 過去分詞)です。",
      point: "by the time + 未来の時点 → 主節は未来完了(will have + 過去分詞)。",
      ja: "明日あなたが着くまでに、私は報告書を書き終えています。" },
    { id: "grammar:218", topic: "rel", lv: 4,
      s: "This is the room ____ the meeting will be held.", ans: "where",
      wrong: [
        ["which", "which の後ろは名詞が欠けた形になります。ここは完全な文が続くので合いません。"],
        ["that", "that の後ろにも、名詞が欠けた形が続きます。完全な文には where を使います。"],
        ["what", "what は「〜のもの」という意味で、先行詞 room を説明できません。"]
      ],
      why: "後ろが完全な文(the meeting will be held)で、場所(room)を説明するので where を使います。",
      point: "場所 + where + 完全な文。場所 + which + 名詞が欠けた文。",
      ja: "ここが、会議が開かれる部屋です。" },
    { id: "grammar:219", topic: "conj", lv: 4,
      s: "Not only ____ the price low, but the quality is also high.", ans: "is",
      wrong: [
        ["does", "does の後ろには動詞の原形が来ます。low は形容詞なので合いません。"],
        ["was", "「but … is also high」と現在形なので、was(過去)とは合いません。"],
        ["be", "be は原形で、文頭の Not only の後ろの倒置の形に合いません。"]
      ],
      why: "Not only が文頭にくると、倒置(be動詞 + 主語)になります。現在の話なので is を使います。",
      point: "Not only + be動詞 + 主語 〜, but also 〜(倒置)。",
      ja: "価格が安いだけでなく、品質も高いです。" },
    { id: "grammar:220", topic: "usage", lv: 4,
      s: "Please ____ me a call when you arrive.", ans: "give",
      wrong: [
        ["make", "make a call は「電話をかける」ですが、me a call の形には give を使います。"],
        ["do", "do は a call と結びつきません。"],
        ["take", "take は「受け取る」の意味で、me a call の形に合いません。"]
      ],
      why: "「私に電話をください」は give me a call と言います。",
      point: "give + 人 + a call = 人に電話をかける。",
      ja: "着いたら、電話をください。" },
    { id: "grammar:221", topic: "pron", lv: 1,
      s: "Please send ____ the invoice by Friday.", ans: "me",
      wrong: [
        ["I", "send の後ろ(目的語の位置)には、I ではなく me を使います。"],
        ["my", "my は「私の」で、後ろに名詞が必要です。ここでは「私に」の意味が必要です。"],
        ["mine", "mine は「私のもの」の意味で、「私に」の意味にはなりません。"]
      ],
      why: "send の後ろの「〜に」は、目的語の形(me)にします。",
      point: "代名詞：「〜に・〜を」は me / him / her / us / them の形。",
      ja: "金曜日までに、請求書を私に送ってください。" },
    { id: "grammar:222", topic: "tense", lv: 1,
      s: "We ____ a meeting yesterday.", ans: "had",
      wrong: [
        ["have", "yesterday(昨日)は過去のことなので、現在形は合いません。"],
        ["will have", "will have は未来を表します。yesterday とは合いません。"],
        ["having", "having だけでは動詞になりません。過去の文には had を使います。"]
      ],
      why: "yesterday があるので過去形にします。have の過去形は had です。",
      point: "過去を表す語(yesterday / last week など)があれば過去形。",
      ja: "私たちは昨日、会議をしました。" },
    { id: "grammar:223", topic: "pos", lv: 1,
      s: "She is a very ____ manager.", ans: "careful",
      wrong: [
        ["care", "care は名詞か動詞で、manager を説明する形容詞ではありません。"],
        ["carefully", "carefully は副詞で、動詞を説明します。名詞 manager の前には形容詞が必要です。"],
        ["carefulness", "carefulness は名詞で、manager の前に置くと意味が通りません。"]
      ],
      why: "名詞 manager を説明するのは形容詞です。careful(注意深い)が合います。",
      point: "名詞の前 = 形容詞。動詞を説明する語 = 副詞(-ly の形が多い)。",
      ja: "彼女はとても注意深い管理職です。" },
    { id: "grammar:224", topic: "qty", lv: 1,
      s: "There are ____ chairs in the room.", ans: "many",
      wrong: [
        ["much", "much は数えられない名詞に使います。chairs は数えられる複数形です。"],
        ["a little", "a little は数えられない名詞に使います。chairs には合いません。"],
        ["an", "an は単数の名詞の前に使います。chairs は複数形なので合いません。"]
      ],
      why: "chairs は数えられる複数形なので、many(たくさんの)を使います。",
      point: "many + 数えられる名詞の複数形。much + 数えられない名詞。",
      ja: "部屋には、いすがたくさんあります。" },
    { id: "grammar:225", topic: "conj", lv: 1,
      s: "I will call you ____ I arrive at the airport.", ans: "when",
      wrong: [
        ["but", "but は反対の内容をつなぎます。ここでは時を表すので合いません。"],
        ["or", "or は選択肢をつなぎます。ここでは時を表すので合いません。"],
        ["because", "because は理由を表します。「空港に着くから電話する」では意味が不自然です。"]
      ],
      why: "「空港に着いたら」と時を表すので、when を使います。",
      point: "when = 〜のとき。時や条件を表す文では、未来のことも現在形で表す。",
      ja: "空港に着いたら、電話します。" },
    { id: "grammar:226", topic: "pass", lv: 2,
      s: "The invoices ____ by the accounting team every month.", ans: "are checked",
      wrong: [
        ["check", "invoices は「確認される」側なので、受け身にします。原形では合いません。"],
        ["checks", "checks は現在形の動詞で、受け身の意味になりません。"],
        ["are checking", "are checking は「確認している」の意味で、請求書が確認する側になってしまいます。"]
      ],
      why: "請求書は経理が「確認される」ものなので、受け身(are + 過去分詞)にします。",
      point: "受け身(現在) = am / is / are + 過去分詞。",
      ja: "請求書は毎月、経理チームが確認します。" },
    { id: "grammar:227", topic: "inf", lv: 2,
      s: "He decided ____ the job offer.", ans: "to accept",
      wrong: [
        ["accepting", "decide の後ろは to 不定詞です。〜ing の形は使いません。"],
        ["accept", "decide の後ろは to + 動詞の原形です。to がないと形が合いません。"],
        ["accepted", "accepted は過去形で、decide の後ろには置けません。"]
      ],
      why: "decide は後ろに to + 動詞の原形を置きます。",
      point: "decide / plan / hope / want + to 不定詞。",
      ja: "彼は、その仕事の話を受けることにしました。" },
    { id: "grammar:228", topic: "part", lv: 2,
      s: "The ____ customers received a small gift.", ans: "satisfied",
      wrong: [
        ["satisfy", "satisfy は動詞の原形で、名詞 customers の前には置けません。"],
        ["satisfying", "satisfying は「満足させる」の意味で、お客様自身が満足した意味になりません。"],
        ["satisfaction", "satisfaction は名詞です。customers の前では意味が通りません。"]
      ],
      why: "お客様は「満足した」側なので、過去分詞の satisfied を使います。",
      point: "感情を表す分詞：satisfied = 満足した(人)、satisfying = 満足させる(もの)。",
      ja: "満足したお客様は、小さな贈り物を受け取りました。" },
    { id: "grammar:229", topic: "rel", lv: 2,
      s: "The report ____ you wrote is very clear.", ans: "that",
      wrong: [
        ["who", "who は人に使います。report(もの)には合いません。"],
        ["whose", "whose は「〜の」の意味で、ここでは合いません。"],
        ["what", "what は先行詞(the report)の後ろには使いません。"]
      ],
      why: "先行詞は the report(もの)です。目的語の働きをする関係代名詞は that(または which)です。",
      point: "もの + that / which。人 + who / that。",
      ja: "あなたが書いた報告書は、とても分かりやすいです。" },
    { id: "grammar:230", topic: "comp", lv: 2,
      s: "Of all the routes, this is the ____ one.", ans: "fastest",
      wrong: [
        ["fast", "the の後ろで「いちばん」を表すには、最上級が必要です。"],
        ["faster", "faster は2つを比べる比較級です。「すべての経路のうち」では最上級を使います。"],
        ["more fast", "fast のような短い語は more ではなく、est をつけて最上級にします。"]
      ],
      why: "Of all(すべてのうちで)があるので、the + 最上級にします。fast の最上級は fastest です。",
      point: "最上級 = the + 形容詞 + est / the most + 形容詞。3つ以上のなかで「いちばん」。",
      ja: "すべての経路のなかで、これがいちばん速いです。" },
    { id: "grammar:231", topic: "art", lv: 2,
      s: "She works as ____ engineer at a large firm.", ans: "an",
      wrong: [
        ["a", "engineer は母音(エ)で始まります。a ではなく an を使います。"],
        ["these", "these は複数の名詞に使います。engineer は1人なので合いません。"],
        ["any", "any は否定文や疑問文でよく使います。ここでは合いません。"]
      ],
      why: "engineer は母音の音で始まる単数の名詞なので、an を使います。",
      point: "職業を言うときは、a / an をつける(She is an engineer.)。",
      ja: "彼女は大企業で技術者として働いています。" },
    { id: "grammar:232", topic: "plu", lv: 2,
      s: "All the ____ must wear a badge.", ans: "visitors",
      wrong: [
        ["visitor", "All the の後ろは複数形の名詞が必要です。"],
        ["visit", "visit は「訪問する」という動詞(または訪問)で、「人」を表しません。"],
        ["visiting", "visiting は〜ing の形で、All the の後ろの名詞としては合いません。"]
      ],
      why: "All the の後ろには複数形の名詞を置きます。「訪問者」は visitors です。",
      point: "all + 複数名詞。人を表す名詞は、-or / -er がつくことが多い。",
      ja: "訪問者は全員、バッジをつけなければなりません。" },
    { id: "grammar:233", topic: "agr", lv: 2,
      s: "Each of the employees ____ a laptop.", ans: "has",
      wrong: [
        ["have", "Each(それぞれ)は単数扱いです。have ではなく has にします。"],
        ["are having", "are having は複数用で、「持っている」の意味では使えません。"],
        ["having", "having だけでは動詞になりません。"]
      ],
      why: "Each は単数扱いです。動詞は単数の形(has)にします。",
      point: "each of + 複数名詞 + 単数の動詞。",
      ja: "従業員はそれぞれ、ノートパソコンを持っています。" },
    { id: "grammar:234", topic: "conj", lv: 2,
      s: "Please wait here ____ your name is called.", ans: "until",
      wrong: [
        ["during", "during は前置詞で、後ろに「主語 + 動詞」は続けられません。"],
        ["by", "by は前置詞で、後ろに「主語 + 動詞」は続けられません。"],
        ["while", "while は「〜している間」の意味です。名前が呼ばれる間待つのではなく、呼ばれるまで待ちます。"]
      ],
      why: "「名前が呼ばれるまで」を表すので、until を使います。",
      point: "until = 〜するまで(ずっと)。by = 〜までに(期限)。",
      ja: "名前が呼ばれるまで、ここでお待ちください。" },
    { id: "grammar:235", topic: "usage", lv: 2,
      s: "I'm afraid the manager is not ____ right now.", ans: "available",
      wrong: [
        ["avail", "avail は「役立つ」という動詞で、be動詞の後ろには合いません。"],
        ["availably", "availably という語は一般的ではありません。"],
        ["availability", "availability は名詞(利用できること)で、「会える」という意味の形容詞が必要です。"]
      ],
      why: "「(人が)手があいている、会える」は available と言います。",
      point: "available = 利用できる / (人が)手があいている。",
      ja: "あいにく、部長は今は手があいておりません。" },
    { id: "grammar:236", topic: "tense", lv: 3,
      s: "When I arrived, the meeting ____ already started.", ans: "had",
      wrong: [
        ["have", "過去の話で、have は合いません。「着いたときにはすでに始まっていた」は had です。"],
        ["has", "has は現在完了で、過去の話に合いません。"],
        ["will have", "will have は未来の完了を表すので、過去の話には合いません。"]
      ],
      why: "「着いたとき」より前に始まっていたので、過去完了(had + 過去分詞)を使います。",
      point: "過去のある時点より前のこと = 過去完了(had + 過去分詞)。",
      ja: "着いたときには、会議はすでに始まっていました。" },
    { id: "grammar:237", topic: "pass", lv: 3,
      s: "The new model ____ next spring.", ans: "will be released",
      wrong: [
        ["will release", "新しい機種は発売される側です。will release は「発売する」の意味になってしまいます。"],
        ["is releasing", "is releasing は「発売している」の意味で、機種が自分で発売するようになってしまいます。"],
        ["released", "released は過去形で、next spring(来年の春)とは合いません。"]
      ],
      why: "機種は「発売される」ので、未来の受け身(will be + 過去分詞)にします。",
      point: "未来の受け身 = will be + 過去分詞。",
      ja: "新しい機種は、来年の春に発売されます。" },
    { id: "grammar:238", topic: "inf", lv: 3,
      s: "It is important ____ all safety rules.", ans: "to follow",
      wrong: [
        ["following", "It is important の後ろは、to + 動詞の原形の形にします。"],
        ["follow", "to がないと、It is important の後ろの形になりません。"],
        ["followed", "followed は過去形・過去分詞で、この位置には置けません。"]
      ],
      why: "It is important の後ろには、to + 動詞の原形を置きます。",
      point: "It is + 形容詞 + to 不定詞 = 〜することは…だ。",
      ja: "安全の規則をすべて守ることが大切です。" },
    { id: "grammar:239", topic: "part", lv: 3,
      s: "Anyone ____ to attend should sign up by Friday.", ans: "wishing",
      wrong: [
        ["wished", "wished は過去形・過去分詞で、「希望する人」の意味になりません。"],
        ["wish", "wish は動詞の原形で、Anyone を説明する形になりません。"],
        ["wishes", "wishes は3単現の動詞で、Anyone の後ろに続けると別の文になってしまいます。"]
      ],
      why: "Anyone(だれでも)を後ろから説明するので、「〜したい(人)」を表す現在分詞の wishing を使います。",
      point: "名詞 + 〜ing = 〜している(名詞)。名詞を後ろから説明する。",
      ja: "出席を希望する人は、金曜日までに申し込んでください。" },
    { id: "grammar:240", topic: "rel", lv: 3,
      s: "The employee with ____ I spoke was very helpful.", ans: "whom",
      wrong: [
        ["who", "前置詞(with)の後ろでは、who ではなく whom を使います。"],
        ["whose", "whose は「〜の」の意味で、ここでは合いません。"],
        ["which", "which はものに使います。employee(人)には合いません。"]
      ],
      why: "前置詞 with の後ろで、先行詞が人なので whom を使います。",
      point: "前置詞 + whom(人)/ which(もの)。",
      ja: "私が話した従業員は、とても親切でした。" },
    { id: "grammar:241", topic: "comp", lv: 3,
      s: "This year's sales are ____ higher than last year's.", ans: "much",
      wrong: [
        ["very", "very は比較級(higher)を強められません。much を使います。"],
        ["more", "more higher のように、比較級にさらに more はつけません。"],
        ["most", "most は最上級に使います。than とは使えません。"]
      ],
      why: "比較級(higher)を強めるときは、much(ずっと)を使います。",
      point: "比較級を強める語 = much / far / a lot / even(very は使えない)。",
      ja: "今年の売上は、昨年よりずっと高いです。" },
    { id: "grammar:242", topic: "conj", lv: 3,
      s: "____ the hotel was full, we found a room elsewhere.", ans: "Although",
      wrong: [
        ["Despite", "Despite は前置詞で、後ろに「主語 + 動詞」は続けられません。"],
        ["However", "However は文と文の間で「しかし」と使う語で、1つの文の前につなぐ接続詞ではありません。"],
        ["Because of", "Because of は後ろに名詞が必要です。「主語 + 動詞」は続けられません。"]
      ],
      why: "後ろが「主語 + 動詞」で、「〜だけれども」の意味なので、接続詞の Although を使います。",
      point: "Although + 主語 + 動詞(〜だけれども)。Despite + 名詞。",
      ja: "ホテルは満室でしたが、私たちはほかの場所に部屋を見つけました。" },
    { id: "grammar:243", topic: "cnt", lv: 3,
      s: "The company provides a lot of ____ for new employees.", ans: "training",
      wrong: [
        ["trainings", "training は数えられない名詞で、ふつう複数形にしません。"],
        ["a training", "training は数えられない名詞で、a はつけません。"],
        ["many training", "many は数えられる複数形に使います。training は数えられない名詞です。"]
      ],
      why: "「研修」の意味の training は、数えられない名詞です。a lot of と一緒に使えます。",
      point: "数えられない名詞(training / information / advice など)は a をつけず、複数形にしない。",
      ja: "その会社は、新入社員にたくさんの研修を提供しています。" },
    { id: "grammar:244", topic: "usage", lv: 3,
      s: "Please ____ sure that the door is locked.", ans: "make",
      wrong: [
        ["do", "make sure で「確実にする、確かめる」の意味です。do は使いません。"],
        ["take", "take sure という言い方はありません。"],
        ["have", "have sure という言い方はありません。"]
      ],
      why: "「必ず〜するようにする、確かめる」は make sure (that) 〜 と言います。",
      point: "make sure (that) + 主語 + 動詞 = 確かに〜であるようにする。",
      ja: "ドアにかぎがかかっていることを、必ず確かめてください。" },
    { id: "grammar:245", topic: "agr", lv: 3,
      s: "The results of the survey ____ surprising.", ans: "were",
      wrong: [
        ["was", "主語は results(複数)です。単数の was は合いません。"],
        ["is", "主語は results(複数)です。単数の is は合いません。"],
        ["be", "be は原形で、この文の動詞の形になりません。"]
      ],
      why: "主語の中心は results(複数)なので、複数用の were を使います。",
      point: "主語の中心になる名詞に、動詞を合わせる(of 〜 の部分は無視する)。",
      ja: "調査の結果は、驚くべきものでした。" },
    { id: "grammar:246", topic: "pos", lv: 3,
      s: "The company is ____ expanding its overseas operations.", ans: "rapidly",
      wrong: [
        ["rapid", "rapid は形容詞で、動詞 expanding を説明する副詞が必要です。"],
        ["rapidity", "rapidity は名詞で、動詞を説明する働きがありません。"],
        ["rapids", "rapids は「急流」という名詞で、意味も合いません。"]
      ],
      why: "動詞 expanding を説明するのは副詞です。rapid の副詞形は rapidly です。",
      point: "動詞を説明する語 = 副詞(形容詞 + ly が多い)。",
      ja: "その会社は、海外での事業を急速に広げています。" },
    { id: "grammar:247", topic: "cond", lv: 4,
      s: "If it ____ for the delay, we would have arrived on time.", ans: "had not been",
      wrong: [
        ["was not", "If it was not for 〜 は現在の仮定の形です。過去の話では had not been を使います。"],
        ["were not", "If it were not for 〜 は現在の仮定の形です。主節が would have + 過去分詞なので、過去の仮定にします。"],
        ["has not been", "has not been は現在完了で、仮定法の形ではありません。"]
      ],
      why: "主節が would have arrived(過去の仮定)なので、If 節は had + 過去分詞の形にします。",
      point: "If it had not been for 〜 = もし〜がなかったら(過去の仮定)。",
      ja: "遅れがなければ、私たちは時間どおりに着いていたでしょう。" },
    { id: "grammar:248", topic: "pass", lv: 4,
      s: "The staff ____ to submit their reports by noon.", ans: "were told",
      wrong: [
        ["told", "told だけでは受け身になりません。be動詞が必要です。"],
        ["were telling", "were telling は「言っていた」の意味で、スタッフが言われる側という意味になりません。"],
        ["are tell", "are の後ろに動詞の原形は置けません。"]
      ],
      why: "スタッフは「言われた」側なので、受け身(were + 過去分詞)にします。",
      point: "be told to + 動詞の原形 = 〜するように言われる。",
      ja: "スタッフは、正午までに報告書を出すよう言われました。" },
    { id: "grammar:249", topic: "inf", lv: 4,
      s: "The firm is committed ____ the quality of its products.", ans: "to improving",
      wrong: [
        ["to improve", "be committed to の to は前置詞です。後ろは名詞か〜ing の形にします。"],
        ["improving", "be committed の後ろには to が必要です。"],
        ["for improve", "for の後ろは動詞の原形ではなく、名詞か〜ing の形です。また committed は to と結びつきます。"]
      ],
      why: "be committed to の to は前置詞なので、後ろは〜ing(improving)にします。",
      point: "be committed to + 〜ing = 〜することに力を入れている。",
      ja: "その会社は、製品の品質を高めることに力を入れています。" },
    { id: "grammar:250", topic: "part", lv: 4,
      s: "The board, ____ the proposal unrealistic, rejected it.", ans: "considering",
      wrong: [
        ["considered", "considered だけだと、「ボードが考えられた」という受け身の意味になってしまいます。"],
        ["consider", "consider は動詞の原形で、この位置には置けません。"],
        ["to consider", "to consider は「考えるために」という目的の意味になり、合いません。"]
      ],
      why: "取締役会は「考える」側なので、現在分詞の considering(〜と考えて)を使います。",
      point: "分詞構文：主語が「する側」なら 〜ing。理由や時を表す。",
      ja: "取締役会は、その提案を非現実的だと考え、却下しました。" },
    { id: "grammar:251", topic: "rel", lv: 4,
      s: "He is the only candidate ____ qualifications meet all the requirements.", ans: "whose",
      wrong: [
        ["who", "who は主語の働きをします。「彼の資格」と所有を表すには whose が必要です。"],
        ["which", "which は人に使いません。また所有の意味になりません。"],
        ["whom", "whom は目的語の働きをします。所有を表すには whose が必要です。"]
      ],
      why: "candidate(人)の「資格」と所有を表すので、whose を使います。",
      point: "whose + 名詞 = 〜の(人にもものにも使える)。",
      ja: "彼は、資格がすべての条件を満たしている唯一の候補者です。" },
    { id: "grammar:252", topic: "tense", lv: 4,
      s: "No sooner had we left the office ____ it began to rain.", ans: "than",
      wrong: [
        ["when", "No sooner と対になるのは than です。when は Hardly と対になります。"],
        ["then", "then は「そのとき」という副詞で、2つの文をつなげません。"],
        ["that", "that では No sooner との組み合わせになりません。than を使います。"]
      ],
      why: "No sooner A than B は、「A するとすぐに B」の形です。",
      point: "No sooner + had + 主語 + 過去分詞 + than 〜 = 〜するとすぐに…。",
      ja: "私たちが事務所を出たとたん、雨が降り始めました。" },
    { id: "grammar:253", topic: "conj", lv: 4,
      s: "The more carefully you read the contract, ____ errors you will find.", ans: "the more",
      wrong: [
        ["more", "「The + 比較級, the + 比較級」の形では、後ろにも the が必要です。"],
        ["the most", "the most は最上級です。この形には使えません。"],
        ["most", "most は最上級で、「The + 比較級, the + 比較級」には使えません。"]
      ],
      why: "「The + 比較級, the + 比較級」で、「〜すればするほど…」を表します。",
      point: "The more 〜, the more … = 〜すればするほど、ますます…。",
      ja: "契約書を注意深く読むほど、誤りがたくさん見つかります。" },
    { id: "grammar:254", topic: "comp", lv: 4,
      s: "Our new model is ____ more expensive than the old one.", ans: "far",
      wrong: [
        ["very", "very は比較級(more expensive)を強められません。far を使います。"],
        ["such", "such は名詞を強める語で、比較級の前には置けません。"],
        ["so", "so は比較級の前には使えません。far や much を使います。"]
      ],
      why: "比較級(more expensive)を強めるときは、far(はるかに)を使います。",
      point: "比較級を強める語 = far / much / a lot / even(very / so は使えない)。",
      ja: "私たちの新しい機種は、旧型よりはるかに高いです。" },
    { id: "grammar:255", topic: "usage", lv: 4,
      s: "The manager is in charge ____ the sales team.", ans: "of",
      wrong: [
        ["for", "in charge の後ろには of を置きます。for は使いません。"],
        ["in", "in charge in という形はありません。in charge of です。"],
        ["at", "in charge at という形はありません。in charge of です。"]
      ],
      why: "「〜を担当している」は be in charge of 〜 と言います。",
      point: "be in charge of 〜 = 〜を担当している、〜の責任者だ。",
      ja: "部長は営業チームを担当しています。" },
    { id: "grammar:256", topic: "para", lv: 4,
      s: "The system is easy to install, simple to use, and ____ to maintain.", ans: "cheap",
      wrong: [
        ["cheaply", "easy / simple と同じ形容詞でそろえます。cheaply は副詞なので合いません。"],
        ["cheapness", "cheapness は名詞で、easy / simple(形容詞)と形がそろいません。"],
        ["cheapen", "cheapen は動詞で、形容詞の並びとそろいません。"]
      ],
      why: "easy / simple と並べるので、同じ形容詞の cheap にそろえます。",
      point: "並列構造：A, B, and C は、同じ品詞・同じ形にそろえる。",
      ja: "そのシステムは、設置が簡単で、使い方も簡単で、維持費も安いです。" },
    { id: "grammar:257", topic: "qty", lv: 4,
      s: "____ the employees were present at the meeting.", ans: "Most of",
      wrong: [
        ["Most", "the の前に置くときは Most of にします。Most the とは言いません。"],
        ["Almost", "Almost は副詞で、the employees の前に直接置けません。"],
        ["Almost of", "Almost of という形はありません。Most of です。"]
      ],
      why: "「the + 名詞」の前では、Most of(〜のほとんど)の形にします。",
      point: "most of the + 名詞 = 〜のほとんど。most + 名詞(the なし)も可。",
      ja: "従業員のほとんどが、会議に出席していました。" },
    { id: "grammar:258", topic: "agr", lv: 4,
      s: "The manager, along with her assistants, ____ attending the seminar.", ans: "is",
      wrong: [
        ["are", "主語は The manager(単数)です。along with 〜は付け足しで、動詞は単数にします。"],
        ["were", "were は複数用で、現在の文には合いません。"],
        ["have been", "have been は複数用で、attending と合わせる形になりません。"]
      ],
      why: "along with 〜 は付け足しです。主語の The manager に合わせて、単数の is を使います。",
      point: "along with / as well as / together with 〜 は主語に含めない。",
      ja: "部長は補佐の人たちとともに、セミナーに出席しています。" },
    { id: "grammar:259", topic: "art", lv: 4,
      s: "He is ____ only person who knows the password.", ans: "the",
      wrong: [
        ["a", "only(唯一の)がつく名詞には、特定のものを表す the を使います。"],
        ["an", "only(唯一の)がつく名詞には、an ではなく the を使います。"],
        ["one", "one は数を表す語で、ここでは the が自然です。"]
      ],
      why: "only(唯一の)がつくと特定の1人になるので、the を使います。",
      point: "the + only / first / last / same + 名詞。",
      ja: "彼は、そのパスワードを知っている唯一の人です。" },
    { id: "grammar:260", topic: "pron", lv: 4,
      s: "The CEO ____ made the final decision.", ans: "himself",
      wrong: [
        ["him", "him は目的語の形で、主語を強める働きがありません。"],
        ["his", "his は「彼の」で、後ろに名詞が必要です。"],
        ["he", "he を主語の後ろに重ねると、文の形が合いません。"]
      ],
      why: "「本人が自分で」と強めるときは、再帰代名詞(himself)を名詞の後ろに置きます。",
      point: "The CEO himself = CEO 自身が。強めるときの再帰代名詞。",
      ja: "最終的な決定は、CEO 本人が下しました。" },
    { id: "grammar:261", topic: "tense", lv: 1,
      s: "The store ____ at nine every morning.", ans: "opens",
      wrong: [
        ["open", "主語が The store(3人称単数)の現在形では、動詞に s をつけて opens にします。"],
        ["opening", "opening だけでは動詞になりません。is opening なら進行形ですが、毎朝の習慣には現在形を使います。"],
        ["opened", "opened は過去形で、every morning(毎朝)の習慣とは合いません。"]
      ],
      why: "毎朝の習慣は現在形で表します。主語が単数なので opens にします。",
      point: "習慣 = 現在形。主語が he / she / it(単数)のとき、動詞に s(es)をつける。",
      ja: "その店は毎朝9時に開きます。" },
    { id: "grammar:262", topic: "art", lv: 1,
      s: "Could I have ____ glass of water, please?", ans: "a",
      wrong: [
        ["an", "glass は子音の音で始まるので、an ではなく a を使います。"],
        ["many", "many は複数の名詞に使います。glass は1杯なので合いません。"],
        ["these", "these は複数の名詞に使います。glass は1杯なので合いません。"]
      ],
      why: "glass は子音の音で始まる単数の名詞なので、a を使います。",
      point: "子音の音で始まる単数名詞の前は a、母音の音で始まるときは an。",
      ja: "水を1杯いただけますか。" },
    { id: "grammar:263", topic: "comp", lv: 1,
      s: "Today's meeting is ____ than yesterday's.", ans: "shorter",
      wrong: [
        ["short", "than(〜より)があるので、比較級にします。short のままでは合いません。"],
        ["shortest", "shortest は最上級です。than とは使えません。"],
        ["more short", "short のような短い形容詞は、more ではなく er をつけて比べます。"]
      ],
      why: "than があるので比較級にします。short は er をつけて shorter にします。",
      point: "短い形容詞の比較級 = 語尾に er。比べる相手は than で表す。",
      ja: "今日の会議は、昨日のより短いです。" },
    { id: "grammar:264", topic: "qty", lv: 1,
      s: "I don't have ____ time today.", ans: "much",
      wrong: [
        ["many", "many は数えられる名詞の複数形に使います。time は数えられない名詞です。"],
        ["a few", "a few は数えられる名詞の複数形に使います。time には合いません。"],
        ["these", "these は複数の名詞に使います。time は数えられない名詞です。"]
      ],
      why: "time は数えられない名詞なので、much(たくさんの)を使います。",
      point: "much + 数えられない名詞。many + 数えられる名詞の複数形。",
      ja: "今日は、あまり時間がありません。" },
    { id: "grammar:265", topic: "pron", lv: 1,
      s: "Mr. Lee forgot ____ umbrella.", ans: "his",
      wrong: [
        ["he", "he は主語の形です。umbrella の前には「彼の」の意味の形が必要です。"],
        ["him", "him は「彼を・彼に」の形で、名詞の前には置けません。"],
        ["himself", "himself は「彼自身」の形で、名詞の前には置けません。"]
      ],
      why: "名詞 umbrella の前に置いて「彼の」を表すのは、his です。",
      point: "代名詞：「〜の」は my / your / his / her / its / our / their。",
      ja: "Lee さんは、自分の傘を忘れました。" },
    { id: "grammar:266", topic: "pass", lv: 2,
      s: "The report must ____ by Friday.", ans: "be submitted",
      wrong: [
        ["submit", "must の後ろの動詞が原形では、「提出する側」になってしまいます。報告書は提出される側なので受け身にします。"],
        ["be submit", "be の後ろは過去分詞(submitted)にします。原形は使いません。"],
        ["submitted", "must の後ろに過去分詞だけは置けません。be が必要です。"]
      ],
      why: "報告書は「提出される」ものなので、must be + 過去分詞の受け身にします。",
      point: "助動詞 + be + 過去分詞 = 〜されなければならない・〜されるだろう。",
      ja: "報告書は金曜日までに提出されなければなりません。" },
    { id: "grammar:267", topic: "inf", lv: 2,
      s: "She enjoys ____ with international clients.", ans: "working",
      wrong: [
        ["to work", "enjoy の後ろは〜ing の形です。to 不定詞は使いません。"],
        ["work", "enjoy の後ろに動詞の原形は置けません。〜ing にします。"],
        ["worked", "worked は過去形・過去分詞で、enjoy の後ろには置けません。"]
      ],
      why: "enjoy の後ろは動名詞(〜ing)にします。",
      point: "enjoy / finish / avoid / consider + 〜ing。",
      ja: "彼女は、海外の顧客と仕事をするのを楽しんでいます。" },
    { id: "grammar:268", topic: "tense", lv: 2,
      s: "I ____ here since 2020.", ans: "have worked",
      wrong: [
        ["work", "since(〜以来)があるので、現在形では合いません。現在完了を使います。"],
        ["worked", "worked は過去形で、「いまも続いている」という since の意味と合いません。"],
        ["am working", "am working は「いま働いている最中」の意味で、since 2020 の継続を表せません。"]
      ],
      why: "「2020年からずっと」と、いまも続くことを表すので、現在完了形(have + 過去分詞)にします。",
      point: "since / for と一緒に使う継続は、現在完了(have + 過去分詞)。",
      ja: "私は2020年からここで働いています。" },
    { id: "grammar:269", topic: "conj", lv: 2,
      s: "I took a taxi ____ I was late.", ans: "because",
      wrong: [
        ["although", "although は「〜だけれども」の意味です。遅れたからタクシーに乗ったので、理由の because が合います。"],
        ["so", "so は結果を導きます。「遅れたので、タクシーに乗った」は、so は後ろ(結果)に置きます。"],
        ["if", "if は「もし〜なら」の意味で、ここでは意味が合いません。"]
      ],
      why: "「遅れていたので、タクシーに乗った」と理由を表すので、because を使います。",
      point: "because + 主語 + 動詞 = 〜なので(理由)。",
      ja: "遅れていたので、タクシーに乗りました。" },
    { id: "grammar:270", topic: "rel", lv: 2,
      s: "That is the building ____ our office is located.", ans: "where",
      wrong: [
        ["who", "who は人に使います。building(建物)は場所で、合いません。"],
        ["whose", "whose は「〜の」の意味で、ここでは合いません。"],
        ["when", "when は時を表す語で、場所の building には使いません。"]
      ],
      why: "先行詞が場所(the building)で、後ろが完全な文なので、where を使います。",
      point: "場所 + where + 完全な文。時 + when + 完全な文。",
      ja: "あれが、私たちの事務所があるビルです。" },
    { id: "grammar:271", topic: "part", lv: 2,
      s: "The ____ meeting was cancelled.", ans: "scheduled",
      wrong: [
        ["schedule", "schedule は動詞か名詞で、meeting の前に置くと意味が通りません。"],
        ["scheduling", "scheduling は「予定を組むこと」の意味で、「予定されていた会議」の意味にはなりません。"],
        ["schedules", "schedules は複数形・3単現で、meeting の前に置けません。"]
      ],
      why: "会議は「予定された」ものなので、過去分詞の scheduled で meeting を説明します。",
      point: "名詞を説明する過去分詞 = 〜された(受け身の意味)。",
      ja: "予定されていた会議は、中止になりました。" },
    { id: "grammar:272", topic: "plu", lv: 2,
      s: "The ____ in this department are very busy.", ans: "employees",
      wrong: [
        ["employee", "are(複数)の主語になるので、名詞も複数形にします。"],
        ["employment", "employment は「雇用」の意味で、「従業員」の意味ではありません。"],
        ["employed", "employed は「雇われた」という形容詞で、名詞としては合いません。"]
      ],
      why: "主語は人を表す複数の名詞です。employee に s をつけて employees にします。",
      point: "are などの複数の動詞が続くときは、主語も複数形にする。",
      ja: "この部署の従業員は、とても忙しいです。" },
    { id: "grammar:273", topic: "cnt", lv: 2,
      s: "Could you give me some ____ on this matter?", ans: "advice",
      wrong: [
        ["advices", "advice は数えられない名詞で、複数形にしません。"],
        ["an advice", "advice は数えられない名詞なので、an はつけません。"],
        ["many advice", "many は数えられる名詞の複数形に使います。advice は数えられません。"]
      ],
      why: "advice(助言)は数えられない名詞です。some とは一緒に使えます。",
      point: "数えられない名詞(advice / information / furniture など)は、a をつけず、複数形にしない。",
      ja: "この件について、助言をいただけますか。" },
    { id: "grammar:274", topic: "comp", lv: 2,
      s: "This is ____ expensive than I expected.", ans: "more",
      wrong: [
        ["most", "most は最上級で、than とは使えません。"],
        ["much", "much の後ろに expensive を置いても、「より高い」の比較の形になりません。"],
        ["very", "very は比較の形(than)とは使えません。"]
      ],
      why: "長い形容詞 expensive は、more をつけて比較級にします。than とよく使います。",
      point: "長い形容詞の比較級 = more + 形容詞 + than。",
      ja: "これは、思っていたより高いです。" },
    { id: "grammar:275", topic: "usage", lv: 2,
      s: "Please ____ attention to the safety signs.", ans: "pay",
      wrong: [
        ["make", "make attention という言い方はありません。pay attention です。"],
        ["do", "do attention という言い方はありません。pay attention です。"],
        ["take", "take attention という言い方はありません。pay attention です。"]
      ],
      why: "「注意を払う」は pay attention (to 〜) と言います。",
      point: "pay attention to 〜 = 〜に注意を払う(決まった組み合わせ)。",
      ja: "安全表示に注意してください。" },
    { id: "grammar:276", topic: "cond", lv: 3,
      s: "If I ____ more time, I would join the project.", ans: "had",
      wrong: [
        ["have", "would join(仮定の文)の If 節は過去形にします。have では合いません。"],
        ["will have", "If 節には will は置きません。また仮定の文では過去形にします。"],
        ["would have", "If 節には would は置きません。過去形(had)にします。"]
      ],
      why: "主節が would join(いまの仮定)なので、If 節は過去形(had)にします。",
      point: "If + 過去形, 主語 + would + 動詞の原形 = もし〜なら…するのに。",
      ja: "もっと時間があれば、そのプロジェクトに加わるのですが。" },
    { id: "grammar:277", topic: "pass", lv: 3,
      s: "The documents ____ to the client yesterday.", ans: "were sent",
      wrong: [
        ["sent", "sent だけでは受け身になりません。were が必要です。"],
        ["are sent", "are sent は現在の受け身で、yesterday(昨日)とは合いません。"],
        ["were sending", "were sending は「送っていた」の意味で、書類が送る側になってしまいます。"]
      ],
      why: "書類は「送られた」側で、昨日の話なので、過去の受け身(were + 過去分詞)にします。",
      point: "過去の受け身 = was / were + 過去分詞。",
      ja: "書類は昨日、顧客に送られました。" },
    { id: "grammar:278", topic: "inf", lv: 3,
      s: "The manager asked me ____ the schedule.", ans: "to change",
      wrong: [
        ["changing", "ask + 人 の後ろは、to + 動詞の原形の形にします。"],
        ["change", "to がないと、ask + 人 の後ろの形になりません。"],
        ["changed", "changed は過去形・過去分詞で、この位置には置けません。"]
      ],
      why: "ask + 人 + to + 動詞の原形で、「人に〜するよう頼む」の意味です。",
      point: "ask / tell / want + 人 + to 不定詞。",
      ja: "部長は私に、予定を変更するよう頼みました。" },
    { id: "grammar:279", topic: "part", lv: 3,
      s: "The man ____ at the desk is our new manager.", ans: "sitting",
      wrong: [
        ["sat", "sat は過去形・過去分詞で、「机に座っている男性」の意味になりません。"],
        ["sit", "sit は動詞の原形で、The man を説明する形になりません。"],
        ["sits", "sits を入れると、文に動詞が2つになってしまいます。"]
      ],
      why: "「座っている」男性を表すので、現在分詞の sitting で The man を後ろから説明します。",
      point: "名詞 + 〜ing = 〜している(名詞)。",
      ja: "机に座っている男性が、私たちの新しい部長です。" },
    { id: "grammar:280", topic: "rel", lv: 3,
      s: "The project, ____ was completed last month, was a success.", ans: "which",
      wrong: [
        ["that", "前に , をつけて説明を足すときは、that は使えません。which を使います。"],
        ["who", "who は人に使います。project(もの)には合いません。"],
        ["whose", "whose は「〜の」の意味で、ここでは合いません。"]
      ],
      why: "先行詞はものの The project で、前に , があるので、which を使います。",
      point: ", which = 前の名詞に説明を足す(that は使えない)。",
      ja: "先月完了したそのプロジェクトは、成功でした。" },
    { id: "grammar:281", topic: "tense", lv: 3,
      s: "She ____ on the report since nine o'clock.", ans: "has been working",
      wrong: [
        ["works", "since(〜以来)があるので、現在形では合いません。"],
        ["worked", "worked は過去形で、「いまも続いている」という since の意味に合いません。"],
        ["is working", "is working は「いま働いている最中」の意味で、since 以来の継続を表せません。"]
      ],
      why: "9時からずっと続いていることを表すので、現在完了進行形(have been + 〜ing)を使います。",
      point: "have / has been + 〜ing = (ずっと)〜し続けている。",
      ja: "彼女は9時から、報告書に取り組み続けています。" },
    { id: "grammar:282", topic: "conj", lv: 3,
      s: "Neither the price ____ the location was suitable.", ans: "nor",
      wrong: [
        ["or", "neither の相手は nor です。or は either と組みます。"],
        ["and", "neither の相手は nor です。and は使えません。"],
        ["but", "neither の相手は nor です。but は使えません。"]
      ],
      why: "neither は nor と組んで、「A も B も〜ない」の意味を表します。",
      point: "neither A nor B = AもBも〜ない。either A or B = AかBのどちらか。",
      ja: "価格も場所も、合っていませんでした。" },
    { id: "grammar:283", topic: "agr", lv: 3,
      s: "Everyone in the office ____ a copy of the plan.", ans: "has",
      wrong: [
        ["have", "Everyone は単数扱いです。have ではなく has を使います。"],
        ["are having", "are having は複数用で、「持っている」の意味では使えません。"],
        ["having", "having だけでは動詞になりません。"]
      ],
      why: "Everyone(みんな)は単数扱いです。動詞は単数の形(has)にします。",
      point: "everyone / everybody / each は単数扱い。",
      ja: "事務所の全員が、その計画のコピーを持っています。" },
    { id: "grammar:284", topic: "comp", lv: 3,
      s: "She is the ____ qualified of all the applicants.", ans: "most",
      wrong: [
        ["more", "more は2つを比べる比較級です。「すべての応募者のうち」は最上級を使います。"],
        ["much", "much は比較を強める語で、the の後ろには合いません。"],
        ["very", "very は the の後ろで最上級の形を作りません。"]
      ],
      why: "「すべての応募者のうち」なので、最上級(the most + 形容詞)にします。",
      point: "長い形容詞の最上級 = the most + 形容詞。",
      ja: "彼女は、全応募者のなかで最も適性があります。" },
    { id: "grammar:285", topic: "usage", lv: 3,
      s: "The company is responsible ____ the damage.", ans: "for",
      wrong: [
        ["of", "responsible の後ろには、of ではなく for を使います。"],
        ["to", "responsible to は「〜に対して責任がある(人)」です。damage(損害)の前では for です。"],
        ["at", "responsible at という形はありません。responsible for です。"]
      ],
      why: "「〜に責任がある」は be responsible for 〜 と言います。",
      point: "be responsible for 〜 = 〜に責任がある。",
      ja: "その会社に、損害の責任があります。" },
    { id: "grammar:286", topic: "pos", lv: 3,
      s: "The ____ of the project surprised everyone.", ans: "success",
      wrong: [
        ["succeed", "succeed は動詞です。The の後ろ、of の前には名詞が必要です。"],
        ["successful", "successful は形容詞で、後ろに名詞が必要です。"],
        ["successfully", "successfully は副詞で、名詞の位置には置けません。"]
      ],
      why: "The の後ろ、of の前なので名詞が入ります。「成功」は success です。",
      point: "動詞 succeed → 名詞 success → 形容詞 successful → 副詞 successfully。",
      ja: "そのプロジェクトの成功は、全員を驚かせました。" },
    { id: "grammar:287", topic: "cond", lv: 4,
      s: "I wish I ____ the offer last year.", ans: "had accepted",
      wrong: [
        ["accepted", "過去のことへの後悔は、過去完了(had + 過去分詞)で表します。"],
        ["accept", "accept は原形で、I wish の後ろの形に合いません。"],
        ["would accept", "would accept は「これから受ける」という意味になり、過去のことへの後悔になりません。"]
      ],
      why: "「昨年〜していればよかった」と過去の後悔を表すので、I wish + 過去完了(had + 過去分詞)にします。",
      point: "I wish + had + 過去分詞 = 〜だったらよかったのに(過去の後悔)。",
      ja: "昨年、その申し出を受けていればよかったです。" },
    { id: "grammar:288", topic: "pass", lv: 4,
      s: "The proposal is believed ____ by the board.", ans: "to have been approved",
      wrong: [
        ["to approve", "proposal は承認される側なので、受け身の形が必要です。"],
        ["approving", "approving は「承認している」の意味で、受け身になりません。"],
        ["to be approving", "to be approving は進行形で、「承認されている」の意味になりません。"]
      ],
      why: "提案は「承認された」と考えられているので、完了の受け身(to have been + 過去分詞)にします。",
      point: "be believed to have been + 過去分詞 = 〜されたと考えられている。",
      ja: "その提案は、取締役会で承認されたと考えられています。" },
    { id: "grammar:289", topic: "inf", lv: 4,
      s: "The company is considering ____ a branch in Seoul.", ans: "opening",
      wrong: [
        ["to open", "consider の後ろは〜ing の形です。to 不定詞は使いません。"],
        ["open", "consider の後ろに動詞の原形は置けません。〜ing にします。"],
        ["opened", "opened は過去形・過去分詞で、consider の後ろには置けません。"]
      ],
      why: "consider(検討する)の後ろは、動名詞(〜ing)にします。",
      point: "consider / avoid / finish / enjoy + 〜ing。",
      ja: "その会社は、ソウルに支店を開くことを検討しています。" },
    { id: "grammar:290", topic: "part", lv: 4,
      s: "____ the deadline, the team worked overtime.", ans: "Having missed",
      wrong: [
        ["Missed", "Missed だけだと、「チームが逃された」という受け身の意味になってしまいます。"],
        ["Miss", "Miss は動詞の原形で、この位置には置けません。"],
        ["To missed", "to の後ろは動詞の原形です。missed は置けません。"]
      ],
      why: "締め切りを逃したのは、残業より前のことなので、完了の分詞構文(Having + 過去分詞)を使います。",
      point: "Having + 過去分詞 = 〜したあとで / 〜したので(前のこと)。",
      ja: "締め切りを逃したため、チームは残業しました。" },
    { id: "grammar:291", topic: "rel", lv: 4,
      s: "____ surprised us was the low price.", ans: "What",
      wrong: [
        ["That", "That は「〜ということ」の意味で、ここでは「驚かせたこと」の意味にならず、文の形も合いません。"],
        ["Which", "Which は先行詞が必要です。文頭では使えません。"],
        ["It", "It を置くと、文の主語が重なってしまいます。"]
      ],
      why: "「私たちを驚かせたもの」という名詞のかたまりを作るので、What を使います。",
      point: "What + 動詞 〜 = 〜すること / 〜するもの(名詞のかたまり)。",
      ja: "私たちを驚かせたのは、その低い価格でした。" },
    { id: "grammar:292", topic: "tense", lv: 4,
      s: "By the time we arrived, the show ____.", ans: "had ended",
      wrong: [
        ["ended", "By the time(〜までには)の文では、着いたときより前に終わっていた意味で、過去完了を使います。"],
        ["has ended", "has ended は現在完了で、過去の話には合いません。"],
        ["would end", "would end は「終わるだろう」の意味で、すでに終わっていた意味になりません。"]
      ],
      why: "「着いたときには、すでに終わっていた」なので、過去完了(had + 過去分詞)を使います。",
      point: "By the time + 過去 → 主節は過去完了(had + 過去分詞)。",
      ja: "私たちが着いたときには、ショーはすでに終わっていました。" },
    { id: "grammar:293", topic: "conj", lv: 4,
      s: "____ you finish the report, you can go home.", ans: "Once",
      wrong: [
        ["Unless", "Unless は「〜でない限り」の意味で、ここでは意味が合いません。"],
        ["Despite", "Despite は前置詞で、後ろに「主語 + 動詞」は続けられません。"],
        ["While", "While は「〜している間」の意味で、「終えたら」の意味になりません。"]
      ],
      why: "「いったん〜したら」の意味で、Once(〜したら、〜するとすぐ)を使います。",
      point: "Once + 主語 + 動詞 = いったん〜したら。",
      ja: "報告書を終えたら、帰ってもいいですよ。" },
    { id: "grammar:294", topic: "comp", lv: 4,
      s: "The new design is not ____ good as the old one.", ans: "as",
      wrong: [
        ["than", "than は比較級の後ろで使います。not … as … as の形で as が必要です。"],
        ["that", "that では、比べる形(as 〜 as)になりません。"],
        ["like", "like は前置詞で、not … as good as の形には使えません。"]
      ],
      why: "「…ほど〜ない」は、not as + 形容詞 + as … の形です。",
      point: "as + 形容詞 + as = …と同じくらい〜。not as 〜 as = …ほど〜ない。",
      ja: "新しいデザインは、前のデザインほど良くありません。" },
    { id: "grammar:295", topic: "usage", lv: 4,
      s: "Please ____ free to contact us.", ans: "feel",
      wrong: [
        ["make", "make free という言い方はありません。feel free です。"],
        ["get", "get free という言い方はありません。feel free です。"],
        ["have", "have free という言い方はありません。feel free です。"]
      ],
      why: "「遠慮なく〜してください」は feel free to + 動詞の原形と言います。",
      point: "Please feel free to 〜 = ご自由に(遠慮なく)〜してください。",
      ja: "遠慮なく、私たちにご連絡ください。" },
    { id: "grammar:296", topic: "para", lv: 4,
      s: "The manager is skilled at planning, ____, and leading.", ans: "organizing",
      wrong: [
        ["organize", "planning / leading が〜ing の形なので、〜ing にそろえます。"],
        ["organized", "organized は過去形・過去分詞で、〜ing の並びとそろいません。"],
        ["to organize", "to 不定詞は、〜ing の並びと形がそろいません。"]
      ],
      why: "planning / leading に形をそろえて、〜ing の organizing にします。",
      point: "並列構造：A, B, and C は、同じ形(〜ing など)にそろえる。",
      ja: "その管理職は、計画、まとめ役、指導が得意です。" },
    { id: "grammar:297", topic: "agr", lv: 4,
      s: "Either of the two proposals ____ acceptable.", ans: "is",
      wrong: [
        ["are", "Either of 〜 は単数扱いです。are ではなく is にします。"],
        ["were", "were は複数用で、現在の文には合いません。"],
        ["have been", "have been は複数用で、この文の形に合いません。"]
      ],
      why: "Either of 〜 は「どちらか1つ」の意味で、単数扱いです。動詞は is にします。",
      point: "either of / neither of + 複数名詞 + 単数の動詞(ふつうの書き言葉)。",
      ja: "2つの提案のどちらでも、受け入れられます。" },
    { id: "grammar:298", topic: "qty", lv: 4,
      s: "The amount of paper we use ____ increased.", ans: "has",
      wrong: [
        ["have", "主語は The amount(単数)です。paper にまどわされず、単数の has を使います。"],
        ["are", "are は複数用で、increased と合わせる形にもなりません。"],
        ["were", "were は複数用で、現在の話に合いません。"]
      ],
      why: "主語の中心は The amount(単数)です。動詞は has にします。",
      point: "the amount of + 数えられない名詞 + 単数動詞。a number of + 複数名詞 + 複数動詞。",
      ja: "私たちが使う紙の量は、増えています。" },
    { id: "grammar:299", topic: "pos", lv: 4,
      s: "She made a ____ decision.", ans: "wise",
      wrong: [
        ["wisely", "wisely は副詞で、名詞 decision を説明できません。"],
        ["wisdom", "wisdom は名詞で、decision の前に置いても意味が通りません。"],
        ["wisen", "wisen という語は、ふつう使いません。"]
      ],
      why: "名詞 decision を説明するのは形容詞です。wise(賢明な)が合います。",
      point: "名詞を説明 = 形容詞。動詞や形容詞を説明 = 副詞。",
      ja: "彼女は賢明な決断をしました。" },
    { id: "grammar:300", topic: "art", lv: 4,
      s: "It took us ____ hour to repair the machine.", ans: "an",
      wrong: [
        ["a", "hour の h は発音しないので、母音で始まる音です。a ではなく an を使います。"],
        ["these", "these は複数の名詞に使います。hour は1時間なので合いません。"],
        ["many", "many は複数の名詞に使います。hour は1つなので合いません。"]
      ],
      why: "hour は h を読まず、母音で始まる音です。an を使います。",
      point: "つづりではなく、音で a / an を選ぶ(an hour, an honest man)。",
      ja: "その機械を直すのに、1時間かかりました。" }
  ]
};
