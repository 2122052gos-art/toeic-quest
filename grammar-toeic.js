// TOEIC文法データ（Part5形式・オリジナル問題）
// 並び順: [分野ID, 英文(空欄は ____ ), 正解, [まちがいの選択肢3つ], 解説]
// ※ 並び順を変えると学習記録とずれるため、問題を足すときは必ず「最後」に追加してください。
window.GRAMMAR = {
  id: 'grammar',
  name: '文法',
  categories: [
    { id: 'pos',  name: '品詞' },
    { id: 'verb', name: '動詞の形' },
    { id: 'prep', name: '前置詞・接続詞' },
    { id: 'pron', name: '代名詞・関係詞' }
  ],
  questions: [
    // ---------- 品詞（名詞・形容詞・副詞などの使い分け） ----------
    ['pos', "The company's ____ growth surprised many analysts.", 'rapid', ['rapidly', 'rapidity', 'rapids'], '名詞 growth(成長)を説明するので、形容詞 rapid(急速な)が入ります。'],
    ['pos', 'Ms. Tanaka handled the complaint ____.', 'professionally', ['professional', 'profession', 'professionalism'], '「対応した」という動詞を説明するので、副詞 professionally(プロらしく)です。'],
    ['pos', 'The ____ of the new building will take two years.', 'construction', ['construct', 'constructive', 'constructively'], 'The のあとで主語になる名詞が必要なので、construction(建設)です。'],
    ['pos', 'Mr. Park is ____ responsible for the budget.', 'directly', ['direct', 'directness', 'directing'], '形容詞 responsible を説明するのは副詞。directly responsible(直接責任がある)です。'],
    ['pos', 'We were pleased with the ____ of the new software.', 'performance', ['perform', 'performer', 'performed'], 'the のあと、of の前なので名詞。performance(性能)が入ります。'],
    ['pos', 'The hotel offers ____ priced rooms to business travelers.', 'reasonably', ['reasonable', 'reasonableness', 'reason'], '「priced(値段がついた)」を説明するのは副詞。reasonably priced(手ごろな価格の)です。'],
    ['pos', 'Her ____ to the project was recognized by the board.', 'contribution', ['contribute', 'contributes', 'contributory'], 'Her(彼女の)のあとには名詞が来ます。contribution(貢献)です。'],
    ['pos', 'The new policy will be ____ for all employees.', 'beneficial', ['benefit', 'beneficially', 'benefiting'], 'be動詞のあとで「どんな状態か」を表すので形容詞。beneficial(有益な)です。'],
    ['pos', 'Sales increased ____ during the holiday season.', 'significantly', ['significant', 'significance', 'signify'], '動詞 increased(増えた)を説明するので副詞。significantly(大幅に)です。'],
    ['pos', 'The manager gave a ____ explanation of the new process.', 'clear', ['clearly', 'clarity', 'clarify'], '名詞 explanation の前には形容詞。clear(分かりやすい)です。'],
    ['pos', 'It is ____ that the shipment will arrive on time.', 'likely', ['likelihood', 'likeness', 'liken'], 'It is ___ that ... の形で「〜しそうだ」。形容詞 likely を使います。'],
    ['pos', 'Ms. Rossi is a ____ employee who always meets deadlines.', 'reliable', ['rely', 'reliably', 'reliability'], '名詞 employee の前には形容詞。reliable(信頼できる)です。'],
    ['pos', 'The restaurant is ____ popular among tourists.', 'extremely', ['extreme', 'extremity', 'extremes'], '形容詞 popular を強めるのは副詞。extremely popular(とても人気)です。'],
    ['pos', 'Please read the ____ carefully before signing the contract.', 'instructions', ['instruct', 'instructive', 'instructively'], 'the のあとで read の目的語になる名詞が必要。instructions(説明書き)です。'],
    ['pos', 'We ask for your ____ in completing the survey.', 'cooperation', ['cooperate', 'cooperative', 'cooperatively'], 'your(あなたの)のあとは名詞。cooperation(協力)です。'],

    // ---------- 動詞の形（時制・受け身・to不定詞など） ----------
    ['verb', 'The report must be ____ by Friday.', 'submitted', ['submit', 'submitting', 'to submit'], 'must be のあとは「〜される」の形(過去分詞)。submitted(提出される)です。'],
    ['verb', 'All employees are required ____ the safety training.', 'to complete', ['complete', 'completing', 'completed'], 'be required to ～ で「〜することを求められる」。to complete です。'],
    ['verb', 'Ms. Kim ____ the sales team since 2020.', 'has led', ['leads', 'led', 'is leading'], '「2020年から今まで」を表す since には現在完了(has + 過去分詞)を使います。'],
    ['verb', 'If the shipment ____ on time, we will begin production.', 'arrives', ['will arrive', 'arrived', 'arriving'], 'if の中は未来のことでも現在形を使います。arrives が正解です。'],
    ['verb', 'The meeting was ____ because of the storm.', 'canceled', ['cancel', 'canceling', 'cancels'], 'was のあとは「〜された」(受け身)なので過去分詞 canceled です。'],
    ['verb', 'We are looking forward to ____ you at the conference.', 'seeing', ['see', 'saw', 'seen'], 'look forward to の to は前置詞なので、あとは -ing の形。seeing です。'],
    ['verb', 'The manager suggested that the deadline ____ extended.', 'be', ['is', 'was', 'will be'], 'suggest(提案する)のあとの that の中は、動詞の原形を使います。be です。'],
    ['verb', 'By the time the guests arrive, the staff ____ the room.', 'will have prepared', ['will prepare', 'prepared', 'is preparing'], '「〜するまでには(すでに)終わっている」は未来完了。will have prepared です。'],
    ['verb', 'The new printer, ____ last month, is already broken.', 'purchased', ['purchase', 'purchasing', 'purchases'], '「買われたプリンター」と後ろから説明する形で、過去分詞 purchased を使います。'],
    ['verb', 'Mr. Lee ____ his presentation when the projector stopped working.', 'was giving', ['gives', 'has given', 'will give'], '「〜している最中に別のことが起きた」は過去進行形(was + -ing)です。'],
    ['verb', 'Please remember ____ the lights before you leave.', 'to turn off', ['turn off', 'turning off', 'turned off'], 'remember to ～ は「忘れずに〜する」。これからすることなので to turn off です。'],
    ['verb', 'The tickets ____ online since last week.', 'have been sold', ['are sold', 'sold', 'were selling'], '「先週から今まで」なので現在完了。チケットは売られる側なので have been sold です。'],
    ['verb', 'Had we known about the delay, we ____ a different supplier.', 'would have chosen', ['would choose', 'chose', 'will choose'], '過去の事実と反対の仮定(もし知っていたら)は would have + 過去分詞です。'],
    ['verb', 'Our office ____ closed next Monday for the holiday.', 'will be', ['was', 'has been', 'had been'], 'next Monday(来週の月曜日)は未来のことなので will be です。'],
    ['verb', 'Visitors are not allowed ____ photographs inside the museum.', 'to take', ['take', 'taking', 'took'], 'be allowed to ～ で「〜することを許される」。to take です。'],

    // ---------- 前置詞・接続詞 ----------
    ['prep', 'The meeting will be held ____ 10 a.m. on Tuesday.', 'at', ['in', 'on', 'by'], '「何時に」と時刻を言うときは at を使います。'],
    ['prep', 'Please submit your application ____ May 31.', 'by', ['until', 'during', 'since'], '「〜までに(期限)」は by。until は「〜までずっと」です。'],
    ['prep', '____ the heavy rain, the event was a success.', 'Despite', ['Because of', 'Although', 'Since'], 'あとが名詞(the heavy rain)なので前置詞 Despite(〜にもかかわらず)です。Although は文が続くときに使います。'],
    ['prep', '____ the budget was reduced, we completed the project.', 'Although', ['Despite', 'However', 'Because of'], 'あとが文(the budget was reduced)なので接続詞 Although(〜だが)です。'],
    ['prep', 'The store will remain open ____ 9 p.m.', 'until', ['by', 'during', 'within'], '「9時までずっと開いている」と状態が続くので until です。'],
    ['prep', 'She has worked here ____ five years.', 'for', ['since', 'during', 'while'], '期間の長さ(5年間)を言うときは for。since は始まりの時点に使います。'],
    ['prep', 'The package will arrive ____ three days.', 'within', ['during', 'while', 'since'], '「3日以内に」は within です。'],
    ['prep', 'Employees must wear helmets ____ they are on the construction site.', 'while', ['during', 'despite', 'among'], 'あとが文(they are ...)なので接続詞 while(〜の間)です。during は名詞が続きます。'],
    ['prep', 'The CEO will speak ____ the conference.', 'during', ['while', 'for', 'since'], 'the conference は名詞なので前置詞 during(〜の間に)です。'],
    ['prep', 'We will cancel the tour ____ fewer than ten people sign up.', 'if', ['unless', 'although', 'so that'], '「10人未満なら中止」という条件なので if です。unless だと意味が逆になります。'],
    ['prep', 'The new branch is located ____ the bank and the post office.', 'between', ['among', 'during', 'across'], '2つのものの間は between です。'],
    ['prep', '____ the new system was installed, productivity has improved.', 'Since', ['During', 'Despite', 'Because of'], '「〜してから今まで」は Since + 文 と現在完了を組み合わせます。'],
    ['prep', 'You can pay ____ by credit card or in cash.', 'either', ['both', 'neither', 'whether'], 'either A or B で「AかBのどちらか」。either が入ります。'],
    ['prep', 'Tickets are available ____ the box office or online.', 'at', ['of', 'to', 'among'], '場所(窓口)を表すので at です。'],
    ['prep', 'She was promoted ____ her excellent sales record.', 'because of', ['because', 'although', 'in case'], 'あとが名詞(her excellent sales record)なので because of(〜のために)です。'],

    // ---------- 代名詞・関係詞 ----------
    ['pron', 'Ms. Chen asked ____ assistant to prepare the report.', 'her', ['she', 'hers', 'herself'], '名詞 assistant の前なので「彼女の」を表す her です。'],
    ['pron', 'The woman ____ car was stolen called the police.', 'whose', ['who', 'whom', 'which'], '「その人の車」という持ち主の関係を表すので whose です。'],
    ['pron', 'The office ____ I work is on the fifth floor.', 'where', ['which', 'who', 'whose'], '場所(office)を説明し、あとに文(I work)が続くので where です。'],
    ['pron', 'This is the report ____ the director requested.', 'which', ['who', 'whose', 'where'], '物(report)を説明するので which です。人には who を使います。'],
    ['pron', 'Mr. Ito repaired the machine by ____.', 'himself', ['him', 'his', 'he'], '「自分自身で」は by himself です。'],
    ['pron', '____ who wish to attend should register by Friday.', 'Those', ['These', 'Them', 'Whose'], '「〜する人々」は Those who ～ です。'],
    ['pron', 'Please let ____ know if you need any help.', 'us', ['we', 'our', 'ours'], 'let のあとは「〜に」にあたる形(目的格)。us です。'],
    ['pron', 'Each of the employees ____ a security badge.', 'receives', ['receive', 'receiving', 'have received'], 'Each of ～ は「1人1人」なので単数扱い。動詞に s が付いて receives です。'],
    ['pron', 'Both the manager and the assistant ____ attended the seminar.', 'have', ['has', 'having', 'is'], 'Both A and B は複数扱い。have attended です。'],
    ['pron', 'The company is proud of ____ achievements.', 'its', ['it', "it's", 'itself'], '「その会社の」を表す所有の形は its です。it\'s は it is の短縮形です。'],
    ['pron', 'There are two candidates, and ____ has strong experience.', 'each', ['both', 'all', 'other'], '動詞が has(単数)なので、「それぞれが」を表す each です。'],
    ['pron', 'We offer many services, ____ are free of charge.', 'some of which', ['some of them', 'some which', 'some whom'], '文を2つつなぐには関係詞が必要。some of which(そのうちいくつかは)です。'],
    ['pron', 'The documents ____ are on the desk need to be signed.', 'which', ['who', 'whose', 'what'], '物(documents)を説明するので which です。'],
    ['pron', 'We have not decided ____ to hold the event.', 'where', ['what', 'who', 'whose'], '「どこで開くか」を表すので where to ～ です。'],
    ['pron', 'Anyone ____ wants to join the team should contact Mr. Ito.', 'who', ['whom', 'which', 'whose'], '人(Anyone)を説明し、あとの動詞 wants の主語になるので who です。']
  ]
};
