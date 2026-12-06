// TOEICリスニングデータ（v1.9）。オリジナル問題で、TOEIC公式の問題ではありません。レベルは目安です。
// 音声は端末の「読み上げ機能」を使います。本物のTOEICの音声(ナレーター)とは、聞こえ方がちがいます。
// 【問題の書き方】1問ごとに固有のidを付けます。並び順は関係ありません。idは一度使ったら、ほかの問題に使い回しません。
//   id   : 固有の番号(学習の記録はこの番号で保存されます)   type : dict(ディクテーション) / resp(応答選び)   lv : レベル(1〜4)
//   dict : s = 英文(空欄は ____) / ans = 空欄に入る語 / wrong = 不正解3つ [選択肢, 理由]。音声は、空欄に ans を入れた英文を読み上げます
//   resp : q = 読み上げる質問 / ans = 正しい返事 / wrong = 不正解2つ [返事, 理由]
//   conv : turns = 会話 [[話者 M(男性) か F(女性), 英文], ...] / q = 会話についての質問(画面に文字で表示) / ans = 正解 / wrong = 不正解2つ [選択肢, 理由]
//   why : 正解の理由   ja : 日本語訳
window.LISTENING = {
  id: "listening",
  name: "リスニング",
  types: [
    { id: "dict", name: "ディクテーション", guide: "音声を聞いて、空欄に入る語を選ぼう" },
    { id: "resp", name: "応答選び", guide: "質問を聞いて、合う返事を選ぼう" },
    { id: "conv", name: "会話問題", guide: "短い会話を聞いて、質問に答えよう" }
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
      why: "third は語頭の /θ/ と母音の /ɜːr/ に注目しましょう。fifth や sixth とは語頭や母音の音が異なります。", ja: "会議室は3階です。" },
    { id: "listen:004", type: "dict", lv: 1,
      s: "She ____ the report yesterday.", ans: "finished",
      wrong: [
        ["started", "started は「始めた」です。音声は finished(終えた) です。"],
        ["checked", "checked は「確認した」です。音声は finished(終えた) です。"],
        ["printed", "printed は「印刷した」です。音声は finished(終えた) です。"]
      ],
      why: "音声は「finished」です。-ed は /t/ /d/ /ɪd/ の3種類。finished と checked は /t/、started と printed は /ɪd/ です。", ja: "彼女は昨日、報告書を仕上げました。" },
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
      why: "音声は「six thirty」です。thirty は最初の音節、thirteen は後ろの teen を強く発音します。強く聞こえる位置に注目しましょう。", ja: "電車は6時30分に出ます。" },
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
      why: "review は /rɪˈvjuː/ と発音します。revise は後半が /vaɪz/、reveal は /viːl/ となるため、後半の母音や語尾まで聞き分けましょう。", ja: "彼女は私に、契約書を見直すよう頼みました。" },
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
      why: "delayed は後半が /leɪd/、denied は /naɪd/ です。語の中央の母音と子音の違いに注意しましょう。", ja: "通関の問題で、積み荷は遅れました。" },
    { id: "listen:016", type: "dict", lv: 3,
      s: "We will ____ the results next week.", ans: "release",
      wrong: [
        ["receive", "receive は「受け取る」です。音声は release(公表する) です。"],
        ["relieve", "relieve は「和らげる」です。音声は release(公表する) です。"],
        ["reveal", "reveal は「明かす」です。音声は release(公表する) です。"]
      ],
      why: "release は /rɪˈliːs/、receive は /rɪˈsiːv/ と発音します。後半の子音や語尾の音まで聞き分けましょう。", ja: "私たちは来週、結果を公表します。" },
    { id: "listen:017", type: "dict", lv: 3,
      s: "The company ____ its profits last year.", ans: "doubled",
      wrong: [
        ["doubted", "doubted は「疑った」です。音声は doubled です。"],
        ["troubled", "troubled は「悩ませた」です。音声は doubled です。"],
        ["double", "double は「2倍の」で、現在の形です。音声は doubled です。"]
      ],
      why: "音声は「doubled(2倍にした)」です。最後の音まで聞きましょう。", ja: "その会社は昨年、利益を2倍にしました。" },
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
        ["population", "population は「人口」です。音声は proposal(提案) です。"],
        ["position", "position は「地位・立場」です。音声は proposal(提案) です。"],
        ["promotion", "promotion は「昇進・販売促進」です。音声は proposal(提案) です。"]
      ],
      why: "音声は「proposal(提案)」です。population(人口)とは、後ろの音がちがいます。", ja: "その提案は、会議で全員一致で承認されました。" },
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
      why: "英語では、まだ受け取っていないことを No, it hasn't arrived. のように否定文で答えます。日本語では「はい、まだです」と答える場合もあるため、Yes / No だけでなく、後ろの文の意味を確認しましょう。", ja: "質問：まだ請求書を受け取っていないのですか。／答え：いいえ、まだ届いていません。" },
    { id: "listen:037", type: "resp", lv: 3,
      q: "How long will the renovation take?", ans: "About three weeks.",
      wrong: [
        ["It's very expensive.", "値段の話です。How long は期間を聞きます。"],
        ["Yes, the new building.", "How long は期間を聞く質問で、Yes では答えられません。"]
      ],
      why: "期間を聞かれたので、期間を答える「約3週間です」が合います。", ja: "質問：改装にはどれくらいかかりますか。／答え：約3週間です。" },
    { id: "listen:038", type: "resp", lv: 4,
      q: "I thought the client was coming at noon.", ans: "Actually, the client isn't expected until two.",
      wrong: [
        ["She is from Seoul.", "客の出身地の話で、来る時間についての話になっていません。"],
        ["Yes, I had lunch at noon.", "noon につられやすい答えですが、来る時間への返事ではありません。"]
      ],
      why: "「正午」に対し、実際の時間を伝える返事が合います。", ja: "発言：お客様は正午に来ると思っていました。／答え：実際は2時までは来ません。" },
    { id: "listen:039", type: "resp", lv: 4,
      q: "Would you rather take the train or drive?", ans: "I'd rather drive. It's faster.",
      wrong: [
        ["Yes, I'd love to.", "A or B を選ぶ質問で、Yes / No では答えられません。"],
        ["She drove yesterday.", "過去の別の人の話で、自分がどちらを選ぶかを答えていません。"]
      ],
      why: "「どちらか」を聞かれたので、選んだ方を直接答える返事が合います。", ja: "質問：電車で行くのと、車を運転して行くのと、どちらがよいですか。／答え：車で行きたいです。その方が速いので。" },
    { id: "listen:040", type: "resp", lv: 4,
      q: "Shouldn't we have hired more staff before the busy season?", ans: "We would have, but the budget was cut.",
      wrong: [
        ["No, the season is in summer.", "季節の話で、人を増やすべきだったかへの返事になっていません。"],
        ["Yes, she was hired last year.", "話題の人が違い、増員の話への返事になっていません。"]
      ],
      why: "would have の後ろには hired more staff が省略されています。", ja: "質問：繁忙期の前に増員すべきでは?／答え：増員したかったのですが、予算が削減されてしまいました。" },
    { id: "listen:041", type: "dict", lv: 1,
      s: "The office opens at ____ in the morning.", ans: "eight",
      wrong: [
        ["seven", "seven は「7」です。音声は eight(8) です。"],
        ["eleven", "eleven は「11」です。音声は eight(8) です。"],
        ["six", "six は「6」です。音声は eight(8) です。"]
      ],
      why: "音声は「eight(8)」です。数字は、音のちがいをつかみましょう。", ja: "事務所は朝8時に開きます。" },
    { id: "listen:042", type: "dict", lv: 1,
      s: "The bank is next to the ____.", ans: "station",
      wrong: [
        ["stadium", "stadium は「競技場」です。音声は station(駅) です。"],
        ["statue", "statue は「像」です。音声は station(駅) です。"],
        ["store", "store は「店」です。音声は station(駅) です。"]
      ],
      why: "音声は「station(駅)」です。st で始まる語が並ぶので、後ろの音まで聞きます。", ja: "銀行は駅のとなりです。" },
    { id: "listen:043", type: "dict", lv: 2,
      s: "The ____ costs twelve dollars.", ans: "ticket",
      wrong: [
        ["jacket", "jacket は「上着」です。音声は ticket(チケット) です。"],
        ["packet", "packet は「小包」です。音声は ticket(チケット) です。"],
        ["pocket", "pocket は「ポケット」です。音声は ticket(チケット) です。"]
      ],
      why: "音声は「ticket(チケット)」です。語の最初の音に注意します。", ja: "そのチケットは12ドルです。" },
    { id: "listen:044", type: "dict", lv: 2,
      s: "The price rose from twelve to ____ dollars.", ans: "twenty",
      wrong: [
        ["fifteen", "fifteen は別の数字です。音声は twenty です。"],
        ["thirty", "thirty は別の数字です。音声は twenty です。"],
        ["sixty", "sixty は別の数字です。音声は twenty です。"]
      ],
      why: "音声は「twenty(20)」です。最初の /tw/ の音に注目しましょう。fifteen は /f/、thirty は /th/、sixty は /s/ から始まります。", ja: "価格は12ドルから20ドルに上がりました。" },
    { id: "listen:045", type: "dict", lv: 3,
      s: "The manager will ____ the new policy tomorrow.", ans: "announce",
      wrong: [
        ["pronounce", "pronounce は「発音する」です。音声は announce(発表する) です。"],
        ["renounce", "renounce は「放棄する」です。音声は announce(発表する) です。"],
        ["denounce", "denounce は「非難する」です。音声は announce(発表する) です。"]
      ],
      why: "音声は「announce(発表する)」です。最初の音が決め手です。", ja: "マネージャーは明日、新しい方針を発表します。" },
    { id: "listen:046", type: "dict", lv: 3,
      s: "We need to ____ the budget before the meeting.", ans: "approve",
      wrong: [
        ["improve", "improve は「改善する」です。音声は approve(承認する) です。"],
        ["remove", "remove は「取り除く」です。音声は approve(承認する) です。"],
        ["prove", "prove は「証明する」です。音声は approve(承認する) です。"]
      ],
      why: "音声は「approve(承認する)」です。語の最初の音に注意します。", ja: "会議の前に、予算を承認する必要があります。" },
    { id: "listen:047", type: "dict", lv: 3,
      s: "The ____ was held in the main hall last week.", ans: "ceremony",
      wrong: [
        ["seminar", "seminar は「セミナー」です。音声は ceremony(式典) です。"],
        ["symphony", "symphony は「交響曲」です。音声は ceremony(式典) です。"],
        ["celebration", "celebration は「お祝い」です。音声は ceremony(式典) です。"]
      ],
      why: "音声は「ceremony(式典)」です。語の最初の音が決め手です。", ja: "式典は先週、大ホールで行われました。" },
    { id: "listen:048", type: "dict", lv: 4,
      s: "The supplier failed to ____ the order on time.", ans: "fulfill",
      wrong: [
        ["fill", "fill は「満たす・記入する」です。音声は fulfill(果たす) です。"],
        ["refund", "refund は「返金する」です。音声は fulfill(果たす) です。"],
        ["forfeit", "forfeit は「失う」です。音声は fulfill(果たす) です。"]
      ],
      why: "音声は「fulfill(果たす)」です。fill とは最初の音がちがいます。", ja: "仕入先は、注文品を期日どおりに納入できませんでした。" },
    { id: "listen:049", type: "dict", lv: 4,
      s: "The board will ____ the merger next month.", ans: "finalize",
      wrong: [
        ["finance", "finance は「資金を出す」です。音声は finalize(最終決定する) です。"],
        ["finish", "finish は「終える」です。音声は finalize(最終決定する) です。"],
        ["refine", "refine は「磨き上げる」です。音声は finalize(最終決定する) です。"]
      ],
      why: "音声は「finalize(最終決定する)」です。語の中ほどの音まで聞きます。", ja: "取締役会は来月、合併を最終決定します。" },
    { id: "listen:050", type: "dict", lv: 4,
      s: "Mr. Lee was ____ to the regional office last month.", ans: "transferred",
      wrong: [
        ["transmitted", "transmitted は「送信された」です。音声と別の語です。"],
        ["transformed", "transformed は「変えられた」です。音声と別の語です。"],
        ["translated", "translated は「翻訳された」です。音声と別の語です。"]
      ],
      why: "音声は「transferred(異動した)」です。後ろの音まで聞きましょう。", ja: "Lee さんは先月、地方事務所へ異動しました。" },
    { id: "listen:051", type: "resp", lv: 1,
      q: "Where did you put the report?", ans: "It's on your desk.",
      wrong: [
        ["Yes, I read the report.", "Where は場所を聞く質問です。Yes / No では答えられません。"],
        ["By the end of the week.", "期限を答えています。Where には場所で答えます。"]
      ],
      why: "「どこ」と聞かれたので、場所を答える「あなたの机の上です」が合います。", ja: "質問：報告書をどこに置きましたか。／答え：あなたの机の上です。" },
    { id: "listen:052", type: "resp", lv: 1,
      q: "How much is this jacket?", ans: "It's forty dollars.",
      wrong: [
        ["Yes, it's very warm.", "値段を聞かれているので、Yes / No では答えられません。"],
        ["On the second floor.", "場所を答えています。How much には値段で答えます。"]
      ],
      why: "「いくら」と聞かれたので、値段を答える「40ドルです」が合います。", ja: "質問：この上着はいくらですか。／答え：40ドルです。" },
    { id: "listen:053", type: "resp", lv: 1,
      q: "Does this bus go to the airport?", ans: "Yes, it does. It runs every thirty minutes.",
      wrong: [
        ["Yes, she is a pilot.", "人の話で、バスが空港に行くかへの答えになっていません。"],
        ["It was very expensive.", "値段の話で、バスが空港に行くかへの答えになっていません。"]
      ],
      why: "「空港に行きますか」に Yes と答え、30分ごとに出ると付け足す返事が合います。", ja: "質問：このバスは空港に行きますか。／答え：はい、行きます。30分ごとに運行しています。" },
    { id: "listen:054", type: "resp", lv: 2,
      q: "Who will lead the training session?", ans: "Ms. Brown, I believe.",
      wrong: [
        ["It will be in Room 5.", "場所を答えています。Who には人で答えます。"],
        ["Yes, it was very long.", "Who は人を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「だれが」と聞かれたので、人を答える「Brown さんだと思います」が合います。", ja: "質問：研修はだれが進行しますか。／答え：Brown さんだと思います。" },
    { id: "listen:055", type: "resp", lv: 2,
      q: "Would you like to join us for lunch?", ans: "Thanks, I'd love to.",
      wrong: [
        ["It was a long lunch.", "誘いへの返事になっていません。「ぜひ」「すみません」などで答えます。"],
        ["At noon yesterday.", "時を答えています。誘いに答えていません。"]
      ],
      why: "昼食に誘われたので、「ありがとう、ぜひ」と答える返事が合います。", ja: "質問：私たちと昼食をごいっしょしませんか。／答え：ありがとう、ぜひ。" },
    { id: "listen:056", type: "resp", lv: 2,
      q: "What's the best way to get to the museum?", ans: "You can take the subway.",
      wrong: [
        ["It closes at five.", "閉館時間の話で、行き方を聞かれたことへの答えになっていません。"],
        ["Yes, it's a good museum.", "What で始まる質問なので、Yes / No では答えられません。"]
      ],
      why: "行き方を聞かれたので、方法を答える「地下鉄に乗れます」が合います。", ja: "質問：美術館への行き方で、いちばんよいのは何ですか。／答え：地下鉄に乗れます。" },
    { id: "listen:057", type: "resp", lv: 2,
      q: "Why is the printer not working?", ans: "It's out of paper.",
      wrong: [
        ["Next to the copy machine.", "場所を答えています。Why には理由で答えます。"],
        ["Yes, I printed it.", "Why は理由を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「なぜ動かないのか」と聞かれたので、理由を答える「紙切れです」が合います。", ja: "質問：なぜプリンターが動かないのですか。／答え：紙切れです。" },
    { id: "listen:058", type: "resp", lv: 2,
      q: "Could I speak to the manager?", ans: "The manager is in a meeting right now.",
      wrong: [
        ["Yes, I could speak French.", "Could I は取り次ぎを頼む言い方です。言語の話になっていません。"],
        ["The meeting was great.", "meeting という言葉につられやすい答えですが、取り次ぎへの返事になっていません。"]
      ],
      why: "取り次ぎを頼まれたので、「いまは会議中です」と、今すぐは無理な事情を答える返事が合います。", ja: "質問：マネージャーとお話しできますか。／答え：マネージャーはいま会議中です。" },
    { id: "listen:059", type: "resp", lv: 3,
      q: "When is the project deadline?", ans: "It was extended until next Friday.",
      wrong: [
        ["The project manager is Mr. Lee.", "project という言葉につられやすい答えですが、When(いつ)に答えていません。"],
        ["In the main conference room.", "場所を答えています。When には時で答えます。"]
      ],
      why: "「いつ」と聞かれたので、時を答える「来週の金曜日まで延びました」が合います。", ja: "質問：プロジェクトの締め切りはいつですか。／答え：来週の金曜日まで延びました。" },
    { id: "listen:060", type: "resp", lv: 3,
      q: "Do you have a copy of the schedule?", ans: "I think Sam has one.",
      wrong: [
        ["Yes, it's scheduled for ten o'clock.", "schedule という言葉につられやすい答えですが、コピーを持っているかへの返事になっていません。"],
        ["The copy machine is on the third floor.", "copy という言葉につられやすい答えですが、持っているかへの返事になっていません。"]
      ],
      why: "「持っていますか」に、「Sam が持っていると思います」と、持っている人を教える返事が合います。", ja: "質問：予定表のコピーを持っていますか。／答え：Sam が持っていると思います。" },
    { id: "listen:061", type: "resp", lv: 3,
      q: "How was the sales presentation?", ans: "It went better than expected.",
      wrong: [
        ["Yes, I presented it.", "How was 〜 は感想を聞く質問で、Yes / No では答えられません。"],
        ["The sales office is closed.", "sales という言葉につられやすい答えですが、発表の感想になっていません。"]
      ],
      why: "「どうでしたか」と感想を聞かれたので、「思ったよりうまくいきました」が合います。", ja: "質問：販売の発表はどうでしたか。／答え：思ったよりうまくいきました。" },
    { id: "listen:062", type: "resp", lv: 3,
      q: "Would you mind sending the file again?", ans: "No problem, I'll do it now.",
      wrong: [
        ["Yes, the file is large.", "Would you mind 〜? に Yes と答えると、「いやです」の意味になり、この返事では意味も合いません。"],
        ["It's in the red folder.", "場所を答えています。再送の依頼への返事になっていません。"]
      ],
      why: "再送を頼まれたので、「かまいません、すぐにやります」と引き受ける返事が合います。", ja: "質問：ファイルをもう一度送っていただけますか。／答え：いいですよ、すぐにやります。" },
    { id: "listen:063", type: "resp", lv: 3,
      q: "Who should I contact about the invoice?", ans: "Try the accounting department.",
      wrong: [
        ["It's due on the fifth.", "invoice の期限の話で、Who(だれ)に答えていません。"],
        ["Yes, I contacted them.", "Who は人や部署を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「だれに連絡すべきか」と聞かれたので、部署を答える「経理部に聞いてみて」が合います。", ja: "質問：請求書については、だれに連絡すればよいですか。／答え：経理部に聞いてみてください。" },
    { id: "listen:064", type: "resp", lv: 3,
      q: "Is the conference room available this afternoon?", ans: "It's booked until three.",
      wrong: [
        ["Yes, the conference was great.", "conference という言葉につられやすい答えですが、部屋が空いているかへの返事になっていません。"],
        ["Her afternoon flight was late.", "afternoon という言葉につられやすい答えですが、部屋の空き状況への返事になっていません。"]
      ],
      why: "「空いていますか」に、「3時まで予約が入っています」と、空き状況を答える返事が合います。", ja: "質問：会議室は今日の午後、空いていますか。／答え：3時まで予約が入っています。" },
    { id: "listen:065", type: "resp", lv: 4,
      q: "Haven't the new employees received their badges?", ans: "They're being printed today.",
      wrong: [
        ["Yes, they received a warm welcome.", "received につられやすい答えですが、バッジの話ではありません。"],
        ["The employees' lounge is closed.", "employees につられやすい答えですが、バッジの状況ではありません。"]
      ],
      why: "「まだ?」に、「今日印刷中です」と状況を答える返事が合います。", ja: "質問：新入社員は、まだバッジを受け取っていないのですか。／答え：今日印刷中です。" },
    { id: "listen:066", type: "resp", lv: 4,
      q: "I'd like to reschedule my appointment.", ans: "Certainly. When would be convenient?",
      wrong: [
        ["Yes, I like the schedule.", "like や schedule につられやすい答えですが、日程変更の申し出への返事になっていません。"],
        ["My appointment is at the dentist.", "appointment という言葉につられやすい答えですが、変更の申し出への対応になっていません。"]
      ],
      why: "日程の変更を申し出られたので、「承知しました。いつがよろしいですか」と次を聞く返事が合います。", ja: "発言：予約の日時を変更したいのですが。／答え：承知しました。いつがよろしいですか。" },
    { id: "listen:067", type: "resp", lv: 4,
      q: "Why don't you take tomorrow off?", ans: "That's a good idea. I need a break.",
      wrong: [
        ["Because tomorrow is a holiday.", "Why don't you 〜 は提案です。理由を答える形では、返事になりません。"],
        ["Yes, I took the day off yesterday.", "提案への返事のようですが、過去の話で「明日休むか」への答えになっていません。"]
      ],
      why: "Why don't you 〜 は「〜してはどうですか」という提案です。「いい考えですね」と受け入れる返事が合います。", ja: "質問：明日、休みをとってはどうですか。／答え：いい考えですね。休憩が必要です。" },
    { id: "listen:068", type: "resp", lv: 4,
      q: "Do you know if the vendor has confirmed the order?", ans: "I haven't heard back yet.",
      wrong: [
        ["Yes, the order form is online.", "order という言葉につられやすい答えですが、確認されたかへの返事になっていません。"],
        ["The vendor is from Spain.", "vendor の話ですが、注文が確認されたかに答えていません。"]
      ],
      why: "「確認されたか知っていますか」に、「まだ返事が来ていません」と、分からない事情を答える返事が合います。", ja: "質問：業者が注文を確認したか、ご存じですか。／答え：まだ返事が来ていません。" },
    { id: "listen:069", type: "resp", lv: 4,
      q: "The quarterly report isn't finished, is it?", ans: "It will be ready by noon.",
      wrong: [
        ["Yes, I read the quarterly newsletter.", "quarterly という言葉につられやすい答えですが、報告書が終わったかへの返事になっていません。"],
        ["No, the finish line is over there.", "finished と似た finish につられやすい答えですが、意味が合いません。"]
      ],
      why: "「終わっていないですよね」に、「正午までには用意できます」と、仕上がる時期を答える返事が合います。", ja: "質問：四半期報告書は、まだ終わっていないのですよね。／答え：正午までには用意できます。" },
    { id: "listen:070", type: "resp", lv: 4,
      q: "How soon can you deliver the replacement parts?", ans: "Within two business days.",
      wrong: [
        ["They are replacements for the old model.", "parts につられやすい答えですが、期間を答えていません。"],
        ["Yes, we deliver on weekends.", "How soon は時間を聞くので、Yes / No では答えられません。"]
      ],
      why: "「どれくらい早く」には、期間で答えます。", ja: "質問：交換部品は、どれくらい早く届きますか。／答え：営業日で2日以内です。" },
    { id: "listen:071", type: "conv", lv: 1,
      turns: [
        ["F", "Excuse me, where is the copy room?"],
        ["M", "It's on the second floor, next to the elevator."],
        ["F", "Thank you."]
      ],
      q: "Where is the copy room?", ans: "On the second floor",
      wrong: [
        ["Next to the entrance", "入口ではなく、エレベーターのとなりと言っています。"],
        ["On the first floor", "1階ではなく、2階と言っています。"]
      ],
      why: "男性は「2階の、エレベーターのとなり」と答えています。", ja: "女性：すみません、コピー室はどこですか。／男性：2階の、エレベーターのとなりです。／女性：ありがとうございます。" },
    { id: "listen:072", type: "conv", lv: 1,
      turns: [
        ["M", "Hi, I'd like to book a table for two at seven."],
        ["F", "Sure. What name, please?"],
        ["M", "Kato."]
      ],
      q: "What does the man want to do?", ans: "Reserve a table",
      wrong: [
        ["Order food to go", "持ち帰りの注文ではなく、席の予約です。"],
        ["Cancel a booking", "予約を取り消すのではなく、新しく予約しています。"]
      ],
      why: "book a table は「席を予約する」という意味です。", ja: "男性：こんにちは、7時に2名で席を予約したいのですが。／女性：はい。お名前をお願いします。／男性：Katoです。" },
    { id: "listen:073", type: "conv", lv: 1,
      turns: [
        ["F", "Is this seat taken?"],
        ["M", "No, please sit down."],
        ["F", "Thanks. The train is really crowded today."]
      ],
      q: "Where are the speakers?", ans: "On a train",
      wrong: [
        ["In a restaurant", "席の話はありますが、場所は電車の中です。"],
        ["In a library", "図書館の話は出てきません。電車と言っています。"]
      ],
      why: "女性が「電車が混んでいる」と言っています。", ja: "女性：この席は空いていますか。／男性：いいえ、どうぞ座ってください。／女性：ありがとう。今日は電車がとても混んでいますね。" },
    { id: "listen:074", type: "conv", lv: 1,
      turns: [
        ["M", "What time does the store open?"],
        ["F", "At nine on weekdays, and ten on weekends."],
        ["M", "Great, I'll come on Saturday."]
      ],
      q: "When will the man go to the store?", ans: "On Saturday",
      wrong: [
        ["At nine on a weekday", "平日ではなく、土曜日に行くと言っています。"],
        ["On Sunday", "日曜日とは言っていません。土曜日です。"]
      ],
      why: "男性は「土曜日に行く」と言っています。", ja: "男性：お店は何時に開きますか。／女性：平日は9時、週末は10時です。／男性：いいですね、土曜日に行きます。" },
    { id: "listen:075", type: "conv", lv: 1,
      turns: [
        ["F", "I'm going to the post office. Do you need anything?"],
        ["M", "Yes, please send this package to Osaka."],
        ["F", "No problem."]
      ],
      q: "What will the woman do?", ans: "Send a package",
      wrong: [
        ["Pick up a package", "荷物を受け取るのではなく、送ります。"],
        ["Travel to Osaka", "女性が行くのは郵便局で、大阪ではありません。"]
      ],
      why: "女性は荷物を送ってあげることになります。", ja: "女性：郵便局に行きます。何か必要ですか。／男性：はい、この荷物を大阪へ送ってください。／女性：いいですよ。" },
    { id: "listen:076", type: "conv", lv: 1,
      turns: [
        ["M", "How was your weekend?"],
        ["F", "It was great. I went hiking with my family."],
        ["M", "That sounds fun."]
      ],
      q: "What did the woman do on the weekend?", ans: "She went hiking",
      wrong: [
        ["She worked at home", "自宅で働いたとは言っていません。ハイキングです。"],
        ["She visited Osaka", "大阪の話は出てきません。ハイキングです。"]
      ],
      why: "女性は「ハイキングに行った」と言っています。", ja: "男性：週末はどうでしたか。／女性：最高でした。家族とハイキングに行きました。／男性：楽しそうですね。" },
    { id: "listen:077", type: "conv", lv: 2,
      turns: [
        ["F", "The printer on this floor isn't working."],
        ["M", "Did you check the paper?"],
        ["F", "Yes, there's plenty of paper. I think it's broken."],
        ["M", "I'll call the repair service."]
      ],
      q: "What will the man do?", ans: "Call the repair service",
      wrong: [
        ["Buy more paper", "紙は十分に入っていると女性が言っています。"],
        ["Fix the printer himself", "自分で直すとは言わず、業者に電話します。"]
      ],
      why: "最後に男性が「修理業者に電話する」と言っています。", ja: "女性：このフロアのプリンターが動きません。／男性：紙は確認しましたか。／女性：はい、紙は十分に入っています。壊れていると思います。／男性：修理業者に電話します。" },
    { id: "listen:078", type: "conv", lv: 2,
      turns: [
        ["M", "Are you coming to the staff lunch on Friday?"],
        ["F", "I'd like to, but I have a client meeting at noon."],
        ["M", "That's too bad. We'll have another one next month."]
      ],
      q: "Why can't the woman come?", ans: "She has a client meeting",
      wrong: [
        ["She is on vacation", "休暇とは言っていません。打ち合わせです。"],
        ["She does not like lunch", "昼食が嫌いとは言っていません。予定があるためです。"]
      ],
      why: "理由は「正午に顧客との打ち合わせがある」ことです。", ja: "男性：金曜日のスタッフの昼食会に来ますか。／女性：行きたいのですが、正午に顧客との打ち合わせがあります。／男性：残念です。来月また開きます。" },
    { id: "listen:079", type: "conv", lv: 2,
      turns: [
        ["F", "Hi, I'm calling about my order. It hasn't arrived yet."],
        ["M", "Let me check. Could you give me the order number?"],
        ["F", "It's 4-5-2-9."],
        ["M", "Thank you. It will arrive tomorrow morning."]
      ],
      q: "Why is the woman calling?", ans: "To ask about a delayed order.",
      wrong: [
        ["She wants to cancel an order", "取り消したいとは言っていません。届かない件です。"],
        ["She wants a refund", "返金の話は出てきません。届いていない注文の確認です。"]
      ],
      why: "女性は、注文品が届いていないことを確認するために電話しています。", ja: "女性：こんにちは、注文の件でお電話しました。まだ届いていません。／男性：確認します。注文番号を教えていただけますか。／女性：4529です。／男性：ありがとうございます。明日の朝に届きます。" },
    { id: "listen:080", type: "conv", lv: 2,
      turns: [
        ["M", "Do you want to share a taxi to the airport?"],
        ["F", "Good idea. When does your flight leave?"],
        ["M", "At six. So let's leave at three."],
        ["F", "OK. I'll meet you in the lobby."]
      ],
      q: "Where will they meet?", ans: "In the lobby",
      wrong: [
        ["At the airport", "空港ではなく、ロビーで会います。"],
        ["At the taxi stand", "タクシー乗り場とは言っていません。ロビーです。"]
      ],
      why: "女性が「ロビーで会う」と言っています。", ja: "男性：空港までタクシーを相乗りしませんか。／女性：いい考えですね。便は何時に出ますか。／男性：6時です。なので3時に出ましょう。／女性：わかりました。ロビーで会いましょう。" },
    { id: "listen:081", type: "conv", lv: 2,
      turns: [
        ["F", "I heard you're moving to the Tokyo office."],
        ["M", "Yes, starting next month."],
        ["F", "Congratulations! Will you miss this office?"],
        ["M", "Yes, especially the team."]
      ],
      q: "What is the woman doing?", ans: "Congratulating the man",
      wrong: [
        ["Asking for directions", "道をたずねてはいません。お祝いしています。"],
        ["Offering him a job", "仕事の申し出ではなく、異動へのお祝いです。"]
      ],
      why: "Congratulations! は「おめでとう」というお祝いの言葉です。", ja: "女性：東京の事務所に異動すると聞きました。／男性：はい、来月からです。／女性：おめでとう！ この事務所がなつかしくなりますか。／男性：はい、特にチームが。" },
    { id: "listen:082", type: "conv", lv: 2,
      turns: [
        ["M", "The meeting room is booked until noon."],
        ["F", "Then let's use the cafeteria."],
        ["M", "It will be noisy at lunchtime."],
        ["F", "True. Let's start at one o'clock instead."]
      ],
      q: "What do they decide to do?", ans: "Start the meeting at one",
      wrong: [
        ["Use the cafeteria", "食堂は、うるさいという理由で取りやめます。"],
        ["Cancel the meeting", "中止ではなく、開始時間を変えます。"]
      ],
      why: "最後に「1時に始めよう」と決めています。", ja: "男性：会議室は正午まで予約が入っています。／女性：では、食堂を使いましょう。／男性：昼どきはうるさいでしょう。／女性：たしかに。かわりに1時に始めましょう。" },
    { id: "listen:083", type: "conv", lv: 2,
      turns: [
        ["F", "Excuse me, does this bus go to the stadium?"],
        ["M", "No, you need Bus 12. It leaves from the next stop."],
        ["F", "How long does it take?"],
        ["M", "About twenty minutes."]
      ],
      q: "What does the man tell the woman?", ans: "She needs a different bus",
      wrong: [
        ["The bus is late", "バスの遅れの話は出てきません。"],
        ["The stadium is closed", "競技場が閉まっているとは言っていません。"]
      ],
      why: "「12番のバスが必要」と別のバスを教えています。", ja: "女性：すみません、このバスは競技場に行きますか。／男性：いいえ、12番のバスです。次の停留所から出ます。／女性：どれくらいかかりますか。／男性：20分ほどです。" },
    { id: "listen:084", type: "conv", lv: 2,
      turns: [
        ["M", "Your presentation was excellent today."],
        ["F", "Thank you. I practiced a lot."],
        ["M", "Could you send me the slides?"],
        ["F", "Of course. I'll email them this afternoon."]
      ],
      q: "What will the woman do this afternoon?", ans: "Send the slides",
      wrong: [
        ["Practice the presentation", "練習は過去の話です。午後はスライドを送ります。"],
        ["Meet a client", "顧客に会う話は出てきません。"]
      ],
      why: "女性は「午後にスライドをメールする」と言っています。", ja: "男性：今日のあなたの発表は素晴らしかったです。／女性：ありがとう。たくさん練習しました。／男性：スライドを送ってもらえますか。／女性：もちろん。今日の午後にメールします。" },
    { id: "listen:085", type: "conv", lv: 3,
      turns: [
        ["M", "Have you seen the sales report?"],
        ["F", "It's not finished. Mr. Park still needs to add the data from the Seoul office."],
        ["M", "The deadline is tomorrow morning."],
        ["F", "I'll ask him to send it today."]
      ],
      q: "What is the problem?", ans: "A report is not complete",
      wrong: [
        ["A deadline has passed", "締め切りは明日で、まだ過ぎていません。"],
        ["The Seoul office closed", "事務所の閉鎖の話は出てきません。データが足りない話です。"]
      ],
      why: "報告書にソウルのデータがまだ入っていません。", ja: "男性：売上報告書は見ましたか。／女性：まだ終わっていません。Park さんがソウル事務所のデータを足す必要があります。／男性：締め切りは明日の朝です。／女性：今日中に送るよう頼みます。" },
    { id: "listen:086", type: "conv", lv: 3,
      turns: [
        ["F", "Our new software training starts next Monday."],
        ["M", "Is it required for everyone?"],
        ["F", "Only for the sales team. Others can join if they want."],
        ["M", "I'll sign up anyway."]
      ],
      q: "What does the man mean?", ans: "He wants to attend the training",
      wrong: [
        ["The training is required for him", "必須なのは営業チームだけと言っています。"],
        ["He wants to join the sales team", "営業チームに入る話ではなく、研修への参加です。"]
      ],
      why: "「必須でないが、申し込む」＝参加したい、という意味です。", ja: "女性：新しいソフトの研修が来週の月曜日に始まります。／男性：全員が必須ですか。／女性：営業チームだけです。ほかの人は希望すれば参加できます。／男性：とにかく申し込みます。" },
    { id: "listen:087", type: "conv", lv: 3,
      turns: [
        ["M", "I'd like to return this jacket. The zipper is broken."],
        ["F", "I'm sorry. Do you have the receipt?"],
        ["M", "I left it at home."],
        ["F", "Then I can only offer a store credit."]
      ],
      q: "Why can't the woman give a refund?", ans: "The man has no receipt",
      wrong: [
        ["The jacket is the wrong size", "サイズの話は出てきません。ファスナーの故障です。"],
        ["The store is closing", "閉店の話は出てきません。レシートがないためです。"]
      ],
      why: "レシートがないので、返金ではなく店内クレジットです。", ja: "男性：この上着を返品したいのですが。ファスナーが壊れています。／女性：申し訳ありません。レシートはお持ちですか。／男性：家に置いてきました。／女性：それでは、店内クレジットでのご対応だけになります。" },
    { id: "listen:088", type: "conv", lv: 3,
      turns: [
        ["F", "Thanks for coming on short notice."],
        ["M", "No problem. What do you need?"],
        ["F", "The client moved the meeting from Thursday to Wednesday. Can you cover for me?"],
        ["M", "Sure, I'll take the notes."]
      ],
      q: "What does the woman ask the man to do?", ans: "Attend a meeting for her",
      wrong: [
        ["Move the meeting to Thursday", "変更したのは顧客で、木曜から水曜への変更です。"],
        ["Meet the client at the airport", "空港の話は出てきません。会議の代理です。"]
      ],
      why: "cover for me は「私の代わりを務める」という意味です。", ja: "女性：急な連絡なのに来てくれてありがとう。／男性：いいえ。何が必要ですか。／女性：顧客が会議を木曜から水曜に変えました。私の代わりに出てくれますか。／男性：いいですよ、議事録をとります。" },
    { id: "listen:089", type: "conv", lv: 3,
      turns: [
        ["M", "The new coffee machine is much better than the old one."],
        ["F", "Agreed, but it's already out of beans."],
        ["M", "I'll order more after lunch."],
        ["F", "Please get two boxes this time."]
      ],
      q: "What will the man probably do after lunch?", ans: "Order coffee beans",
      wrong: [
        ["Fix the machine", "マシンは壊れておらず、豆がないだけです。"],
        ["Buy a new machine", "新しいマシンはすでにあります。買うのは豆です。"]
      ],
      why: "男性は「昼食のあとで追加を注文する」と言っています。", ja: "男性：新しいコーヒーマシンは、古いものよりずっといいですね。／女性：同感ですが、もう豆がありません。／男性：昼食のあとで追加を注文します。／女性：今回は2箱お願いします。" },
    { id: "listen:090", type: "conv", lv: 3,
      turns: [
        ["F", "I can't open the file you sent."],
        ["M", "It's in the new format. Do you have the latest version of the program?"],
        ["F", "I haven't updated it in months."],
        ["M", "That's why. Let me send it as a PDF instead."]
      ],
      q: "What will the man do?", ans: "Send the file in another format",
      wrong: [
        ["Update her program", "更新するのは女性自身で、男性はしません。"],
        ["Delete the file", "削除するとは言っていません。形式を変えて送ります。"]
      ],
      why: "男性は「PDFで送る」と言っています。", ja: "女性：送ってもらったファイルが開けません。／男性：新しい形式です。プログラムは最新版ですか。／女性：数か月、更新していません。／男性：それが原因ですね。かわりにPDFで送ります。" },
    { id: "listen:091", type: "conv", lv: 3,
      turns: [
        ["M", "How's the hotel booking for the conference?"],
        ["F", "The main hotel is full, but I found one two blocks away."],
        ["M", "Is it more expensive?"],
        ["F", "Slightly, but breakfast is included."]
      ],
      q: "What does the woman say about the second hotel?", ans: "It includes breakfast",
      wrong: [
        ["It is cheaper", "少し高いと言っています。"],
        ["It is next to the conference hall", "会場のとなりではなく、2ブロック先です。"]
      ],
      why: "女性は「朝食が含まれる」と言っています。", ja: "男性：会議のためのホテルの予約はどうですか。／女性：メインのホテルは満室でしたが、2ブロック先に見つけました。／男性：もっと高いですか。／女性：少し高いですが、朝食つきです。" },
    { id: "listen:092", type: "conv", lv: 3,
      turns: [
        ["F", "Why was the delivery late again?"],
        ["M", "The truck broke down on the way, and the driver had to wait for a replacement."],
        ["F", "We can't keep losing customers like this."],
        ["M", "I'll talk to the shipping company today."]
      ],
      q: "What caused the delay?", ans: "A truck broke down",
      wrong: [
        ["Bad weather", "天気の話は出てきません。トラックの故障です。"],
        ["A wrong address", "住所の間違いとは言っていません。"]
      ],
      why: "遅れの原因は「トラックの故障」です。", ja: "女性：なぜまた配達が遅れたのですか。／男性：途中でトラックが故障し、運転手は代わりの車を待つ必要がありました。／女性：このままでは顧客を失い続けてしまいます。／男性：今日、運送会社と話します。" },
    { id: "listen:093", type: "conv", lv: 4,
      turns: [
        ["M", "Did you see the budget proposal?"],
        ["F", "I did. Honestly, I think we're asking for too much."],
        ["M", "The board might not approve it."],
        ["F", "Let's cut the travel costs and resubmit."]
      ],
      q: "What does the woman suggest?", ans: "Reducing the travel budget",
      wrong: [
        ["Asking the board for more", "求めすぎなので、増やすのではなく減らします。"],
        ["Canceling the proposal", "取りやめず、内容を直して出し直します。"]
      ],
      why: "cut the travel costs は「出張費を減らす」という意味です。", ja: "男性：予算案は見ましたか。／女性：見ました。正直、私たちは求めすぎだと思います。／男性：取締役会が承認しないかもしれません。／女性：出張費を減らして、出し直しましょう。" },
    { id: "listen:094", type: "conv", lv: 4,
      turns: [
        ["F", "I'm still waiting for the contractor to arrive."],
        ["M", "Didn't he say he'd be here by ten?"],
        ["F", "Yes, and it's almost noon."],
        ["M", "Maybe you should try a different company."]
      ],
      q: "What does the man imply?", ans: "The contractor may be unreliable",
      wrong: [
        ["The contractor has arrived", "来ておらず、まだ待っています。"],
        ["The woman should wait longer", "もっと待つのではなく、別の会社を勧めています。"]
      ],
      why: "約束を守らない業者なので、別の会社を勧めています。", ja: "女性：業者が来るのをまだ待っています。／男性：10時までに来ると言っていませんでしたか。／女性：はい、それにもう正午近くです。／男性：別の会社を試したほうがいいかもしれません。" },
    { id: "listen:095", type: "conv", lv: 4,
      turns: [
        ["M", "Would you mind covering my shift on Saturday?"],
        ["F", "I'd like to help, but I'm already working extra hours this week."],
        ["M", "I understand. I'll ask someone else."],
        ["F", "Sorry. Check with Linda; she mentioned she needed more hours."]
      ],
      q: "What does the woman suggest the man do?", ans: "Ask Linda",
      wrong: [
        ["Work on Saturday himself", "自分で出るとは言っていません。Linda を勧めています。"],
        ["Ask the manager for a day off", "休みを頼むのではなく、代わりの人を探します。"]
      ],
      why: "女性は「Linda に聞いてみて」と言っています。", ja: "男性：土曜日の私のシフトを代わってもらえませんか。／女性：力になりたいのですが、今週はすでに残業しています。／男性：わかりました。ほかの人に頼みます。／女性：ごめんなさい。Linda に聞いてみて。もっと働きたいと言っていました。" },
    { id: "listen:096", type: "conv", lv: 4,
      turns: [
        ["F", "Our website traffic has doubled since the new ad campaign."],
        ["M", "That's good news, but are sales up too?"],
        ["F", "Not yet. Most visitors leave without buying anything."],
        ["M", "Then we need to look at the checkout page."]
      ],
      q: "What problem do they identify?", ans: "Sales have not increased",
      wrong: [
        ["Traffic is too low", "アクセスは2倍になっており、少なくはありません。"],
        ["The ad campaign is too expensive", "広告費の話は出てきません。売上の話です。"]
      ],
      why: "アクセス数は2倍になりましたが、売上がまだ増えていない点が問題です。", ja: "女性：新しい広告を始めてから、サイトのアクセスが2倍になりました。／男性：いい知らせですが、売上も増えていますか。／女性：まだです。ほとんどの訪問者は何も買わずに帰ります。／男性：それなら、会計ページを見直す必要がありますね。" },
    { id: "listen:097", type: "conv", lv: 4,
      turns: [
        ["M", "I just got the quote for the office renovation."],
        ["F", "How is it?"],
        ["M", "It's about twenty percent over our budget."],
        ["F", "Then let's ask them to use cheaper materials."]
      ],
      q: "What will they probably do?", ans: "Request less expensive materials",
      wrong: [
        ["Cancel the renovation", "中止ではなく、材料を安くする案です。"],
        ["Increase the budget", "予算を増やすとは言っていません。材料を変えます。"]
      ],
      why: "cheaper materials は「もっと安い材料」の意味です。", ja: "男性：事務所の改装の見積もりが届きました。／女性：どうですか。／男性：予算を2割ほど超えています。／女性：それなら、もっと安い材料にしてもらいましょう。" },
    { id: "listen:098", type: "conv", lv: 4,
      turns: [
        ["F", "The vendor says they can deliver on Monday, but only half of the order."],
        ["M", "Can we wait until the full order is ready?"],
        ["F", "That would be Friday."],
        ["M", "Let's take the partial order. We need something for the demo."]
      ],
      q: "Why does the man want the partial delivery?", ans: "He needs items for a demo",
      wrong: [
        ["It costs less", "値段の話は出てきません。デモのためです。"],
        ["The full order is cancelled", "注文の取り消しの話は出てきません。"]
      ],
      why: "「デモ用に何か必要」だからです。", ja: "女性：仕入先は月曜に納品できるが、注文の半分だけだと言っています。／男性：全部そろうまで待てますか。／女性：それは金曜日になります。／男性：一部だけ受け取りましょう。デモ用に何か必要です。" },
    { id: "listen:099", type: "conv", lv: 4,
      turns: [
        ["M", "I'm sorry I missed the team call this morning."],
        ["F", "No problem. We recorded it."],
        ["M", "Great. Was anything decided?"],
        ["F", "We agreed to move the launch to May. I'll send you the notes."]
      ],
      q: "What was decided at the call?", ans: "The launch date will change",
      wrong: [
        ["The team will be reduced", "チームの人数の話は出てきません。"],
        ["The call will be recorded", "録画はすでにされており、決まったことではありません。"]
      ],
      why: "「発売を5月に動かす」＝発売日の変更です。", ja: "男性：今朝のチーム通話に出られず、すみません。／女性：大丈夫です。録画してあります。／男性：よかった。何か決まりましたか。／女性：発売を5月に動かすことで合意しました。議事録を送ります。" },
    { id: "listen:100", type: "conv", lv: 4,
      turns: [
        ["F", "Excuse me, I booked a window seat, but I'm in an aisle seat."],
        ["M", "Let me check. I'm afraid the flight is full, so I can't move you."],
        ["F", "That's disappointing."],
        ["M", "I can offer you extra miles for the inconvenience."]
      ],
      q: "What does the man offer?", ans: "Extra travel miles",
      wrong: [
        ["A window seat", "満席なので、窓側の席には移せません。"],
        ["A free upgrade", "アップグレードの話は出てきません。マイルです。"]
      ],
      why: "男性は「マイルを追加で付ける」と申し出ています。", ja: "女性：すみません、窓側の席を予約しましたが、通路側の席です。／男性：確認します。あいにく満席で、席を移せません。／女性：それは残念です。／男性：ご不便のおわびに、マイルを追加でお付けできます。" },
    { id: "listen:101", type: "dict", lv: 1,
      s: "Please ____ the window before you leave.", ans: "close",
      wrong: [
        ["clothes", "clothes は「服」です。音声は close です。"],
        ["cloth", "cloth は「布」です。音声は close です。"],
        ["closed", "closed は「閉めた(過去の形)」です。音声は close です。"]
      ],
      why: "音声は「close(閉める)」です。clothes とは、後ろの音がちがいます。", ja: "出かける前に、窓を閉めてください。" },
    { id: "listen:102", type: "dict", lv: 1,
      s: "My ____ is at ten o'clock tomorrow.", ans: "meeting",
      wrong: [
        ["eating", "eating は「食べること」です。音声は meeting です。"],
        ["greeting", "greeting は「あいさつ」です。音声は meeting です。"],
        ["heating", "heating は「暖房」です。音声は meeting です。"]
      ],
      why: "音声は「meeting(会議)」です。最初の音(m)を聞き分けましょう。", ja: "私の会議は明日の10時です。" },
    { id: "listen:103", type: "dict", lv: 1,
      s: "The ____ is on the left side of the street.", ans: "bank",
      wrong: [
        ["back", "back は「後ろ」です。音声は bank です。"],
        ["bag", "bag は「かばん」です。音声は bank です。"],
        ["bang", "bang は「大きな音」です。音声は bank です。"]
      ],
      why: "音声は「bank(銀行)」です。語の最後の音(k)まで聞きましょう。", ja: "銀行は通りの左側にあります。" },
    { id: "listen:104", type: "dict", lv: 1,
      s: "I need to buy a new ____.", ans: "phone",
      wrong: [
        ["foam", "foam は「泡」です。音声は phone です。"],
        ["fun", "fun は「楽しみ」です。音声は phone です。"],
        ["phoned", "phoned は「電話した(過去の形)」です。音声は phone です。"]
      ],
      why: "音声は「phone(電話)」です。最後の音(n)に注意しましょう。", ja: "新しい電話を買う必要があります。" },
    { id: "listen:105", type: "dict", lv: 2,
      s: "The ____ was delayed by one hour.", ans: "flight",
      wrong: [
        ["fright", "fright は「恐怖」です。音声は flight です。"],
        ["plight", "plight は「苦境」です。音声は flight です。"],
        ["light", "light は「光」です。音声は flight です。"]
      ],
      why: "音声は「flight(航空便)」です。最初の fl の音を聞き分けましょう。", ja: "その便は1時間遅れました。" },
    { id: "listen:106", type: "dict", lv: 2,
      s: "Please ____ out the form by Friday.", ans: "fill",
      wrong: [
        ["feel", "feel は「感じる」です。音声は fill です。"],
        ["full", "full は「いっぱいの」です。音声は fill です。"],
        ["fell", "fell は「落ちた」です。音声は fill です。"]
      ],
      why: "音声は「fill(記入する)」です。fill の短い母音と、feel の長い母音のちがいに注意しましょう。", ja: "金曜日までに、用紙に記入してください。" },
    { id: "listen:107", type: "dict", lv: 2,
      s: "He gave a short ____ at the meeting.", ans: "speech",
      wrong: [
        ["speed", "speed は「速さ」です。音声は speech です。"],
        ["beach", "beach は「浜辺」です。音声は speech です。"],
        ["each", "each は「それぞれ」です。音声は speech です。"]
      ],
      why: "音声は「speech(スピーチ)」です。最後の音(ch)まで聞きましょう。", ja: "彼は会議で短いスピーチをしました。" },
    { id: "listen:108", type: "dict", lv: 2,
      s: "We ____ the invoice yesterday.", ans: "sent",
      wrong: [
        ["scent", "scent は「香り」です。音声は sent です。"],
        ["cent", "cent は「セント(お金)」です。音声は sent です。"],
        ["send", "send は「送る(現在の形)」です。音声は sent です。"]
      ],
      why: "音声は「sent(送った)」です。yesterday があるので、過去の形になります。", ja: "私たちは昨日、請求書を送りました。" },
    { id: "listen:109", type: "dict", lv: 2,
      s: "The meeting room is on the second ____.", ans: "floor",
      wrong: [
        ["flower", "flower は「花」です。音声は floor です。"],
        ["flour", "flour は「小麦粉」です。音声は floor です。"],
        ["flaw", "flaw は「欠点」です。音声は floor です。"]
      ],
      why: "音声は「floor(階)」です。flower とは、後ろの音がちがいます。", ja: "会議室は2階にあります。" },
    { id: "listen:110", type: "dict", lv: 2,
      s: "Please ____ a seat and wait here.", ans: "take",
      wrong: [
        ["make", "make は「作る」です。音声は take です。"],
        ["tick", "tick は「印をつける」です。音声は take です。"],
        ["tape", "tape は「テープ」です。音声は take です。"]
      ],
      why: "音声は「take(取る)」です。take a seat で「座る」の意味です。", ja: "お座りになって、こちらでお待ちください。" },
    { id: "listen:111", type: "dict", lv: 3,
      s: "The test ____ will be announced next week.", ans: "results",
      wrong: [
        ["resorts", "resorts は「リゾート」です。音声は results です。"],
        ["resolves", "resolves は「解決する(3人称単数)」です。音声は results です。"],
        ["reasons", "reasons は「理由」です。音声は results です。"]
      ],
      why: "音声は「results(結果)」です。語の後半の音(-sults)を聞き分けましょう。", ja: "検査の結果は、来週発表されます。" },
    { id: "listen:112", type: "dict", lv: 3,
      s: "She was ____ to sales manager last month.", ans: "promoted",
      wrong: [
        ["promised", "promised は「約束した」です。音声は promoted です。"],
        ["promotes", "promotes は「昇進させる(3人称単数)」です。音声は promoted です。"],
        ["promotion", "promotion は「昇進(名詞)」です。音声は promoted です。"]
      ],
      why: "音声は「promoted(昇進した)」です。語の中ほどの音(-mo-)に注意しましょう。", ja: "彼女は先月、営業部長に昇進しました。" },
    { id: "listen:113", type: "dict", lv: 3,
      s: "Please ____ the safety rules at all times.", ans: "follow",
      wrong: [
        ["fellow", "fellow は「仲間」です。音声は follow です。"],
        ["flow", "flow は「流れる」です。音声は follow です。"],
        ["hollow", "hollow は「空洞の」です。音声は follow です。"]
      ],
      why: "音声は「follow(従う)」です。語の最初の音(f)と後ろの母音(ow)を聞きましょう。", ja: "常に安全の規則を守ってください。" },
    { id: "listen:114", type: "dict", lv: 3,
      s: "The company will ____ new employees next month.", ans: "hire",
      wrong: [
        ["higher", "higher は「より高い」です。音声は hire です。"],
        ["hair", "hair は「髪」です。音声は hire です。"],
        ["hear", "hear は「聞く」です。音声は hire です。"]
      ],
      why: "音声は「hire(雇う)」です。higher と同じ音なので、文の意味で判断します。", ja: "その会社は来月、新しい従業員を雇います。" },
    { id: "listen:115", type: "dict", lv: 3,
      s: "We need to ____ the schedule because of the delay.", ans: "adjust",
      wrong: [
        ["adjacent", "adjacent は「隣り合った」です。音声は adjust です。"],
        ["adjourn", "adjourn は「休会する」です。音声は adjust です。"],
        ["adjective", "adjective は「形容詞」です。音声は adjust です。"]
      ],
      why: "音声は「adjust(調整する)」です。adjourn とは、後半の音がちがいます。", ja: "遅れのため、予定を調整する必要があります。" },
    { id: "listen:116", type: "dict", lv: 3,
      s: "He has a lot of ____ in this field.", ans: "experience",
      wrong: [
        ["experiment", "experiment は「実験」です。音声は experience です。"],
        ["expedition", "expedition は「探検」です。音声は experience です。"],
        ["expansion", "expansion は「拡大」です。音声は experience です。"]
      ],
      why: "音声は「experience(経験)」です。語の後半(-ience)の音を聞きましょう。", ja: "彼はこの分野で多くの経験があります。" },
    { id: "listen:117", type: "dict", lv: 4,
      s: "Please ____ the invoice to the finance department.", ans: "forward",
      wrong: [
        ["foreword", "foreword は「前書き」です。音声は forward です。"],
        ["afford", "afford は「余裕がある」です。音声は forward です。"],
        ["fourth", "fourth は「4番目の」です。音声は forward です。"]
      ],
      why: "音声は「forward(転送する)」です。最初と最後の音を聞き分けます。", ja: "請求書を経理部に転送してください。" },
    { id: "listen:118", type: "dict", lv: 4,
      s: "The new law will take ____ in April.", ans: "effect",
      wrong: [
        ["affect", "affect は「影響する」です。音声は effect です。"],
        ["defect", "defect は「欠陥」です。音声は effect です。"],
        ["infect", "infect は「感染させる」です。音声は effect です。"]
      ],
      why: "音声は「effect(効力)」です。take effect で「発効する」の意味です。", ja: "新しい法律は4月に発効します。" },
    { id: "listen:119", type: "dict", lv: 4,
      s: "We should ____ the risks before investing.", ans: "assess",
      wrong: [
        ["access", "access は「利用する」です。音声は assess です。"],
        ["assets", "assets は「資産」です。音声は assess です。"],
        ["assist", "assist は「手伝う」です。音声は assess です。"]
      ],
      why: "音声は「assess(評価する)」です。access とは、強く言う位置がちがいます。", ja: "投資する前に、リスクを評価すべきです。" },
    { id: "listen:120", type: "dict", lv: 4,
      s: "The manager will ____ the meeting.", ans: "postpone",
      wrong: [
        ["propose", "propose は「提案する」です。音声は postpone です。"],
        ["purpose", "purpose は「目的」です。音声は postpone です。"],
        ["pronounce", "pronounce は「発音する」です。音声は postpone です。"]
      ],
      why: "音声は「postpone(延期する)」です。最初と最後の音を聞きましょう。", ja: "部長は会議を延期します。" },
    { id: "listen:121", type: "resp", lv: 1,
      q: "What time does the bank close?", ans: "At five o'clock.",
      wrong: [
        ["Yes, it does.", "What time で時刻を聞かれています。Yes / No では答えられません。"],
        ["It's near the station.", "場所を答えています。時刻を聞かれているので合いません。"]
      ],
      why: "「何時」と聞かれたので、時刻を答える「5時です」が合います。", ja: "質問：銀行は何時に閉まりますか。／答え：5時です。" },
    { id: "listen:122", type: "resp", lv: 1,
      q: "Who is your supervisor?", ans: "Ms. Tanaka is.",
      wrong: [
        ["By train.", "方法を答えています。「だれ」と聞かれたので、人で答えます。"],
        ["At the front desk.", "場所を答えています。「だれ」と聞かれたので、人で答えます。"]
      ],
      why: "「だれ」と聞かれたので、人を答える「Tanaka さんです」が合います。", ja: "質問：あなたの上司はだれですか。／答え：Tanaka さんです。" },
    { id: "listen:123", type: "resp", lv: 1,
      q: "Can I use your pen?", ans: "Sure, here you are.",
      wrong: [
        ["It's blue.", "色の話で、「使っていいか」への返事になっていません。"],
        ["Yes, I have a pen.", "「使っていいか」への返事になっていません。「どうぞ」と答えます。"]
      ],
      why: "「使ってもいいですか」と頼まれたので、「もちろん、どうぞ」が合います。", ja: "質問：あなたのペンを使ってもいいですか。／答え：もちろん、どうぞ。" },
    { id: "listen:124", type: "resp", lv: 1,
      q: "How many copies do you need?", ans: "Ten, please.",
      wrong: [
        ["Yes, I do.", "How many で数を聞かれています。Yes / No では答えられません。"],
        ["On the desk.", "場所を答えています。数を聞かれているので合いません。"]
      ],
      why: "「何部」と聞かれたので、数を答える「10部お願いします」が合います。", ja: "質問：何部必要ですか。／答え：10部お願いします。" },
    { id: "listen:125", type: "resp", lv: 1,
      q: "Where is the nearest station?", ans: "It's two blocks from here.",
      wrong: [
        ["At seven thirty.", "時刻を答えています。場所を聞かれているので合いません。"],
        ["Yes, it is.", "Where で場所を聞かれています。Yes / No では答えられません。"]
      ],
      why: "「どこ」と聞かれたので、場所を答える「ここから2ブロック先です」が合います。", ja: "質問：いちばん近い駅はどこですか。／答え：ここから2ブロック先です。" },
    { id: "listen:126", type: "resp", lv: 1,
      q: "Are you ready for the meeting?", ans: "Yes, I just need a minute.",
      wrong: [
        ["At two o'clock.", "時刻を答えています。準備ができているかを聞かれています。"],
        ["It's in Room 3.", "場所を答えています。準備ができているかを聞かれています。"]
      ],
      why: "「準備はいいですか」に、Yes と答えて「あと1分だけ必要」と付け足す返事が合います。", ja: "質問：会議の準備はできていますか。／答え：はい、あと1分だけ必要です。" },
    { id: "listen:127", type: "resp", lv: 2,
      q: "Why did you change the schedule?", ans: "The client asked for it.",
      wrong: [
        ["At the airport.", "場所を答えています。Why には理由で答えます。"],
        ["Yes, I did.", "Why は理由を聞く質問で、Yes / No では答えられません。"]
      ],
      why: "「なぜ」と聞かれたので、理由を答える「顧客が求めたからです」が合います。", ja: "質問：なぜ予定を変えたのですか。／答え：顧客が求めたからです。" },
    { id: "listen:128", type: "resp", lv: 2,
      q: "Which cable do you need?", ans: "The longer one, please.",
      wrong: [
        ["Yes, I need it.", "Which で「どちら」を聞かれています。Yes / No では答えられません。"],
        ["It was expensive.", "値段の話で、どちらが必要かに答えていません。"]
      ],
      why: "「どちら」と聞かれたので、選ぶものを答える「長い方をお願いします」が合います。", ja: "質問：どちらのケーブルが必要ですか。／答え：長い方をお願いします。" },
    { id: "listen:129", type: "resp", lv: 2,
      q: "When will the new manager start?", ans: "Next Monday, I think.",
      wrong: [
        ["In the lobby.", "場所を答えています。When には時で答えます。"],
        ["She is very kind.", "人柄の話で、いつ始まるかに答えていません。"]
      ],
      why: "「いつ」と聞かれたので、時を答える「来週の月曜日だと思います」が合います。", ja: "質問：新しい部長はいつ着任しますか。／答え：来週の月曜日だと思います。" },
    { id: "listen:130", type: "resp", lv: 2,
      q: "Would you like some water with your lunch?", ans: "No, thanks. I just had some.",
      wrong: [
        ["It's at the cafe.", "場所の話で、「いかがですか」への返事になっていません。"],
        ["Yes, I went yesterday.", "「いかがですか」への返事になっていません。「いただきます」「結構です」などで答えます。"]
      ],
      why: "水を勧められたので、「結構です、さっき飲みました」と断る返事が合います。", ja: "質問：昼食といっしょに水はいかがですか。／答え：いえ、結構です。さっき飲みました。" },
    { id: "listen:131", type: "resp", lv: 2,
      q: "Could you help me move this desk?", ans: "Of course. Where to?",
      wrong: [
        ["The desk is made of wood.", "材料の話で、手伝いの依頼への返事になっていません。"],
        ["Yes, I moved last year.", "引っ越しの話で、手伝いの依頼への返事になっていません。"]
      ],
      why: "手伝いを頼まれたので、「もちろん、どこへですか」と引き受ける返事が合います。", ja: "質問：この机を動かすのを手伝ってもらえますか。／答え：もちろん。どこへですか。" },
    { id: "listen:132", type: "resp", lv: 2,
      q: "How long is the flight to Seoul?", ans: "About two and a half hours.",
      wrong: [
        ["Yes, it's long.", "How long で長さを聞かれています。Yes / No では答えられません。"],
        ["At gate twelve.", "搭乗口の話で、飛行時間に答えていません。"]
      ],
      why: "「どれくらい」と聞かれたので、時間を答える「約2時間半です」が合います。", ja: "質問：ソウルまでの飛行時間はどれくらいですか。／答え：約2時間半です。" },
    { id: "listen:133", type: "resp", lv: 2,
      q: "Isn't the store open on Sundays?", ans: "No, it's closed on Sundays.",
      wrong: [
        ["Yes, it's a big store.", "店の大きさの話で、日曜日に開いているかに答えていません。"],
        ["It's on Main Street.", "場所の話で、日曜日に開いているかに答えていません。"]
      ],
      why: "「開いていないのですか」に、No と答えて「日曜日は休みです」と伝える返事が合います。", ja: "質問：その店は日曜日は開いていないのですか。／答え：はい、日曜日は休みです。" },
    { id: "listen:134", type: "resp", lv: 2,
      q: "What did you think of the new design?", ans: "I like it very much.",
      wrong: [
        ["At the design center.", "場所を答えています。感想を聞かれているので合いません。"],
        ["Yes, I did.", "What で感想を聞かれています。Yes / No では答えられません。"]
      ],
      why: "「どう思いましたか」と感想を聞かれたので、「とても気に入りました」が合います。", ja: "質問：新しいデザインをどう思いましたか。／答え：とても気に入りました。" },
    { id: "listen:135", type: "resp", lv: 3,
      q: "Where can I get a visitor badge?", ans: "Ask at the front desk.",
      wrong: [
        ["Yes, he is a visitor.", "visitor につられやすい答えですが、場所を聞かれています。"],
        ["The badge is red.", "badge につられやすい答えですが、場所に答えていません。"]
      ],
      why: "「どこで」と聞かれたので、場所を答える「受付で聞いてください」が合います。", ja: "質問：来訪者用のバッジは、どこでもらえますか。／答え：受付で聞いてください。" },
    { id: "listen:136", type: "resp", lv: 3,
      q: "Do you know when the training starts?", ans: "I think it's at nine.",
      wrong: [
        ["Yes, the trainer is nice.", "training に近い trainer につられやすい答えですが、開始時刻に答えていません。"],
        ["In the main hall.", "場所を答えています。いつ始まるかを聞かれています。"]
      ],
      why: "「いつ始まるか知っていますか」に、時刻を答える「9時だと思います」が合います。", ja: "質問：研修がいつ始まるか、ご存じですか。／答え：9時だと思います。" },
    { id: "listen:137", type: "resp", lv: 3,
      q: "Should I send the report to Mr. Kim?", ans: "Please send it to the whole team.",
      wrong: [
        ["Yes, it's a long report.", "report につられやすい答えですが、送り先に答えていません。"],
        ["At the end of the month.", "時期の話で、送り先に答えていません。"]
      ],
      why: "「Kim さんに送るべきか」に、「チーム全体に送って」と送り先を答える返事が合います。", ja: "質問：報告書を Kim さんに送るべきですか。／答え：チーム全体に送ってください。" },
    { id: "listen:138", type: "resp", lv: 3,
      q: "Who is responsible for the budget?", ans: "That would be the finance team.",
      wrong: [
        ["It's within the budget.", "budget につられやすい答えですが、だれが担当かに答えていません。"],
        ["By the end of this month.", "時期の話で、だれが担当かに答えていません。"]
      ],
      why: "「だれが担当か」と聞かれたので、「経理チームです」と部署を答える返事が合います。", ja: "質問：予算はだれが担当していますか。／答え：経理チームです。" },
    { id: "listen:139", type: "resp", lv: 3,
      q: "Why don't we order lunch?", ans: "That sounds good. I'm hungry.",
      wrong: [
        ["Because I ordered yesterday.", "Why don't we 〜 は提案です。理由を答える形では、返事になりません。"],
        ["At the lunch counter.", "場所の話で、提案への返事になっていません。"]
      ],
      why: "Why don't we 〜 は「〜しませんか」という提案です。「いいですね」と受け入れる返事が合います。", ja: "質問：昼食を注文しませんか。／答え：いいですね。おなかがすいています。" },
    { id: "listen:140", type: "resp", lv: 3,
      q: "How did the client respond to the proposal?", ans: "She asked for a few changes.",
      wrong: [
        ["Yes, I proposed it.", "proposal に近い proposed につられやすい答えですが、反応に答えていません。"],
        ["It was proposed last week.", "過去の話で、顧客の反応に答えていません。"]
      ],
      why: "「どう反応したか」と聞かれたので、「いくつか変更を求めた」と反応を答える返事が合います。", ja: "質問：顧客は提案にどう反応しましたか。／答え：いくつか変更を求めました。" },
    { id: "listen:141", type: "resp", lv: 3,
      q: "Has the shipment arrived yet?", ans: "Not yet. It should be here tomorrow.",
      wrong: [
        ["Yes, the ship is large.", "shipment に近い ship につられやすい答えですが、荷物の到着に答えていません。"],
        ["He arrived at noon.", "人の到着の話で、荷物が着いたかに答えていません。"]
      ],
      why: "「もう着きましたか」に、「まだです、明日には着くはず」と答える返事が合います。", ja: "質問：荷物はもう届きましたか。／答え：まだです。明日には届くはずです。" },
    { id: "listen:142", type: "resp", lv: 3,
      q: "Would you rather work from home or come to the office?", ans: "I prefer to come in.",
      wrong: [
        ["Yes, I work at home.", "「どちらか」を聞かれているので、Yes では答えられません。"],
        ["The office is on Main Street.", "場所の話で、どちらを選ぶかに答えていません。"]
      ],
      why: "「どちらがよいか」を聞かれたので、「出社するほうがいい」と選ぶ返事が合います。", ja: "質問：在宅で働くのと出社するのと、どちらがよいですか。／答え：出社するほうがいいです。" },
    { id: "listen:143", type: "resp", lv: 4,
      q: "I thought the conference was next week.", ans: "It was moved up to this Thursday.",
      wrong: [
        ["Yes, the conference room is big.", "conference につられやすい答えですが、日程の話に答えていません。"],
        ["He is giving the speech next week.", "人の話で、会議の日程の話に答えていません。"]
      ],
      why: "「来週だと思っていた」に、「今週の木曜日に早まった」と日程のちがいを伝える返事が合います。", ja: "発言：会議は来週だと思っていました。／答え：今週の木曜日に早まりました。" },
    { id: "listen:144", type: "resp", lv: 4,
      q: "Isn't it time to update our software?", ans: "Yes, I'll ask IT to schedule it.",
      wrong: [
        ["The soft drinks are in the fridge.", "soft につられやすい答えですが、ソフトの更新の話ではありません。"],
        ["Yes, she is on a business trip.", "Yes で始まりますが、話題がちがい、更新の話に答えていません。"]
      ],
      why: "「更新する時期では」に、「はい、IT に予定を組んでもらいます」と答える返事が合います。", ja: "質問：ソフトを更新する時期ではありませんか。／答え：はい、IT に予定を組んでもらいます。" },
    { id: "listen:145", type: "resp", lv: 4,
      q: "We're short of staff this month.", ans: "Let's ask HR about temporary workers.",
      wrong: [
        ["Yes, I shortened the report.", "short に近い shortened につられやすい答えですが、人手不足の話に答えていません。"],
        ["The staff room is on the left.", "staff につられやすい答えですが、人手不足の話に答えていません。"]
      ],
      why: "「人手が足りない」に、「人事部に臨時の人員を相談しよう」と対策を出す返事が合います。", ja: "発言：今月は人手が足りません。／答え：人事部に臨時の人員について聞いてみましょう。" },
    { id: "listen:146", type: "resp", lv: 4,
      q: "Do you mind if I open the window?", ans: "Not at all. It's a bit warm in here.",
      wrong: [
        ["Yes, please go ahead.", "Do you mind 〜? に Yes と答えると「いやです」の意味になり、後ろの文と合いません。"],
        ["At the window seat.", "場所の話で、窓を開けていいかに答えていません。"]
      ],
      why: "「窓を開けてもいいですか」に、「かまいません、少し暑いので」と答える返事が合います。", ja: "質問：窓を開けてもかまいませんか。／答え：かまいません。ここは少し暑いです。" },
    { id: "listen:147", type: "resp", lv: 4,
      q: "How about reviewing the contract together?", ans: "It was moved up to Thursday.",
      wrong: [
        ["Yes, the contractor reviewed it.", "contract に近い contractor につられやすい答えですが、提案への返事になっていません。"],
        ["It's about three pages.", "文量の話で、提案への返事になっていません。"]
      ],
      why: "「来週だと思っていた」に、「今週に早まった」と日程のちがいを伝える返事が合います。", ja: "発言：会議は来週だと思っていました。／答え：木曜日に早まりました。" },
    { id: "listen:148", type: "resp", lv: 4,
      q: "The printer is out of ink again.", ans: "I'll order a new cartridge today.",
      wrong: [
        ["Yes, I printed it yesterday.", "print につられやすい答えですが、インク切れへの対応になっていません。"],
        ["Please ink your signature here.", "ink につられやすい答えですが、インク切れの話に答えていません。"]
      ],
      why: "「またインクがない」に、「今日、新しいカートリッジを注文します」と対応する返事が合います。", ja: "発言：プリンターのインクがまた切れています。／答え：今日、新しいカートリッジを注文します。" },
    { id: "listen:149", type: "resp", lv: 4,
      q: "Could you tell me how to get to the accounting department?", ans: "Take the elevator to the fourth floor.",
      wrong: [
        ["Yes, I can account for it.", "account に近い言葉につられやすい答えですが、行き方を答えていません。"],
        ["He tells me every day.", "tell につられやすい答えですが、行き方に答えていません。"]
      ],
      why: "行き方を聞かれたので、「エレベーターで4階へ」と答える返事が合います。", ja: "質問：経理部への行き方を教えていただけますか。／答え：エレベーターで4階へ行ってください。" },
    { id: "listen:150", type: "resp", lv: 4,
      q: "Wasn't the budget approved last week?", ans: "Actually, the vote was postponed.",
      wrong: [
        ["Yes, it's a big budget.", "budget につられやすい答えですが、承認されたかに答えていません。"],
        ["At the budget meeting room.", "場所の話で、承認されたかに答えていません。"]
      ],
      why: "「承認されなかったか」に、「実は採決が延期された」と事実を伝える返事が合います。", ja: "質問：予算は先週、承認されませんでしたか。／答え：実は、採決は延期されました。" },
    { id: "listen:151", type: "conv", lv: 1,
      turns: [
        ["F", "Do you have a reservation?"],
        ["M", "Yes, a table for two under the name Brown."],
        ["F", "Please come this way."]
      ],
      q: "Where are the speakers?", ans: "At a restaurant",
      wrong: [
        ["At an airport", "空港を表す言葉は出てきません。席の予約の話です。"],
        ["In a library", "図書館を表す言葉は出てきません。席の予約の話です。"]
      ],
      why: "「2名の席」の予約なので、レストランです。", ja: "女性：ご予約はありますか。／男性：はい、Brown の名前で2名の席を予約しています。／女性：こちらへどうぞ。" },
    { id: "listen:152", type: "conv", lv: 1,
      turns: [
        ["M", "I'd like to send this package to Canada."],
        ["F", "Okay. It will cost twenty dollars."],
        ["M", "That's fine. Here you are."]
      ],
      q: "How much will it cost?", ans: "Twenty dollars",
      wrong: [
        ["Two dollars", "2ドルではなく、20ドルと言っています。"],
        ["Thirty dollars", "30ドルではなく、20ドルと言っています。"]
      ],
      why: "女性は「20ドルかかる」と言っています。", ja: "男性：この荷物をカナダに送りたいのですが。／女性：わかりました。20ドルかかります。／男性：それでいいです。どうぞ。" },
    { id: "listen:153", type: "conv", lv: 1,
      turns: [
        ["F", "Is Mr. Evans in his office?"],
        ["M", "No, he's at a meeting until three."],
        ["F", "I'll come back later."]
      ],
      q: "Why can't the woman see Mr. Evans now?", ans: "He is in a meeting",
      wrong: [
        ["He is on vacation", "休暇とは言っていません。会議中です。"],
        ["He is out for lunch", "昼食とは言っていません。会議中です。"]
      ],
      why: "男性は「3時まで会議に出ている」と言っています。", ja: "女性：Evans さんは事務所にいますか。／男性：いいえ、3時まで会議に出ています。／女性：あとでまた来ます。" },
    { id: "listen:154", type: "conv", lv: 1,
      turns: [
        ["M", "Where can I park my car?"],
        ["F", "You can use the lot behind the building."],
        ["M", "Is it free?"],
        ["F", "Yes, for visitors."]
      ],
      q: "What does the woman say about the parking lot?", ans: "It is free for visitors",
      wrong: [
        ["It is full today", "満車とは言っていません。来訪者は無料と言っています。"],
        ["It is in front of the building", "建物の前ではなく、裏にあると言っています。"]
      ],
      why: "女性は「来訪者は無料」と言っています。", ja: "男性：車はどこに止められますか。／女性：建物の裏の駐車場が使えます。／男性：無料ですか。／女性：はい、来訪者は無料です。" },
    { id: "listen:155", type: "conv", lv: 1,
      turns: [
        ["F", "What would you like to drink?"],
        ["M", "Iced tea, please."],
        ["F", "Sorry, we only have hot tea today."],
        ["M", "Then I'll have coffee."]
      ],
      q: "What will the man have?", ans: "Coffee",
      wrong: [
        ["Iced tea", "アイスティーはないと言われました。最後にコーヒーを選んでいます。"],
        ["Hot tea", "温かいお茶を選ばず、コーヒーにしています。"]
      ],
      why: "最後に男性が「コーヒーにします」と言っています。", ja: "女性：お飲み物は何になさいますか。／男性：アイスティーをお願いします。／女性：すみません、今日は温かいお茶しかありません。／男性：それなら、コーヒーにします。" },
    { id: "listen:156", type: "conv", lv: 1,
      turns: [
        ["M", "The train is late again."],
        ["F", "Yes, it was ten minutes late yesterday too."],
        ["M", "We should leave earlier."]
      ],
      q: "What problem do they discuss?", ans: "A late train",
      wrong: [
        ["A lost ticket", "切符をなくした話は出てきません。"],
        ["A closed station", "駅が閉まっている話は出てきません。"]
      ],
      why: "2人は電車の遅れを話しています。", ja: "男性：電車がまた遅れています。／女性：ええ、昨日も10分遅れました。／男性：もっと早く出たほうがいいですね。" },
    { id: "listen:157", type: "conv", lv: 1,
      turns: [
        ["F", "Can you come to my birthday party on Saturday?"],
        ["M", "I'd love to. What time does it start?"],
        ["F", "At six, at my house."]
      ],
      q: "When does the party start?", ans: "At six o'clock",
      wrong: [
        ["At seven o'clock", "7時とは言っていません。6時です。"],
        ["On Sunday", "日曜日ではなく、土曜日の6時です。"]
      ],
      why: "女性は「6時」と言っています。", ja: "女性：土曜日の私の誕生日パーティーに来られますか。／男性：ぜひ。何時に始まりますか。／女性：6時に、私の家で。" },
    { id: "listen:158", type: "conv", lv: 1,
      turns: [
        ["M", "I'm looking for a gift for my mother."],
        ["F", "How about this scarf?"],
        ["M", "It's lovely. I'll take it."]
      ],
      q: "What will the man buy?", ans: "A scarf",
      wrong: [
        ["A bag", "かばんは出てきません。スカーフです。"],
        ["A book", "本は出てきません。スカーフです。"]
      ],
      why: "男性は「それをください」とスカーフを選んでいます。", ja: "男性：母への贈り物を探しています。／女性：このスカーフはいかがですか。／男性：すてきですね。それをください。" },
    { id: "listen:159", type: "conv", lv: 2,
      turns: [
        ["F", "I'm having trouble logging in to my account."],
        ["M", "Have you tried resetting your password?"],
        ["F", "Not yet. How do I do that?"],
        ["M", "Click the link on the login page."]
      ],
      q: "What does the man suggest?", ans: "Resetting a password",
      wrong: [
        ["Opening a new account", "新しく作るのではなく、パスワードの再設定を勧めています。"],
        ["Calling the bank", "銀行の話は出てきません。"]
      ],
      why: "男性は「パスワードの再設定」を勧めています。", ja: "女性：アカウントにログインできなくて困っています。／男性：パスワードの再設定は試しましたか。／女性：まだです。どうすればいいですか。／男性：ログインのページのリンクを押してください。" },
    { id: "listen:160", type: "conv", lv: 2,
      turns: [
        ["M", "Did you see last month's sales figures?"],
        ["F", "Yes. They're up fifteen percent."],
        ["M", "That's great news. The new ad worked."],
        ["F", "I'll tell the team."]
      ],
      q: "What are they discussing?", ans: "An increase in sales",
      wrong: [
        ["A drop in prices", "価格が下がった話は出てきません。売上の増加です。"],
        ["A new employee", "新入社員の話は出てきません。"]
      ],
      why: "売上が15%増えた話をしています。", ja: "男性：先月の売上の数字を見ましたか。／女性：はい。15%増えています。／男性：いい知らせですね。新しい広告が効きました。／女性：チームに伝えます。" },
    { id: "listen:161", type: "conv", lv: 2,
      turns: [
        ["F", "Could you recommend a good restaurant near the hotel?"],
        ["M", "There's an Italian place two blocks away."],
        ["F", "Is it expensive?"],
        ["M", "Not really, and the pasta is great."]
      ],
      q: "What does the man say about the restaurant?", ans: "It is not expensive",
      wrong: [
        ["It is far from the hotel", "遠いとは言っていません。2ブロック先です。"],
        ["It serves only seafood", "海鮮だけとは言っていません。パスタがおいしいと言っています。"]
      ],
      why: "「それほど高くない」と答えています。", ja: "女性：ホテルの近くのよいレストランを教えてもらえますか。／男性：2ブロック先にイタリア料理の店があります。／女性：高いですか。／男性：それほどでも。パスタがおいしいです。" },
    { id: "listen:162", type: "conv", lv: 2,
      turns: [
        ["M", "I have to leave early today."],
        ["F", "Is something wrong?"],
        ["M", "I have a dentist appointment at four."],
        ["F", "OK. I'll cover for you."]
      ],
      q: "Why does the man leave early?", ans: "He has a dentist appointment",
      wrong: [
        ["He feels sick", "体調不良とは言っていません。歯医者の予約です。"],
        ["He has a client meeting", "顧客との会議とは言っていません。歯医者の予約です。"]
      ],
      why: "理由は「4時に歯医者の予約がある」ことです。", ja: "男性：今日は早く帰らなければなりません。／女性：何かありましたか。／男性：4時に歯医者の予約があります。／女性：わかりました。代わりに対応します。" },
    { id: "listen:163", type: "conv", lv: 2,
      turns: [
        ["F", "Your order of printer paper has shipped."],
        ["M", "When will it arrive?"],
        ["F", "It should be there by Wednesday."],
        ["M", "Perfect. We need it for the presentation on Thursday."]
      ],
      q: "When will the paper arrive?", ans: "By Wednesday",
      wrong: [
        ["On Thursday", "木曜日は発表の日です。届くのは水曜日までです。"],
        ["Next week", "来週とは言っていません。水曜日までです。"]
      ],
      why: "女性は「水曜日までには届く」と言っています。", ja: "女性：プリンター用紙のご注文は発送されました。／男性：いつ届きますか。／女性：水曜日までには届くはずです。／男性：よかった。木曜の発表に必要です。" },
    { id: "listen:164", type: "conv", lv: 2,
      turns: [
        ["M", "I heard the cafeteria is closed for repairs."],
        ["F", "Yes, for a week. There's a food truck outside instead."],
        ["M", "That's convenient."]
      ],
      q: "What is available instead?", ans: "A food truck",
      wrong: [
        ["A new cafeteria", "新しい食堂ではなく、フードトラックです。"],
        ["A coffee shop", "喫茶店の話は出てきません。"]
      ],
      why: "「かわりに外にフードトラックがある」と言っています。", ja: "男性：食堂が修理で閉まっていると聞きました。／女性：はい、1週間です。かわりに外にフードトラックが来ています。／男性：それは便利ですね。" },
    { id: "listen:165", type: "conv", lv: 2,
      turns: [
        ["F", "Do you have this shirt in a larger size?"],
        ["M", "Let me check the back. What size do you need?"],
        ["F", "Large, please."],
        ["M", "Yes, here you go."]
      ],
      q: "What does the woman want?", ans: "A larger size",
      wrong: [
        ["A different color", "色を変えたいとは言っていません。サイズです。"],
        ["A refund", "返金の話は出てきません。サイズの話です。"]
      ],
      why: "女性は「大きいサイズ」を探しています。", ja: "女性：このシャツの大きいサイズはありますか。／男性：奥で確認します。何サイズが必要ですか。／女性：Lをお願いします。／男性：はい、こちらです。" },
    { id: "listen:166", type: "conv", lv: 2,
      turns: [
        ["M", "How was the training session?"],
        ["F", "Very useful. We learned a new filing system."],
        ["M", "Could you show me how it works?"],
        ["F", "Sure. I'll set up a time."]
      ],
      q: "What will the woman probably do?", ans: "Teach the man the new system",
      wrong: [
        ["Attend another training", "もう一度研修に出るとは言っていません。"],
        ["Buy new software", "ソフトを買う話は出てきません。"]
      ],
      why: "女性は男性に使い方を教える時間を決めると言っています。", ja: "男性：研修はどうでしたか。／女性：とても役に立ちました。新しい書類整理の方法を学びました。／男性：どう使うか教えてもらえますか。／女性：もちろん。時間を決めます。" },
    { id: "listen:167", type: "conv", lv: 2,
      turns: [
        ["F", "I'm calling to confirm my flight to Boston."],
        ["M", "Yes, it leaves at nine thirty tomorrow morning."],
        ["F", "Should I check in online?"],
        ["M", "That would be faster."]
      ],
      q: "What does the man recommend?", ans: "Checking in online",
      wrong: [
        ["Changing the flight", "便を変える話は出てきません。"],
        ["Calling again tomorrow", "明日もう一度電話する話は出てきません。"]
      ],
      why: "男性は「オンラインのほうが早い」と勧めています。", ja: "女性：ボストン行きの便の確認でお電話しました。／男性：はい、明日の朝9時30分に出発します。／女性：オンラインでチェックインしたほうがいいですか。／男性：そのほうが早いです。" },
    { id: "listen:168", type: "conv", lv: 2,
      turns: [
        ["M", "The projector in Room 4 isn't working."],
        ["F", "I'll send someone from IT right away."],
        ["M", "Thanks. The meeting starts in twenty minutes."]
      ],
      q: "What will the woman do?", ans: "Send someone to fix it",
      wrong: [
        ["Move the meeting", "会議を動かすとは言っていません。"],
        ["Buy a new projector", "新しく買う話は出てきません。"]
      ],
      why: "女性は「ITの人をすぐに行かせる」と言っています。", ja: "男性：4号室のプロジェクターが動きません。／女性：すぐにITの人を行かせます。／男性：ありがとう。会議は20分後に始まります。" },
    { id: "listen:169", type: "conv", lv: 2,
      turns: [
        ["F", "Would you like to join our book club?"],
        ["M", "What kind of books do you read?"],
        ["F", "Mostly business books."],
        ["M", "That sounds interesting."]
      ],
      q: "What kind of books does the club read?", ans: "Business books",
      wrong: [
        ["Novels", "小説とは言っていません。ビジネス書です。"],
        ["Travel guides", "旅行ガイドとは言っていません。ビジネス書です。"]
      ],
      why: "女性は「ほとんどビジネス書」と答えています。", ja: "女性：私たちの読書会に入りませんか。／男性：どんな本を読みますか。／女性：ほとんどビジネス書です。／男性：おもしろそうですね。" },
    { id: "listen:170", type: "conv", lv: 2,
      turns: [
        ["M", "I'm moving to a new apartment next week."],
        ["F", "Do you need help carrying things?"],
        ["M", "Yes, that would be great."],
        ["F", "I have a car. I can help on Saturday."]
      ],
      q: "How will the woman help?", ans: "By using her car to carry things",
      wrong: [
        ["By renting a truck", "トラックを借りるとは言っていません。自分の車です。"],
        ["By packing boxes", "箱詰めとは言っていません。荷物を運びます。"]
      ],
      why: "女性は「車があるので、土曜日に手伝える」と言っています。", ja: "男性：来週、新しい部屋に引っ越します。／女性：荷物を運ぶのを手伝いましょうか。／男性：はい、助かります。／女性：私は車があります。土曜日に手伝えます。" },
    { id: "listen:171", type: "conv", lv: 3,
      turns: [
        ["F", "The client's feedback on the draft was mixed."],
        ["M", "What did they dislike?"],
        ["F", "The layout. They want something simpler."],
        ["M", "I'll prepare a new version by Friday."]
      ],
      q: "What will the man do?", ans: "Make a revised design",
      wrong: [
        ["Meet the client", "顧客に会うとは言っていません。新しい版を用意します。"],
        ["Cancel the project", "中止とは言っていません。作り直します。"]
      ],
      why: "男性は「新しい版を用意する」と言っています。", ja: "女性：下書きへの顧客の反応は、評価が分かれました。／男性：何が気に入らなかったのですか。／女性：レイアウトです。もっと簡単なものを求めています。／男性：金曜日までに新しい版を用意します。" },
    { id: "listen:172", type: "conv", lv: 3,
      turns: [
        ["M", "Are you attending the trade show in Chicago?"],
        ["F", "I was planning to, but my budget request was denied."],
        ["M", "That's too bad. Maybe next year."]
      ],
      q: "Why won't the woman attend?", ans: "Her budget request was denied",
      wrong: [
        ["She has a scheduling conflict", "予定の重なりとは言っていません。予算が却下されたためです。"],
        ["She is moving to Chicago", "シカゴに引っ越すとは言っていません。"]
      ],
      why: "理由は「予算の申請が却下された」ことです。", ja: "男性：シカゴの見本市に行きますか。／女性：行くつもりでしたが、予算の申請が却下されました。／男性：残念です。来年はきっと。" },
    { id: "listen:173", type: "conv", lv: 3,
      turns: [
        ["F", "Our current supplier keeps raising prices."],
        ["M", "Have you looked into other options?"],
        ["F", "I got a quote from a new company yesterday."],
        ["M", "Let's compare the two next week."]
      ],
      q: "What will they do next week?", ans: "Compare two quotes",
      wrong: [
        ["Sign a contract", "契約を結ぶとは言っていません。比べます。"],
        ["Visit a factory", "工場に行く話は出てきません。"]
      ],
      why: "男性は「来週、2つを比べよう」と言っています。", ja: "女性：今の仕入先は、値上げを続けています。／男性：ほかの選択肢は調べましたか。／女性：昨日、新しい会社から見積もりをもらいました。／男性：来週、2つを比べましょう。" },
    { id: "listen:174", type: "conv", lv: 3,
      turns: [
        ["M", "I'm worried about the project timeline."],
        ["F", "We're two weeks behind because of the software problems."],
        ["M", "Can we add more people to the team?"],
        ["F", "Possibly, but training them would take time."]
      ],
      q: "What concern does the woman raise?", ans: "New members need training time",
      wrong: [
        ["The budget is too small", "予算が少ない話は出てきません。"],
        ["The software is too expensive", "ソフトが高い話は出てきません。"]
      ],
      why: "女性は「教えるのに時間がかかる」と心配しています。", ja: "男性：プロジェクトの日程が心配です。／女性：ソフトの問題で、2週間遅れています。／男性：チームに人を増やせませんか。／女性：可能性はありますが、教える時間がかかります。" },
    { id: "listen:175", type: "conv", lv: 3,
      turns: [
        ["F", "Did you read the email about the new parking rules?"],
        ["M", "Not yet. What changed?"],
        ["F", "Employees now need a permit."],
        ["M", "Where do I get one?"]
      ],
      q: "What does the man want to know?", ans: "Where to get a permit",
      wrong: [
        ["Where to park", "止める場所ではなく、許可証をどこでもらうかです。"],
        ["When the rules changed", "いつ変わったかは聞いていません。"]
      ],
      why: "男性は「どこで許可証をもらえるか」を聞いています。", ja: "女性：新しい駐車のルールのメールを読みましたか。／男性：まだです。何が変わりましたか。／女性：従業員は許可証が必要になりました。／男性：どこでもらえますか。" },
    { id: "listen:176", type: "conv", lv: 3,
      turns: [
        ["M", "The office will be closed on Monday for the holiday."],
        ["F", "Should we reschedule the client call?"],
        ["M", "Yes, let's move it to Tuesday morning."],
        ["F", "I'll send them a new invitation."]
      ],
      q: "What will the woman do?", ans: "Send a new invitation",
      wrong: [
        ["Call the client on Monday", "月曜日は休みで、電話は火曜日に動かします。"],
        ["Close the office", "事務所は祝日で休みになります。女性がすることではありません。"]
      ],
      why: "女性は「新しい招待を送る」と言っています。", ja: "男性：月曜日は祝日で、事務所は休みです。／女性：顧客との電話を日程変更すべきでしょうか。／男性：はい、火曜日の朝に動かしましょう。／女性：新しい招待を送ります。" },
    { id: "listen:177", type: "conv", lv: 3,
      turns: [
        ["F", "I can't find my access card."],
        ["M", "Did you check with security? They keep lost items."],
        ["F", "Good idea. Where is their office?"],
        ["M", "Next to the main entrance."]
      ],
      q: "What does the man suggest?", ans: "Asking the security office",
      wrong: [
        ["Buying a new card", "新しく買う話は出てきません。"],
        ["Calling the card company", "カード会社に電話する話は出てきません。"]
      ],
      why: "男性は「警備室に聞いてみて」と勧めています。", ja: "女性：入館カードが見つかりません。／男性：警備室には聞きましたか。落とし物を預かっています。／女性：いい考えですね。事務室はどこですか。／男性：正面入口のとなりです。" },
    { id: "listen:178", type: "conv", lv: 3,
      turns: [
        ["M", "Your presentation ran fifteen minutes over."],
        ["F", "I know. I had too many slides."],
        ["M", "Next time, focus on the key points."],
        ["F", "I'll cut half of them."]
      ],
      q: "What will the woman do next time?", ans: "Use fewer slides",
      wrong: [
        ["Speak more slowly", "ゆっくり話すとは言っていません。スライドを減らします。"],
        ["Start earlier", "早く始めるとは言っていません。スライドを減らします。"]
      ],
      why: "女性は「スライドを半分にする」と言っています。", ja: "男性：あなたの発表は、15分長引きました。／女性：わかっています。スライドが多すぎました。／男性：次は、要点にしぼりましょう。／女性：半分に減らします。" },
    { id: "listen:179", type: "conv", lv: 3,
      turns: [
        ["F", "The hotel says our rooms won't be ready until three."],
        ["M", "But our conference starts at two."],
        ["F", "We can leave our bags at the front desk."],
        ["M", "OK. Let's go straight to the conference."]
      ],
      q: "What will they do with their bags?", ans: "Leave them at the front desk",
      wrong: [
        ["Take them to the conference", "会議に持っていくとは言っていません。受付に預けます。"],
        ["Send them home", "家に送るとは言っていません。受付に預けます。"]
      ],
      why: "女性は「受付に預けられる」と言い、男性も同意しています。", ja: "女性：ホテルは、部屋は3時まで用意できないと言っています。／男性：でも、会議は2時に始まります。／女性：荷物は受付に預けられます。／男性：わかりました。そのまま会議に行きましょう。" },
    { id: "listen:180", type: "conv", lv: 3,
      turns: [
        ["M", "Could I get a refund for this blender?"],
        ["F", "Certainly. Was there a problem with it?"],
        ["M", "It stopped working after two days."],
        ["F", "I'm sorry. I'll process it now."]
      ],
      q: "Why does the man want a refund?", ans: "The blender stopped working",
      wrong: [
        ["It was too expensive", "高いとは言っていません。動かなくなったためです。"],
        ["It was the wrong color", "色が違うとは言っていません。動かなくなったためです。"]
      ],
      why: "理由は「2日で動かなくなった」ことです。", ja: "男性：このミキサーを返金してもらえますか。／女性：かしこまりました。何か問題がありましたか。／男性：2日で動かなくなりました。／女性：申し訳ありません。すぐに手続きします。" },
    { id: "listen:181", type: "conv", lv: 3,
      turns: [
        ["F", "I heard Tom is leaving the company."],
        ["M", "Yes, he got a job offer from a competitor."],
        ["F", "We'll need to hire someone soon."],
        ["M", "I'll talk to HR this afternoon."]
      ],
      q: "Why is Tom leaving?", ans: "He got a job offer",
      wrong: [
        ["He is retiring", "定年退職とは言っていません。他社から話をもらいました。"],
        ["He is moving abroad", "海外に引っ越すとは言っていません。"]
      ],
      why: "男性は「競合他社から採用の話をもらった」と言っています。", ja: "女性：Tom が会社を辞めると聞きました。／男性：はい、競合他社から採用の話をもらいました。／女性：すぐに人を雇う必要がありますね。／男性：今日の午後、人事部に話します。" },
    { id: "listen:182", type: "conv", lv: 3,
      turns: [
        ["M", "The new software update is causing some errors."],
        ["F", "Which department reported it?"],
        ["M", "Accounting. They can't open the monthly files."],
        ["F", "I'll contact the vendor."]
      ],
      q: "Who reported the problem?", ans: "The accounting department",
      wrong: [
        ["The vendor", "業者はこれから連絡する相手です。報告したのは経理部です。"],
        ["The IT department", "IT部とは言っていません。経理部です。"]
      ],
      why: "男性は「経理部です」と答えています。", ja: "男性：新しいソフトの更新で、エラーが出ています。／女性：どの部署が報告しましたか。／男性：経理部です。月次のファイルが開けません。／女性：業者に連絡します。" },
    { id: "listen:183", type: "conv", lv: 3,
      turns: [
        ["F", "We need to find a larger venue for the seminar."],
        ["M", "More people registered than we expected."],
        ["F", "How many?"],
        ["M", "Over three hundred."]
      ],
      q: "Why does the woman want a larger venue?", ans: "More people registered than expected",
      wrong: [
        ["The old venue is closed", "会場が閉まっているとは言っていません。"],
        ["The seminar is longer", "セミナーが長いとは言っていません。登録者が多いためです。"]
      ],
      why: "理由は「予想より多くの人が登録した」ことです。", ja: "女性：セミナーのために、もっと広い会場を探す必要があります。／男性：予想より多くの人が登録しました。／女性：何人ですか。／男性：300人以上です。" },
    { id: "listen:184", type: "conv", lv: 3,
      turns: [
        ["M", "Have you finished the quarterly report?"],
        ["F", "Almost. I'm waiting for the data from the Seoul branch."],
        ["M", "When do you expect it?"],
        ["F", "They promised it by noon."]
      ],
      q: "What is the woman waiting for?", ans: "Data from a branch",
      wrong: [
        ["Approval from her manager", "上司の承認とは言っていません。支店のデータです。"],
        ["A reply from a client", "顧客の返事とは言っていません。支店のデータです。"]
      ],
      why: "女性は「ソウル支店のデータを待っている」と言っています。", ja: "男性：四半期報告書は終わりましたか。／女性：もう少しです。ソウル支店のデータを待っています。／男性：いつ来そうですか。／女性：正午までに送ると約束しています。" },
    { id: "listen:185", type: "conv", lv: 3,
      turns: [
        ["F", "Our flight was canceled because of the storm."],
        ["M", "Can we get on a later one?"],
        ["F", "The airline put us on tomorrow's flight."],
        ["M", "Then we should find a hotel for tonight."]
      ],
      q: "What do they need to do?", ans: "Find a hotel",
      wrong: [
        ["Buy new tickets", "新しく買うとは言っていません。明日の便に振りかえ済みです。"],
        ["Go home by train", "電車で帰る話は出てきません。ホテルを探します。"]
      ],
      why: "男性は「今夜のホテルを探そう」と言っています。", ja: "女性：嵐のため、私たちの便が欠航になりました。／男性：もっとあとの便に乗れますか。／女性：航空会社が、明日の便に振りかえてくれました。／男性：それなら、今夜のホテルを探さないといけませんね。" },
    { id: "listen:186", type: "conv", lv: 4,
      turns: [
        ["F", "I see the client rejected our proposal again."],
        ["M", "They said the price was too high."],
        ["F", "Maybe we could offer a smaller package."],
        ["M", "That might work. Let me check the costs."]
      ],
      q: "What does the woman suggest?", ans: "Offering a smaller package",
      wrong: [
        ["Raising the price", "価格が高すぎると断られたので、上げる話ではありません。"],
        ["Dropping the client", "顧客をあきらめるとは言っていません。"]
      ],
      why: "女性は「小さなパッケージを提案する」ことを勧めています。", ja: "女性：顧客がまた私たちの提案を断ってきましたね。／男性：価格が高すぎると言っていました。／女性：もっと小さなパッケージを提案してはどうでしょう。／男性：うまくいくかもしれません。費用を確認します。" },
    { id: "listen:187", type: "conv", lv: 4,
      turns: [
        ["M", "I'd like to extend my stay by two nights."],
        ["F", "Let me check availability."],
        ["M", "My meeting was postponed."],
        ["F", "I can keep you in the same room, but the rate is higher."]
      ],
      q: "Why does the man want to extend his stay?", ans: "His meeting was postponed",
      wrong: [
        ["He likes the hotel", "気に入ったとは言っていません。会議の延期です。"],
        ["He is on vacation", "休暇とは言っていません。会議の延期です。"]
      ],
      why: "理由は「会議が延期された」ことです。", ja: "男性：滞在を2泊延ばしたいのですが。／女性：空きを確認します。／男性：会議が延期になったのです。／女性：同じ部屋にできますが、料金は高くなります。" },
    { id: "listen:188", type: "conv", lv: 4,
      turns: [
        ["F", "Do you think we should hire a consultant?"],
        ["M", "It's expensive, and our team already has the skills."],
        ["F", "True. Maybe some training would be enough."],
        ["M", "Let's ask for a training proposal."]
      ],
      q: "What does the man imply about hiring a consultant?", ans: "It may be unnecessary",
      wrong: [
        ["It would save money", "費用が高いと言っています。節約になるとは言っていません。"],
        ["It is required", "必須とは言っていません。必要ないかもしれないと言っています。"]
      ],
      why: "「高く、技能もある」から、必要ないかもしれないと考えています。", ja: "女性：コンサルタントを雇うべきだと思いますか。／男性：費用が高いですし、チームにはもう技能があります。／女性：たしかに。研修で十分かもしれません。／男性：研修の提案書をもらいましょう。" },
    { id: "listen:189", type: "conv", lv: 4,
      turns: [
        ["M", "I noticed the invoice total doesn't match our order."],
        ["F", "Let me look. Oh, we were charged for ten units instead of eight."],
        ["M", "Can you correct it?"],
        ["F", "I'll send a corrected invoice today."]
      ],
      q: "What was the problem with the invoice?", ans: "The quantity was wrong",
      wrong: [
        ["The date was wrong", "日付が違うとは言っていません。個数が違います。"],
        ["The address was wrong", "住所が違うとは言っていません。個数が違います。"]
      ],
      why: "8個のところ、10個分が請求されていました。", ja: "男性：請求書の合計が、注文と合っていません。／女性：確認します。あ、8個ではなく10個分が請求されています。／男性：直してもらえますか。／女性：今日、訂正した請求書を送ります。" },
    { id: "listen:190", type: "conv", lv: 4,
      turns: [
        ["F", "Why is the line at the cafeteria so long today?"],
        ["M", "The other cafeteria is being renovated."],
        ["F", "I'd better bring my lunch tomorrow."]
      ],
      q: "What does the woman plan to do?", ans: "Bring her own lunch",
      wrong: [
        ["Eat at another cafeteria", "もう1つの食堂は改装中です。"],
        ["Skip lunch", "昼食を抜くとは言っていません。弁当を持ってきます。"]
      ],
      why: "女性は「弁当を持ってくる」ことにしています。", ja: "女性：今日は食堂の列がなぜこんなに長いのですか。／男性：もう1つの食堂が改装中なのです。／女性：明日は弁当を持ってきたほうがよさそうですね。" },
    { id: "listen:191", type: "conv", lv: 4,
      turns: [
        ["M", "Are the new safety guidelines mandatory?"],
        ["F", "Yes, and everyone must complete the online course by the end of the month."],
        ["M", "Is there a test at the end?"],
        ["F", "Yes, you need at least eighty percent."]
      ],
      q: "What is required to pass the test?", ans: "At least eighty percent",
      wrong: [
        ["Attendance at a seminar", "セミナーへの出席とは言っていません。80%以上です。"],
        ["A signed form", "署名した用紙とは言っていません。80%以上です。"]
      ],
      why: "女性は「80%以上が必要」と言っています。", ja: "男性：新しい安全の指針は必須ですか。／女性：はい、全員が月末までにオンライン講座を終える必要があります。／男性：最後にテストはありますか。／女性：はい、80%以上が必要です。" },
    { id: "listen:192", type: "conv", lv: 4,
      turns: [
        ["F", "I'm thinking of applying for the manager position."],
        ["M", "You'd be great, but the deadline is tomorrow."],
        ["F", "Then I'd better update my resume tonight."]
      ],
      q: "What will the woman probably do tonight?", ans: "Update her resume",
      wrong: [
        ["Talk to the manager", "部長に話すとは言っていません。履歴書を更新します。"],
        ["Interview applicants", "応募者を面接するのではなく、自分が応募します。"]
      ],
      why: "女性は「今夜、履歴書を更新する」と言っています。", ja: "女性：管理職の募集に応募しようか考えています。／男性：向いていると思いますが、締め切りは明日です。／女性：それなら、今夜、履歴書を更新したほうがいいですね。" },
    { id: "listen:193", type: "conv", lv: 4,
      turns: [
        ["M", "The shipment includes only half the items."],
        ["F", "I checked with the warehouse. The rest is on backorder."],
        ["M", "How long will that take?"],
        ["F", "About two weeks."]
      ],
      q: "Why was only half of the shipment sent?", ans: "The other items are on backorder",
      wrong: [
        ["The warehouse closed", "倉庫が閉まったとは言っていません。入荷待ちです。"],
        ["Half were damaged", "破損したとは言っていません。入荷待ちです。"]
      ],
      why: "残りの品物が入荷待ちだからです。", ja: "男性：荷物には、品物が半分しか入っていません。／女性：倉庫に確認しました。残りは入荷待ちです。／男性：どれくらいかかりますか。／女性：2週間ほどです。" },
    { id: "listen:194", type: "conv", lv: 4,
      turns: [
        ["F", "The conference call is at eight tonight."],
        ["M", "That's late. Isn't the Tokyo team in a different time zone?"],
        ["F", "Yes, it's morning for them."]
      ],
      q: "Why is the call scheduled late?", ans: "Because of a time difference",
      wrong: [
        ["The manager is busy", "部長が忙しいとは言っていません。時差のためです。"],
        ["The office closes early", "事務所が早く閉まるとは言っていません。時差のためです。"]
      ],
      why: "東京のチームは朝なので、時差が理由です。", ja: "女性：電話会議は今夜8時です。／男性：遅いですね。東京のチームは時差があるのでは。／女性：はい、向こうは朝です。" },
    { id: "listen:195", type: "conv", lv: 4,
      turns: [
        ["M", "We've received several complaints about the new policy."],
        ["F", "What are they saying?"],
        ["M", "That the approval process takes too long."],
        ["F", "Let's review the steps and simplify them."]
      ],
      q: "What do they plan to do?", ans: "Simplify the approval process",
      wrong: [
        ["Cancel the policy", "方針をやめるとは言っていません。手順を簡単にします。"],
        ["Hire more staff", "人を増やすとは言っていません。手順を簡単にします。"]
      ],
      why: "女性は「手順を見直して簡単にする」と言っています。", ja: "男性：新しい方針について、いくつか苦情が来ています。／女性：何と言っているのですか。／男性：承認の手続きに時間がかかりすぎる、と。／女性：手順を見直して、簡単にしましょう。" },
    { id: "listen:196", type: "conv", lv: 4,
      turns: [
        ["F", "I thought you were attending the workshop."],
        ["M", "I was, but I was asked to cover the front desk."],
        ["F", "That's a shame. It's a useful session."],
        ["M", "I'll borrow your notes."]
      ],
      q: "Why isn't the man at the workshop?", ans: "He was asked to cover another job",
      wrong: [
        ["He wasn't invited", "招待されなかったとは言っていません。受付の代わりを頼まれました。"],
        ["He is on vacation", "休暇とは言っていません。受付の代わりを頼まれました。"]
      ],
      why: "「受付の代わりを頼まれた」ためです。", ja: "女性：研修会に出ると思っていました。／男性：そのつもりでしたが、受付の代わりを頼まれました。／女性：残念ですね。役に立つ内容ですよ。／男性：あなたのメモを借りますね。" },
    { id: "listen:197", type: "conv", lv: 4,
      turns: [
        ["M", "Our competitor just launched a similar product."],
        ["F", "At a lower price?"],
        ["M", "About ten percent lower."],
        ["F", "We should talk to marketing about our response."]
      ],
      q: "What is the woman worried about?", ans: "Competition on price",
      wrong: [
        ["A product defect", "欠陥の話は出てきません。価格の競争です。"],
        ["A shortage of staff", "人手不足の話は出てきません。価格の競争です。"]
      ],
      why: "競合が約10%安い価格で出したことを心配しています。", ja: "男性：競合他社が、似た製品を発売したところです。／女性：もっと安い値段でですか。／男性：約10%安いです。／女性：対応について、マーケティング部と話すべきですね。" },
    { id: "listen:198", type: "conv", lv: 4,
      turns: [
        ["F", "Is the budget for the event approved?"],
        ["M", "Mostly. They cut the catering costs."],
        ["F", "Then we'll need a simpler menu."]
      ],
      q: "What will change because of the budget?", ans: "The menu",
      wrong: [
        ["The venue", "会場の変更は出てきません。メニューです。"],
        ["The date", "日付の変更は出てきません。メニューです。"]
      ],
      why: "ケータリング費が削られたので、メニューを簡単にします。", ja: "女性：イベントの予算は承認されましたか。／男性：ほぼ。ケータリング費が削られました。／女性：それなら、もっと簡単なメニューにする必要がありますね。" },
    { id: "listen:199", type: "conv", lv: 4,
      turns: [
        ["M", "Which route should we take to the client's office?"],
        ["F", "The highway is faster, but there's construction."],
        ["M", "Then let's take the main road."]
      ],
      q: "Why won't they take the highway?", ans: "There is construction",
      wrong: [
        ["It is too far", "遠いとは言っていません。工事中です。"],
        ["It costs money", "料金の話は出てきません。工事中です。"]
      ],
      why: "理由は「高速道路が工事中」であることです。", ja: "男性：顧客の事務所へは、どの道で行きましょうか。／女性：高速道路のほうが早いですが、工事中です。／男性：それなら、幹線道路で行きましょう。" },
    { id: "listen:200", type: "conv", lv: 4,
      turns: [
        ["F", "Could you review my draft before I send it?"],
        ["M", "Sure, but I'm busy until noon."],
        ["F", "That's fine. The deadline isn't until five."]
      ],
      q: "When will the man probably review the draft?", ans: "After noon",
      wrong: [
        ["Before ten", "10時前とは言っていません。正午まで忙しいです。"],
        ["Tomorrow", "明日とは言っていません。締め切りは今日の5時です。"]
      ],
      why: "正午まで忙しいので、正午すぎに見ると考えられます。", ja: "女性：送る前に、私の下書きを見てもらえますか。／男性：いいですよ、ただ正午まで忙しいです。／女性：大丈夫です。締め切りは5時です。" }
  ]
};
