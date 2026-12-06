// TOEICリスニングデータ（v1.6）。オリジナル問題で、TOEIC公式の問題ではありません。レベルは目安です。
// 音声は端末の「読み上げ機能」を使います。本物のTOEICの音声(ナレーター)とは、聞こえ方がちがいます。
// 【問題の書き方】1問ごとに固有のidを付けます。並び順は関係ありません。idは一度使ったら、ほかの問題に使い回しません。
//   id   : 固有の番号(学習の記録はこの番号で保存されます)   type : dict(ディクテーション) / resp(応答選び)   lv : レベル(1〜4)
//   dict : s = 英文(空欄は ____) / ans = 空欄に入る語 / wrong = 不正解3つ [選択肢, 理由]。音声は、空欄に ans を入れた英文を読み上げます
//   resp : q = 読み上げる質問 / ans = 正しい返事 / wrong = 不正解2つ [返事, 理由]
//   why : 正解の理由   ja : 日本語訳
window.LISTENING = {
  id: "listening",
  name: "リスニング",
  types: [
    { id: "dict", name: "ディクテーション", guide: "音声を聞いて、空欄に入る語を選ぼう" },
    { id: "resp", name: "応答選び", guide: "質問を聞いて、合う返事を選ぼう" }
  ],
  questions: [
    { id: "listen:001", type: "dict", lv: 1,
      s: "The meeting starts at ____ o'clock.", ans: "nine",
      wrong: [
        ["five", "five は「5」です。音声は nine(9) です。"],
        ["one", "one は「1」です。音声は nine(9) です。"],
        ["ten", "ten は「10」です。音声は nine(9) です。"]
      ],
      why: "音声は「nine(ナイン)」です。数字は、何度か聞いて、音のちがいをつかみましょう。", ja: "会議は9時に始まります。" },
    { id: "listen:002", type: "dict", lv: 1,
      s: "Our store is closed on ____.", ans: "Sunday",
      wrong: [
        ["Monday", "Monday は「月曜日」です。音声は Sunday(日曜日) です。"],
        ["Friday", "Friday は「金曜日」です。音声は Sunday(日曜日) です。"],
        ["Tuesday", "Tuesday は「火曜日」です。音声は Sunday(日曜日) です。"]
      ],
      why: "音声は「Sunday(日曜日)」です。曜日は、語の最初の音に注意しましょう。", ja: "当店は日曜日が休みです。" },
    { id: "listen:003", type: "dict", lv: 1,
      s: "The conference room is on the ____ floor.", ans: "third",
      wrong: [
        ["first", "first は「1番目」です。音声は third(3番目) です。"],
        ["fifth", "fifth は「5番目」です。音声は third(3番目) です。"],
        ["sixth", "sixth は「6番目」です。音声は third(3番目) です。"]
      ],
      why: "音声は「third(3番目)」です。最後の th の音も聞きます。", ja: "会議室は3階です。" },
    { id: "listen:004", type: "dict", lv: 1,
      s: "She ____ the report yesterday.", ans: "finished",
      wrong: [
        ["started", "started は「始めた」です。音声は finished(終えた) です。"],
        ["checked", "checked は「確認した」です。音声は finished(終えた) です。"],
        ["printed", "printed は「印刷した」です。音声は finished(終えた) です。"]
      ],
      why: "音声は「finished(終えた)」です。過去を表す語の終わりの音(-ed)も聞き取りましょう。", ja: "彼女は昨日、報告書を仕上げました。" },
    { id: "listen:005", type: "dict", lv: 1,
      s: "We are ____ a new office next month.", ans: "opening",
      wrong: [
        ["closing", "closing は「閉める」です。音声は opening(開く) です。"],
        ["buying", "buying は「買う」です。音声は opening(開く) です。"],
        ["renting", "renting は「借りる」です。音声は opening(開く) です。"]
      ],
      why: "音声は「opening(開く)」です。音だけで判断します。", ja: "来月、新しい事務所を開きます。" },
    { id: "listen:006", type: "dict", lv: 1,
      s: "The train leaves at ____.", ans: "six thirty",
      wrong: [
        ["six thirteen", "six thirteen は「6時13分」です。音声は six thirty(6時30分) です。"],
        ["seven thirty", "seven thirty は「7時30分」です。音声は six thirty(6時30分) です。"],
        ["six fifty", "six fifty は「6時50分」です。音声は six thirty(6時30分) です。"]
      ],
      why: "音声は「six thirty」です。thirty は前の th を強く、thirteen は後ろの teen を強く言います。", ja: "電車は6時30分に出ます。" },
    { id: "listen:007", type: "dict", lv: 2,
      s: "Please send me the ____ by Friday.", ans: "invoice",
      wrong: [
        ["invitation", "invitation は「招待状」です。音声は invoice(請求書) です。"],
        ["inventory", "inventory は「在庫」です。音声は invoice(請求書) です。"],
        ["insurance", "insurance は「保険」です。音声は invoice(請求書) です。"]
      ],
      why: "音声は「invoice(請求書)」です。2つ目の音まで聞きます。", ja: "金曜日までに請求書を送ってください。" },
    { id: "listen:008", type: "dict", lv: 2,
      s: "The ____ was delayed because of the storm.", ans: "flight",
      wrong: [
        ["fight", "fight は「けんか」です。音声は flight(飛行機の便) です。"],
        ["light", "light は「光・明かり」です。音声は flight(飛行機の便) です。"],
        ["fright", "fright は「恐怖」です。音声は flight(飛行機の便) です。"]
      ],
      why: "音声は「flight(便)」です。fl の音に注意します。", ja: "その便は嵐のため遅れました。" },
    { id: "listen:009", type: "dict", lv: 2,
      s: "The new manager ____ next week.", ans: "starts",
      wrong: [
        ["stops", "stops は「止まる」です。音声は starts(始まる・着任する) です。"],
        ["stays", "stays は「とどまる」です。音声は starts(始まる・着任する) です。"],
        ["moves", "moves は「移る」です。音声は starts(始まる・着任する) です。"]
      ],
      why: "音声は「starts」です。st の次の音(a)を聞き分けます。", ja: "新しいマネージャーは来週着任します。" },
    { id: "listen:010", type: "dict", lv: 2,
      s: "He is responsible for ____ new employees.", ans: "training",
      wrong: [
        ["hiring", "hiring は「採用すること」です。音声は training(研修すること) です。"],
        ["paying", "paying は「給料を払うこと」です。音声は training(研修すること) です。"],
        ["meeting", "meeting は「会うこと」です。音声は training(研修すること) です。"]
      ],
      why: "音声は「training(研修)」です。意味がどれも合いそうなので、音だけで判断します。", ja: "彼は新入社員の研修を担当しています。" },
    { id: "listen:011", type: "dict", lv: 2,
      s: "The seminar costs ____ dollars.", ans: "fifty",
      wrong: [
        ["fifteen", "fifteen は「15」です。音声は fifty(50) です。"],
        ["forty", "forty は「40」です。音声は fifty(50) です。"],
        ["five", "five は「5」です。音声は fifty(50) です。"]
      ],
      why: "音声は「fifty(50)」です。fifteen は後ろの teen を強く、fifty は前を強く言います。", ja: "そのセミナーは50ドルです。" },
    { id: "listen:012", type: "dict", lv: 2,
      s: "Sales rose by ____ percent last year.", ans: "thirteen",
      wrong: [
        ["thirty", "thirty は「30」です。音声は thirteen(13) です。"],
        ["three", "three は「3」です。音声は thirteen(13) です。"],
        ["fifty", "fifty は「50」です。音声は thirteen(13) です。"]
      ],
      why: "音声は「thirteen(13)」です。後ろの teen を強く言います。", ja: "昨年の売上は13%伸びました。" },
    { id: "listen:013", type: "dict", lv: 3,
      s: "She asked me to ____ the contract.", ans: "review",
      wrong: [
        ["renew", "renew は「更新する」です。音声は review(見直す) です。"],
        ["revise", "revise は「修正する」です。音声は review(見直す) です。"],
        ["reveal", "reveal は「明かす」です。音声は review(見直す) です。"]
      ],
      why: "音声は「review(見直す)」です。2つ目の音(v)が決め手です。", ja: "彼女は私に、契約書を見直すよう頼みました。" },
    { id: "listen:014", type: "dict", lv: 3,
      s: "We need to ____ the deadline.", ans: "extend",
      wrong: [
        ["expand", "expand は「広げる」です。音声は extend(延ばす) です。"],
        ["expect", "expect は「予期する」です。音声は extend(延ばす) です。"],
        ["expend", "expend は「費やす」です。音声は extend(延ばす) です。"]
      ],
      why: "音声は「extend(延ばす)」です。ex- で始まる語が並ぶので、次の音(t)が決め手です。", ja: "締め切りを延ばす必要があります。" },
    { id: "listen:015", type: "dict", lv: 3,
      s: "The shipment was ____ because of a customs problem.", ans: "delayed",
      wrong: [
        ["delivered", "delivered は「届けられた」です。音声は delayed(遅れた) です。"],
        ["denied", "denied は「拒否された」です。音声は delayed(遅れた) です。"],
        ["detailed", "detailed は「詳しく説明された」です。音声は delayed(遅れた) です。"]
      ],
      why: "音声は「delayed(遅れた)」です。語の終わりまで聞きます。", ja: "通関の問題で、積み荷は遅れました。" },
    { id: "listen:016", type: "dict", lv: 3,
      s: "We will ____ the results next week.", ans: "release",
      wrong: [
        ["receive", "receive は「受け取る」です。音声は release(公表する) です。"],
        ["relieve", "relieve は「和らげる」です。音声は release(公表する) です。"],
        ["reveal", "reveal は「明かす」です。音声は release(公表する) です。"]
      ],
      why: "音声は「release(公表する)」です。re- の後ろの音のちがいに注意します。", ja: "私たちは来週、結果を公表します。" },
    { id: "listen:017", type: "dict", lv: 3,
      s: "The company ____ its profits last year.", ans: "doubled",
      wrong: [
        ["doubted", "doubted は「疑った」です。音声は doubled(2倍にした) です。"],
        ["troubled", "troubled は「悩ませた」です。音声は doubled(2倍にした) です。"],
        ["double", "double は「2倍の・2倍にする(現在の形)」です。音声は doubled(2倍にした) です。"]
      ],
      why: "音声は「doubled(2倍にした)」です。語の終わりの音(-led)まで聞き取りましょう。", ja: "その会社は昨年、利益を2倍にしました。" },
    { id: "listen:018", type: "dict", lv: 4,
      s: "The ____ of the new policy has been postponed.", ans: "implementation",
      wrong: [
        ["imitation", "imitation は「まね」です。音声は implementation(実施) です。"],
        ["immigration", "immigration は「移民・入国」です。音声は implementation(実施) です。"],
        ["implication", "implication は「含み・影響」です。音声は implementation(実施) です。"]
      ],
      why: "音声は「implementation(実施)」です。中ほどの音まで聞きます。", ja: "新しい方針の実施は延期されました。" },
    { id: "listen:019", type: "dict", lv: 4,
      s: "Employees must ____ with the new regulations.", ans: "comply",
      wrong: [
        ["compare", "compare は「比べる」です。音声は comply(従う) です。"],
        ["complain", "complain は「不満を言う」です。音声は comply(従う) です。"],
        ["complete", "complete は「完成させる」です。音声は comply(従う) です。"]
      ],
      why: "音声は「comply(従う)」です。3つ目の音が決め手です。", ja: "従業員は新しい規則に従わなければなりません。" },
    { id: "listen:020", type: "dict", lv: 4,
      s: "The ____ was approved unanimously at the meeting.", ans: "proposal",
      wrong: [
        ["proposition", "proposition は「命題・提案」(別の語)です。音声は proposal(提案) です。"],
        ["position", "position は「地位・立場」です。音声は proposal(提案) です。"],
        ["promotion", "promotion は「昇進・販売促進」です。音声は proposal(提案) です。"]
      ],
      why: "音声は「proposal(提案)」です。proposition とは、語の終わりの音がちがいます。", ja: "その提案は、会議で全員一致で承認されました。" },
    { id: "listen:021", type: "resp", lv: 1,
      q: "Where is the meeting room?", ans: "It's on the second floor.",
      wrong: [
        ["Yes, it was great.", "Where は場所を聞く質問です。Yes / No では答えられません。"],
        ["At three o'clock.", "「3時に」は時間を答える言い方です。Where には場所で答えます。"]
      ],
      why: "「どこ」と聞かれたので、場所を答える「2階です」が合います。", ja: "質問：会議室はどこですか。／答え：2階です。" },
    { id: "listen:022", type: "resp", lv: 1,
      q: "When does the store open?", ans: "At nine a.m.",
      wrong: [
        ["In the next building.", "場所を答えています。When には時間で答えます。"],
        ["Yes, it does.", "When は「いつ」を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「いつ」と聞かれたので、時間を答える「午前9時です」が合います。", ja: "質問：その店はいつ開きますか。／答え：午前9時です。" },
    { id: "listen:023", type: "resp", lv: 1,
      q: "Who is the new manager?", ans: "Ms. Tanaka is.",
      wrong: [
        ["By train.", "By train は手段です。Who には人で答えます。"],
        ["Next Monday.", "Next Monday は時を表します。Who には人で答えます。"]
      ],
      why: "「だれ」と聞かれたので、人を答える「Tanaka さんです」が合います。", ja: "質問：新しいマネージャーはだれですか。／答え：Tanaka さんです。" },
    { id: "listen:024", type: "resp", lv: 1,
      q: "Would you like some coffee?", ans: "Yes, please.",
      wrong: [
        ["At two o'clock.", "「2時に」は時間です。コーヒーをすすめる質問の答えになりません。"],
        ["He is a teacher.", "人の紹介です。すすめられたことへの返事になりません。"]
      ],
      why: "飲み物をすすめられたので、「はい、お願いします」と答える Yes, please. が合います。", ja: "質問：コーヒーはいかがですか。／答え：はい、お願いします。" },
    { id: "listen:025", type: "resp", lv: 1,
      q: "How many people are coming?", ans: "About twenty.",
      wrong: [
        ["By bus.", "By bus は手段の答えです。How many は数を聞きます。"],
        ["Yes, I am.", "How many は数を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「何人」と聞かれたので、数を答える「約20人です」が合います。", ja: "質問：何人来ますか。／答え：約20人です。" },
    { id: "listen:026", type: "resp", lv: 1,
      q: "What time is the meeting?", ans: "It starts at ten.",
      wrong: [
        ["In the conference room.", "場所を答えています。What time には時刻で答えます。"],
        ["Yes, it is.", "What time は時刻を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「何時」と聞かれたので、時刻を答える「10時に始まります」が合います。", ja: "質問：会議は何時ですか。／答え：10時に始まります。" },
    { id: "listen:027", type: "resp", lv: 2,
      q: "Could you send me the schedule?", ans: "Sure, I'll e-mail it now.",
      wrong: [
        ["It was a long trip.", "依頼への返事になっていません。「いいですよ」などで答えます。"],
        ["Yes, he could.", "Could you は相手に頼む言い方です。「he」を使った答えは合いません。"]
      ],
      why: "頼まれたので、引き受ける「いいですよ、今メールします」が合います。", ja: "質問：予定表を送っていただけますか。／答え：いいですよ、今メールします。" },
    { id: "listen:028", type: "resp", lv: 2,
      q: "Why was the flight canceled?", ans: "Because of the bad weather.",
      wrong: [
        ["At gate twelve.", "場所を答えています。Why には理由で答えます。"],
        ["Yes, it was.", "Why は理由を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「なぜ」と聞かれたので、理由を答える「悪天候のためです」が合います。", ja: "質問：なぜその便は欠航になったのですか。／答え：悪天候のためです。" },
    { id: "listen:029", type: "resp", lv: 2,
      q: "Do you know where the printer paper is?", ans: "It's in the supply cabinet.",
      wrong: [
        ["I'll print it tomorrow.", "where(どこ)に答えていません。場所を答える必要があります。"],
        ["No, it's very cheap.", "値段の話で、場所を聞かれたことへの答えになっていません。"]
      ],
      why: "「どこにあるか知っていますか」には、場所を答える「備品の棚の中です」が合います。", ja: "質問：コピー用紙がどこにあるか知っていますか。／答え：備品の棚の中です。" },
    { id: "listen:030", type: "resp", lv: 2,
      q: "How would you like to pay?", ans: "By credit card, please.",
      wrong: [
        ["About ten dollars.", "値段の答えです。How would you like to pay は支払い方法を聞きます。"],
        ["Yes, I would.", "How で始まる質問なので、Yes / No では答えられません。"]
      ],
      why: "支払い方法を聞かれたので、方法を答える「クレジットカードでお願いします」が合います。", ja: "質問：お支払いはどのようになさいますか。／答え：クレジットカードでお願いします。" },
    { id: "listen:031", type: "resp", lv: 2,
      q: "Isn't the report due on Friday?", ans: "No, it's been moved to Monday.",
      wrong: [
        ["Next to the window.", "場所を答えています。期限の確認に答えていません。"],
        ["I took the train.", "手段の答えです。期限の確認になっていません。"]
      ],
      why: "「金曜日が期限では?」と確認されたので、「いいえ、月曜日に変わりました」と答えるのが合います。", ja: "質問：報告書の期限は金曜日ではありませんか。／答え：いいえ、月曜日に変わりました。" },
    { id: "listen:032", type: "resp", lv: 2,
      q: "Which seat is yours?", ans: "The one by the window.",
      wrong: [
        ["It was last Friday.", "時を答えています。Which は選ぶものを聞きます。"],
        ["Yes, I do.", "Which で始まる質問なので、Yes / No では答えられません。"]
      ],
      why: "「どの席」と聞かれたので、「窓のそばの席です」と指し示す答えが合います。", ja: "質問：あなたの席はどれですか。／答え：窓のそばの席です。" },
    { id: "listen:033", type: "resp", lv: 3,
      q: "Would you mind if I opened the window?", ans: "Not at all.",
      wrong: [
        ["It opens at nine.", "営業開始の話で、窓を開けてよいかへの返事になっていません。"],
        ["By the end of the month.", "期限の答えです。許可を求める質問の答えになりません。"]
      ],
      why: "mind は「いやがる」という意味です。Not at all(まったくいやではない)で、「どうぞ」の意味になります。", ja: "質問：窓を開けてもかまいませんか。／答え：かまいませんよ。" },
    { id: "listen:034", type: "resp", lv: 3,
      q: "Why don't we move the meeting to Thursday?", ans: "That works for me.",
      wrong: [
        ["Because it was very long.", "Why don't we は誘い・提案で、理由を聞く質問ではありません。理由を答えても返事になりません。"],
        ["At the front desk.", "場所の答えです。提案への返事になりません。"]
      ],
      why: "Why don't we 〜 は「〜しませんか」という提案です。「私は大丈夫です」と答える That works for me. が合います。", ja: "質問：会議を木曜日に移しませんか。／答え：私は大丈夫です。" },
    { id: "listen:035", type: "resp", lv: 3,
      q: "Who's in charge of the budget report?", ans: "I think it's Mr. Okada.",
      wrong: [
        ["It's over budget by ten percent.", "budget という言葉につられやすい答えですが、Who(だれ)に答えていません。"],
        ["Yes, it's in the folder.", "Who は人を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「だれが担当か」と聞かれたので、人を答える「Okada さんだと思います」が合います。", ja: "質問：予算報告書はだれの担当ですか。／答え：Okada さんだと思います。" },
    { id: "listen:036", type: "resp", lv: 3,
      q: "Haven't you received the invoice yet?", ans: "No, it hasn't arrived.",
      wrong: [
        ["I'll pay in cash.", "支払い方法の話で、「請求書を受け取ったか」への答えになりません。"],
        ["It was a great trip.", "旅行の話で、質問と関係がありません。"]
      ],
      why: "「まだ受け取っていませんか」と聞かれたので、「はい、まだ届いていません」の意味で No, it hasn't arrived. が合います。", ja: "質問：まだ請求書を受け取っていないのですか。／答え：ええ、まだ届いていません。" },
    { id: "listen:037", type: "resp", lv: 3,
      q: "How long will the renovation take?", ans: "About three weeks.",
      wrong: [
        ["It's very expensive.", "値段の話です。How long は期間を聞きます。"],
        ["Yes, the new building.", "How long は期間を聞く質問で、Yes では答えられません。"]
      ],
      why: "期間を聞かれたので、期間を答える「約3週間です」が合います。", ja: "質問：改装にはどれくらいかかりますか。／答え：約3週間です。" },
    { id: "listen:038", type: "resp", lv: 4,
      q: "I thought the client was coming at noon.", ans: "No, the meeting was pushed back to two.",
      wrong: [
        ["She is from Seoul.", "客の出身地の話で、来る時間についての話になっていません。"],
        ["Yes, I had lunch at noon.", "noon という言葉につられやすい答えですが、客の来る時間への返事になっていません。"]
      ],
      why: "「正午だと思っていた」に、時間が変わったと伝える返事が合います。", ja: "質問：お客様は正午に来ると思っていました。／答え：いいえ、会議は2時に延びました。" },
    { id: "listen:039", type: "resp", lv: 4,
      q: "Would you rather take the train or drive?", ans: "Driving is faster.",
      wrong: [
        ["Yes, I'd love to.", "A or B を選ぶ質問で、Yes / No では答えられません。"],
        ["She drove yesterday.", "過去の別の人の話で、自分がどちらを選ぶかを答えていません。"]
      ],
      why: "「電車と車のどちらがよいか」を聞かれたので、片方を選ぶ「運転のほうが速いです」が合います。", ja: "質問：電車で行きますか、運転しますか。／答え：運転のほうが速いです。" },
    { id: "listen:040", type: "resp", lv: 4,
      q: "Shouldn't we have hired more staff before the busy season?", ans: "We would have, but the budget was cut.",
      wrong: [
        ["No, the season is in summer.", "季節の話で、人を増やすべきだったかへの返事になっていません。"],
        ["Yes, she was hired last year.", "話題の人が違い、質問の内容(スタッフ増員)への返事になっていません。"]
      ],
      why: "「増員すべきだったのでは」に、事情を答える返事が合います。", ja: "質問：繁忙期の前に増員すべきでは?／答え：そうしたかったが、予算が削られました。" }
  ]
};
