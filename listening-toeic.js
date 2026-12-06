// TOEICリスニングデータ（v1.8）。オリジナル問題で、TOEIC公式の問題ではありません。レベルは目安です。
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
      why: "男性は「マイルを追加で付ける」と申し出ています。", ja: "女性：すみません、窓側の席を予約しましたが、通路側の席です。／男性：確認します。あいにく満席で、席を移せません。／女性：それは残念です。／男性：ご不便のおわびに、マイルを追加でお付けできます。" }
  ]
};
