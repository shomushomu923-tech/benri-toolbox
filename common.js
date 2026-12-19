// べんりツール箱 共通スクリプト（ⓘ説明・使い方ダイアログ・関連ツール・お気に入り・入力の保存）
(function(){
  // ツール一覧（新しいツールを作ったらここに1行足す）
  // [ファイル, 名前, 説明, カテゴリ(money=お金 univ=大学 date=日付・時間 moji=文字 health=健康 other=その他、空白で複数), 検索用のよみがな・言いかえ]
  const TOOLS=[
    ['moji-count.html','文字数カウント','レポート・ES・SNSの文字数をすぐ確認','moji univ','もじすう もじかうんと れぽーと es 原稿用紙 げんこうようし 字数'],
    ['gpa.html','GPA・単位計算','成績と単位数からGPAと残り単位を計算','univ','じーぴーえー 単位 たんい 成績 せいせき 大学'],
    ['warikan.html','割り勘計算・立て替え精算','傾斜割り勘OK、だれがだれにいくら払うかも','money','わりかん 飲み会 のみかい 精算 せいさん 立て替え'],
    ['nissu.html','日数計算','〇日後・期間・締め切りカウントダウン一覧','date univ','にっすう 何日後 なんにちご 締め切り しめきり カウントダウン 期間'],
    ['shohizei.html','消費税計算','税込⇔税抜、10%と8%がまざってもOK','money','しょうひぜい 税込 ぜいこみ 税抜 ぜいぬき 10% 8%'],
    ['nenrei.html','年齢・干支計算','満年齢・数え年・干支・和暦・入学年','date','ねんれい 年齢 えと 干支 何歳 なんさい 誕生日'],
    ['password.html','パスワード生成','ランダム・覚えやすい単語つなぎ・強さチェック','other','ぱすわーど pass 暗証'],
    ['nenshu-kabe.html','バイト年収計算・年収の壁','178万・136万・130万の壁まであといくら？毎月の記録とグラフも','money','ねんしゅう かべ 壁 103万 扶養 ふよう バイト'],
    ['zenkaku.html','全角⇔半角 変換','英数字・記号・カタカナをまとめて変換','moji','ぜんかく はんかく 全角 半角 変換'],
    ['qr.html','QRコード作成','URL・Wi-Fi・連絡先のQRコード、色も変えられる','other','きゅーあーる qrコード wi-fi wifi'],
    ['jikyu-gekkyu.html','時給⇔月給換算','時給から月給・年収、月給から時給を計算','money','じきゅう げっきゅう 年収 給料 きゅうりょう'],
    ['kinmu-jikan.html','勤務時間計算','実働時間と給料・1か月のシフトから月給','money date','きんむじかん シフト 給料 きゅうりょう 深夜 残業 バイト'],
    ['bmi.html','BMI・適正体重計算','身長と体重からBMI・肥満度・適正体重','health','びーえむあい 体重 たいじゅう 身長 しんちょう ダイエット 肥満'],
    ['heikin.html','平均点・合計の計算','合計・平均・偏差値、目標平均まであと何点','univ','へいきん 平均点 偏差値 へんさち テスト 合計'],
    ['tani-henkan.html','単位変換','cm・インチ・kg・ポンド・℃・℉・坪・畳を一度に変換','other','たんいへんかん インチ センチ ポンド 坪 つぼ 畳'],
    ['romaji.html','ローマ字変換（名前）','パスポートと同じヘボン式、SATO・SATOHもわかる','moji','ろーまじ パスポート ヘボン式 へぼん 名前 なまえ'],
    ['chusen.html','ランダム抽選・くじ引き','名前を入れて当選者・順番・グループ分け','other','ちゅうせん くじ 抽選 ランダム グループ分け 順番'],
    ['timer.html','ストップウォッチ・タイマー','ラップ計測、アラーム音つきタイマー、ポモドーロと今日の勉強時間','date univ','たいまー すとっぷうぉっち ポモドーロ 勉強時間 べんきょう 砂時計 すなどけい オイル時計 おいるどけい'],
    ['wareki.html','西暦⇔和暦 変換・早見表','令和・平成・昭和を変換、干支と年齢の一覧も','date','われき 和暦 西暦 せいれき 令和 平成 昭和'],
    ['waribiki.html','割引計算','〇%オフ・〇割引・2点目半額、税込の値段も','money','わりびき 割引 オフ off セール 半額'],
    ['chokin.html','貯金シミュレーション','毎月いくら貯めればいつ届く？期限からの逆算・利息・グラフも','money','ちょきん 貯金 貯める ためる 積立 つみたて 目標 nisa 利息'],
    ['bunkatsu.html','分割払い・リボ払いの手数料計算','毎月いくら？手数料の合計は？リボと分割も比べられる','money','ぶんかつ 分割払い りぼ リボ払い 手数料 てすうりょう クレジットカード クレカ 実質年率 ローン'],
    ['suimin.html','睡眠サイクル計算','90分周期で、すっきり起きられる時刻と何時に寝ればいいか','date health','すいみん 睡眠 ねる 寝る 起きる おきる 90分 さいくる 何時に寝る 目覚まし アラーム 仮眠 昼寝'],
    ['benkyo-keikaku.html','試験日までの勉強計画','残り日数から1日何ページ・何問？毎日の予定表も','univ date','べんきょうけいかく 勉強計画 勉強 スケジュール 試験 しけん テスト 資格 ノルマ 逆算 ぎゃくさん 問題集 ページ'],
    ['tedori.html','手取り計算','月給・年収から税金と社会保険料を引いた手取りはいくら？','money','てどり 手取り 額面 がくめん 月給 年収 給料 給与 税金 ぜいきん 社会保険料 所得税 住民税 新社会人 初任給'],
    ['denki.html','電気代計算','家電のW数と使う時間から1日・1か月・1年の電気代、早見表も','money','でんきだい 電気代 電気料金 でんき 家電 エアコン ドライヤー こたつ 電子レンジ ワット w kwh 節約 せつやく 一人暮らし'],
    ['jisa.html','時差計算・世界時計','日本時間⇔海外の時間、サマータイム対応、会議の時間合わせ表も','date','じさ 時差 世界時計 せかいどけい 海外 かいがい 日本時間 現地時間 げんちじかん サマータイム 夏時間 留学 りゅうがく 海外旅行 ニューヨーク ロンドン 会議'],
    ['seikei.html','文字の整形','改行・空白の削除、文字の置きかえ、PDFからコピーした文のつなぎ直し','moji univ','もじのせいけい 整形 せいけい 改行 かいぎょう 削除 空白 くうはく スペース 置換 ちかん 置き換え おきかえ pdf コピー つなぐ 句読点 レポート es'],
    ['hikkoshi.html','引っ越し初期費用の計算','家賃から敷金・礼金・仲介手数料・日割り家賃などの合計、家賃の何か月分か','money','ひっこし 引っ越し 引越し 初期費用 しょきひよう 賃貸 ちんたい 家賃 やちん 敷金 しききん 礼金 れいきん 仲介手数料 日割り 前家賃 一人暮らし 新生活 部屋探し'],
    ['shogakukin.html','奨学金の返済シミュレーション','毎月の返済額・返済総額・利息、繰り上げ返済でへる利息も','money univ','しょうがくきん 奨学金 返済 へんさい 返還 へんかん jasso 日本学生支援機構 第一種 第二種 利息 りそく 繰り上げ返済 くりあげ 毎月いくら 何年'],
    ['percent.html','パーセント・割合の計算','〇は〇の何%？〇%増し・減、増減率・前年比、割・分・厘も','other univ','ぱーせんと パーセント 割合 わりあい 何% 何パーセント 百分率 歩合 ぶあい 割 分 厘 増減率 ぞうげんりつ 前年比 ぜんねんひ 何割 値上げ率 計算式'],
    ['youbi.html','曜日・カレンダー計算','〇年〇月〇日は何曜日？第〇曜日の一覧、祝日・連休つきカレンダー','date','ようび 曜日 何曜日 なんようび カレンダー かれんだー 祝日 しゅくじつ 休日 振替休日 連休 れんきゅう 第2水曜日 第何曜日 誕生日 万年カレンダー'],
    ['kiso-taisha.html','基礎代謝・消費カロリー計算','基礎代謝と1日の消費カロリー、目標体重までの1日の目安カロリーも','health','きそたいしゃ 基礎代謝 代謝 たいしゃ 消費カロリー しょうひかろりー カロリー かろりー kcal ダイエット 痩せる やせる 減量 摂取カロリー 運動 メッツ'],
    ['seikatsuhi.html','一人暮らしの生活費シミュレーション','家賃・食費・光熱費などの1か月の予算と、手取りに対する割合・毎月の残り','money univ','せいかつひ 生活費 一人暮らし ひとりぐらし 家計 かけい 予算 よさん 家賃 やちん 食費 しょくひ 光熱費 仕送り しおくり 新生活 家計簿 節約 せつやく'],
    ['speech.html','スピーチ・発表の時間計算','原稿は何分？〇分で何文字？1分300字のめやす、段落ごとの時間も','date univ','すぴーち スピーチ 発表 はっぴょう プレゼン ぷれぜん 原稿 げんこう 読み上げ よみあげ 何分 何文字 1分300字 自己紹介 じこしょうかい 面接 めんせつ ゼミ 時間配分'],
    ['jikan-keisan.html','時間の計算（足し算・引き算）','〇時間〇分の合計・差、〇時の〇分後は何時？、〇時から〇時までは何時間？','date','じかんけいさん 時間 じかん 足し算 たしざん 引き算 ひきざん 合計 ごうけい 何時間 何分後 なんぷんご 時刻 じこく 60進法 小数の時間 動画の長さ'],
    ['teiki.html','定期券は得？比較','定期とICの毎回払いはどちらが安い？何日以上通えば定期が得か','money univ','ていき 定期 定期券 ていきけん 通学定期 通勤定期 ic ICカード 運賃 うんちん 交通費 こうつうひ 電車 でんしゃ バス 損益分岐 何日 週3 3か月定期 6か月定期 お得'],
    ['gacha.html','ガチャ・くじの確率計算','〇%を〇回引いて当たる確率は？〇%で当てるには何回？天井にも対応','other','がちゃ ガチャ くじ 確率 かくりつ 排出率 提供割合 ドロップ率 天井 何回 当たる確率 10連 期待値'],
    ['furusato.html','ふるさと納税の上限額のめやす','年収と家族構成から、自己負担2,000円で寄付できる上限額と内訳','money','ふるさとのうぜい ふるさと納税 上限 上限額 控除 こうじょ 寄付 きふ 寄附 返礼品 ワンストップ 確定申告 住民税 所得税 2000円'],
    ['shusseki.html','あと何回休める？出席・欠席の計算','3分の2出席なら何回休める？遅刻〇回で欠席1回にも対応、科目ごとに記録','univ','しゅっせき 出席 欠席 けっせき 休める 何回休める 遅刻 ちこく 3分の2 単位 落とす 出席率 授業 講義 サボり'],
    ['kyuryobi.html','給料日まで1日いくら使える？','残金と払う予定のお金から1日・1週間の予算、毎日の記録で使いすぎを防ぐ','money','きゅうりょうび 給料日 給料日まで 1日いくら 予算 やりくり 残金 ざんきん 生活費 金欠 きんけつ ピンチ 仕送り バイト代 家計簿'],
    ['ryori.html','料理の分量換算','レシピを〇人分に、大さじ・小さじ・カップ⇔グラムの換算と早見表','other','りょうり 料理 レシピ 分量 ぶんりょう 人数 何人分 倍 大さじ おおさじ 小さじ こさじ カップ グラム 計量 けいりょう 合 お菓子 調味料'],
    ['gaika.html','外貨の換算・旅行の予算','ドル・ユーロ・ウォンを円に、手数料こみの金額、旅行の予算とチップ','money','がいか 外貨 為替 かわせ レート 両替 りょうがえ ドル ユーロ ウォン 台湾ドル 円 海外旅行 旅行 予算 チップ 留学 手数料'],
    ['anki.html','暗記カード（単語帳）','表と裏を登録してめくって覚える、まだのカードだけシャッフル出題','univ','あんき 暗記 暗記カード 単語帳 たんごちょう フラッシュカード 英単語 用語 覚える おぼえる 小テスト 資格 一問一答'],
    ['tanka.html','どっちが安い？単価比較','100gあたり・1個あたりの値段をくらべる、まとめ買い・割引・ポイントも','money','たんか 単価 単価比較 どっちが安い 100gあたり 1個あたり グラム単価 まとめ買い 大容量 コスパ 割安 スーパー 買い物 かいもの'],
    ['loan.html','ローン返済シミュレーション','毎月の返済額・返済総額・利息を計算、元利均等と元金均等、ボーナス払い','money','ろーん ローン 返済 へんさい マイカーローン 自動車ローン カーローン 車 バイク ショッピングローン 教育ローン 金利 利息 毎月の返済額 元利均等 元金均等 ボーナス払い'],
    ['kinenbi.html','記念日・誕生日カウント','付き合って何日？100日・〇か月・〇周年の記念日一覧、誕生日まであと何日','date','きねんび 記念日 誕生日 たんじょうび 付き合って何日 付き合った日 100日記念 何日目 1か月記念 周年 結婚記念日 カップル 推し あと何日'],
    ['eigo-words.html','英文ワードカウント','英作文の単語数（words）・文の数・よく使う単語、英検・IELTSの語数まであと何語','moji univ','えいご 英語 英文 ワードカウント わーど words 単語数 語数 英作文 エッセイ 英検 えいけん ielts toefl ライティング'],
    ['counter.html','数取りカウンター','タップで人数・回数・交通量を数える、複数のカウンター・合計と割合','other','かずとり 数取り カウンター かうんたー 数える かぞえる 数取り器 人数 交通量 調査 カチカチ 回数 集計'],
    ['sankou.html','参考文献リストの作成','本・論文・Webページ・判例を、レポート・卒論でよく使う書き方に整えて五十音順に','univ moji','さんこうぶんけん 参考文献 引用文献 文献リスト 書き方 レポート 卒論 そつろん 論文 出典 しゅってん 判例 はんれい 法学部'],
    ['rirekisho.html','履歴書の学歴・職歴の年表','生年月日から入学・卒業の年月を西暦・和暦で、早生まれ・浪人・留年も','univ date','りれきしょ 履歴書 学歴 がくれき 職歴 しょくれき 入学 卒業 年表 早見表 何年卒 卒業見込み 早生まれ 浪人 留年 就活 しゅうかつ 和暦'],
    ['hi.html','比・縮尺・リサイズの計算','A:B＝C:xのx、比をかんたんに・比で分ける、地図の縮尺、画像・紙の拡大縮小','other univ','ひ 比 比例式 ひれいしき 比をかんたんに 簡単な比 比で分ける 縮尺 しゅくしゃく 地図 リサイズ りさいず 縦横比 アスペクト比 拡大 縮小 コピー 倍率'],
    ['pace.html','ランニング・ウォーキングのペース計算','距離とタイムから1kmあたりのペースと時速、目標タイムのペース、マラソンの予想タイム','health','ぺーす ペース ランニング らんにんぐ ジョギング ウォーキング マラソン まらそん フルマラソン ハーフマラソン キロ何分 時速 じそく 分速 予想タイム ラップ 通過タイム 走る はしる 歩く'],
    ['osake.html','お酒のアルコール量と分解時間','ビール・チューハイ・日本酒の純アルコール量（g）と、体重から分解にかかる時間のめやす','health','おさけ お酒 アルコール あるこーる 純アルコール じゅんあるこーる 分解 ぶんかい 何時間で抜ける ビール チューハイ 日本酒 ワイン 焼酎 ハイボール 飲み会 二日酔い 飲酒運転 翌日'],
    ['hajiki.html','速さ・時間・距離の計算（はじき）','速さ・距離・かかる時間を途中の式つきで、時速・分速・秒速の換算、到着時刻','other univ','はじき みはじ 速さ はやさ 時速 じそく 分速 ふんそく 秒速 びょうそく 距離 きょり 道のり 時間 かかる時間 到着時刻 単位の換算 km/h 算数 宿題'],
    ['yakusu.html','最大公約数・最小公倍数・素因数分解','GCD・LCMをすだれ算と互除法の式つきで、約数の一覧、分数の約分・通分','univ','さいだいこうやくすう 最大公約数 さいしょうこうばいすう 最小公倍数 公約数 公倍数 gcd lcm 素因数分解 そいんすうぶんかい 約数 やくすう 素数 そすう すだれ算 連除法 互除法 約分 やくぶん 通分 つうぶん 分数 算数 数学 宿題 spi 中学受験'],
    ['subsc.html','サブスクの合計と見直し','動画・音楽・アプリの月額・年額から1か月・1年の合計、やめたら浮くお金、年払いの得','money','さぶすく サブスク サブスクリプション 定額 ていがく 月額 げつがく 年額 年払い 解約 かいやく 見直し みなおし 節約 せつやく 動画配信 音楽配信 固定費'],
    ['tsumitate.html','つみたて投資シミュレーション','毎月の金額・年利・年数から将来の金額と運用益、新NISAの枠、目標額から逆算、72の法則','money','つみたて 積立 積み立て 積立投資 投資 とうし nisa にーさ 新nisa しんにーさ つみたて投資枠 投資信託 とうししんたく インデックス 複利 ふくり 利回り りまわり 年利 運用益 資産運用 72の法則 老後 2000万'],
    ['kakutei.html','副業・バイトの確定申告チェック','副業の20万円ルール、バイトのかけもち・途中でやめた人も。申告が必要か・税金が戻るか','money univ','かくていしんこく 確定申告 しんこく 副業 ふくぎょう 20万 20万円ルール 住民税 じゅうみんぜい 申告 還付 かんぷ 源泉徴収 げんせんちょうしゅう 経費 けいひ 掛け持ち かけもち ダブルワーク 雑所得 ざつしょとく 年末調整 ねんまつちょうせい'],
    ['sotsugyo-tani.html','卒業・進級に必要な単位チェック','区分ごとにあと何単位？足りない区分と、卒業まで1学期に取る単位のめやす','univ','そつぎょう 卒業 卒業要件 そつぎょうようけん 単位 たんい 必要単位 あと何単位 進級 しんきゅう 履修 りしゅう 必修 ひっしゅう 選択 教養 専門 cap キャップ 留年 りゅうねん 単位不足'],
    ['giga.html','スマホのギガ（データ量）計算','動画・SNS・音楽の時間から1か月に何GB？プランで足りるか、1日にあと使える量','other','ぎが ギガ ギガ不足 データ量 でーたりょう gb ぎがばいと 容量 プラン 格安sim かくやすしむ 速度制限 そくどせいげん 通信量 つうしんりょう スマホ すまほ 動画 youtube wi-fi'],
    ['renban.html','連番・日付の一覧・くり返しの作成','第1回〜第20回・001・①の連番、毎日・毎週・平日だけの日付一覧をコピー','moji date','れんばん 連番 番号 ばんごう 通し番号 ゼロうめ ぜろうめ 0埋め 001 丸数字 まるすうじ ① 第1回 日付 ひづけ 一覧 いちらん 毎週 平日 くり返し 繰り返し くりかえし オートフィル エクセル excel スプレッドシート'],
    ['schedule.html','1日のタイムスケジュール','起きてから寝るまでを24時間の円グラフに。睡眠・勉強・バイト・空き時間の合計、平日と休日のくらべ','date univ','たいむすけじゅーる タイムスケジュール スケジュール 1日の予定 一日の予定 生活リズム せいかつりずむ 時間割 円グラフ 24時間 睡眠時間 勉強時間 すきま時間 空き時間 夏休み 計画表 ルーティン'],
    ['jisshitsu-jikyu.html','実質時給の計算・バイト比較','交通費・移動時間・研修こみの本当の時給は？バイトを4つまでくらべて、どれが得かがわかる','money','じっしつじきゅう 実質時給 本当の時給 時給 じきゅう 交通費 こうつうひ 移動時間 通勤時間 バイト比較 どっちのバイト 研修 深夜手当 自腹'],
    ['furima.html','フリマの手数料と利益計算','販売価格・手数料・送料・仕入れ値から手元に残るお金と利益率、ほしい利益から値段を逆算','money','ふりま フリマ フリマアプリ めるかり メルカリ らくま ラクマ ヤフーフリマ 手数料 てすうりょう 販売手数料 送料 そうりょう 利益 りえき 利益率 仕入れ せどり 転売 出品 値下げ 売上金 いくら残る'],
    ['jikanwari.html','時間割メーカー','マスを押して授業名・教室・単位を入れるだけ。色分け・単位とコマ数の合計・全休の日、画像で保存、前期・後期','univ','じかんわり 時間割 時間わり 授業 じゅぎょう 履修 りしゅう 履修登録 コマ 限 時限 教室 単位 前期 後期 大学 画像 壁紙 ロック画面'],
    ['shukatsu.html','就活のエントリー・締め切り管理','ES・Webテスト・面接の日程を会社ごとに。全社の締め切りを近い順に「あと〇日」、選考の段階、カレンダー登録','univ date','しゅうかつ 就活 就職活動 えんとりー エントリー es エントリーシート webテスト spi 適性検査 面接 めんせつ 説明会 インターン 締め切り しめきり 選考 内定 ないてい 志望度 マイページ カレンダー スケジュール 管理'],
    ['hosuu.html','歩数⇔距離・カロリーの換算','1万歩は何km・何分・何kcal？身長から歩幅、距離や時間から何歩か、目標の歩数まであと何歩','health','ほすう 歩数 まんぽけい 万歩計 歩数計 1万歩 いちまんぽ 8000歩 何km なんきろ 歩幅 ほはば 距離 きょり 消費カロリー かろりー kcal ウォーキング うぉーきんぐ 散歩 さんぽ ダイエット メッツ'],
    ['kansuji.html','漢数字・ローマ数字の変換','123⇔百二十三、大字（壱弐参）・金額の書き方「金壱萬円也」・ローマ数字（Ⅻ）・縦書きの見本','moji','かんすうじ 漢数字 だいじ 大字 壱 弐 参 拾 萬 金額 きんがく 金壱萬円也 ご祝儀袋 ごしゅうぎ のし袋 香典 こうでん 領収書 ろーますうじ ローマ数字 roman 縦書き たてがき 位取り 二〇二六'],
    ['mokuhyo-ten.html','テストの目標点計算','期末で何点取れば単位（60点）・A・S？平常点・レポート・中間の割合と点数から逆算','univ','もくひょうてん 目標点 期末 きまつ 期末テスト 期末試験 単位 たんい 何点取れば なんてん 平常点 へいじょうてん 出席点 レポート 中間 成績 せいせき 評価 シラバス 落単 らくたん 可 優 秀 逆算'],
    ['yukyu.html','有給休暇の日数計算','入社日からいつ何日もらえる？バイト・パートの比例付与、今使える日数、2年の時効で消える日、年5日','money date','ゆうきゅう 有給 有休 有給休暇 ゆうきゅうきゅうか 年次有給休暇 年休 ねんきゅう 何日 付与 ふよ 付与日数 比例付与 バイト パート アルバイト 時効 くりこし 繰越 年5日 労働基準法 39条 半年 6か月'],
    ['caffeine.html','カフェイン量の計算','コーヒー・お茶・エナジードリンクで1日何mg？めやす400mgとのくらべ、寝るときに体に残る量','health','かふぇいん カフェイン こーひー コーヒー 紅茶 こうちゃ 緑茶 りょくちゃ せん茶 玉露 ぎょくろ 抹茶 エナジードリンク えなじーどりんく コーラ 何mg 1日 400mg とりすぎ 過剰摂取 眠れない 不眠 半減期 妊娠中 カフェインレス'],
    ['download.html','ダウンロード時間の計算','〇GBは何分で終わる？ファイルサイズとMbpsからかかる時間、必要な速さ、Mbps⇔MB/sの換算','other','だうんろーど ダウンロード アップロード あっぷろーど 時間 何分 なんぷん 何時間 mbps めがびーぴーえす gbps mb/s 回線速度 通信速度 速度 はやさ 実効速度 光回線 wi-fi ゲーム アプデ アップデート 容量 gb ぎが ビット バイト 換算'],
    ['shinpaku.html','心拍数ゾーンの計算','年齢と安静時心拍数からカルボーネン法で目標心拍数、強さ40〜100%の心拍数ゾーン、運動中の心拍数から今の強さ','health','しんぱくすう 心拍数 心拍 しんぱく 脈拍 みゃくはく 脈 カルボーネン かるぼーねん 目標心拍数 最大心拍数 220 安静時心拍数 心拍数ゾーン ゾーン 脂肪燃焼 有酸素運動 ジョギング ランニング ウォーキング スマートウォッチ 運動強度'],
    ['enbun.html','塩分（食塩相当量）の換算','栄養成分表示のナトリウムmgを食塩gに（×2.54÷1000）、食べた量に合わせて、1日の塩分の合計と目標量（男性7.5g・女性6.5g未満）のくらべ','health','えんぶん 塩分 しお 塩 食塩 しょくえん 食塩相当量 ナトリウム なとりうむ mg 換算 2.54 栄養成分表示 減塩 げんえん 高血圧 1日 目標量 食事摂取基準 7.5g 6.5g カップめん ラーメン'],
    ['mizu.html','1日に飲む水の量','飲み水のめやす1.2Lに汗の分を足して今日飲む量、1時間に何ml・飲む時間割、飲んだ量をボタンで記録してあと何ml','health','みず 水 水分 すいぶん 水分補給 すいぶんほきゅう 1日 何リットル 何ml 2リットル 1.2リットル 飲む量 飲み水 熱中症 ねっちゅうしょう 脱水 汗 あせ 運動 部活 記録 コップ ペットボトル'],
    ['tsuhan.html','ネット通販の実質価格くらべ','送料・送料無料ライン・クーポン・ポイント還元をふくめて、どのネットショップがいちばん安いかくらべる','money','つうはん 通販 ネット通販 ねっとつうはん ネットショッピング 実質価格 じっしつ 送料 そうりょう 送料無料 ポイント還元 ぽいんと 還元率 クーポン くーぽん どこが安い どの店 最安 さいやす 比較'],
    ['taishoku.html','退職日と有給消化の逆算','退職日と残りの有給から、有給を使い切れる最終出勤日、引きつぎを始める日、退職を伝える日のめやす（民法の2週間・就業規則）','date','たいしょく 退職 退職日 たいしょくび 有給消化 ゆうきゅうしょうか 有給 ゆうきゅう 最終出勤日 さいしゅうしゅっきんび 逆算 引きつぎ 引き継ぎ ひきつぎ 退職届 2週間前 1か月前 民法627条 就業規則 やめる 辞める バイトをやめる 転職'],
    ['kihaku.html','うすめる（希釈）計算','〇倍・〇%・〇ppmにするのに原液と水が何ml、キャップ何杯、濃度と倍率の換算、うすめ液の早見表','other','きしゃく 希釈 うすめる 薄める 薄め方 何倍 10倍 100倍 原液 げんえき 水 濃度 のうど ppm ぴーぴーえむ パーセント 塩素系漂白剤 ハイター 次亜塩素酸ナトリウム 消毒液 0.05% 0.1% キャップ 何杯 洗剤 肥料 液肥'],
    ['nimotsu.html','荷物のサイズ計算','たて・よこ・高さの3辺の合計と重さで60〜200サイズのどれ？あと何cmで次のサイズ、自分で入れた料金でくらべる','other','にもつ 荷物 さいず サイズ 宅配便 たくはいびん 60サイズ 80サイズ 100サイズ 120サイズ 140サイズ 160サイズ 3辺 さんぺん 合計 ダンボール 段ボール 箱 はこ 送料 発送 フリマ 引っ越し'],
    ['shiken-jikan.html','試験の時間配分','試験時間・問題数・配点から1問あたり何分、見直しをのこした大問ごとの時間割と「何時何分までにここまで」、スタートで練習','univ','しけん 試験 じかんはいぶん 時間配分 1問あたり 何分 見直し みなおし 大問 だいもん 配点 はいてん 模試 もし 資格試験 toeic spi 期末試験 過去問 タイマー'],
    ['shokuhi.html','自炊と外食の食費くらべ','外食・コンビニ・自炊の値段と回数から1か月・1年の食費、自炊にすると浮くお金、作る時間をふくめた時給換算','money','しょくひ 食費 じすい 自炊 外食 がいしょく コンビニ 中食 お弁当 弁当 節約 せつやく 一人暮らし ひとりぐらし 1か月 1年 浮く 時給換算 料理 学食 ランチ'],
    ['bonus.html','ボーナス（賞与）の手取り計算','ボーナスの額面と前月の給料・扶養の人数から、社会保険料と所得税（賞与の算出率の表）を引いた手取りのめやす','money','ぼーなす ボーナス 賞与 しょうよ 手取り てどり 冬のボーナス 夏のボーナス 所得税 社会保険料 算出率 源泉徴収 いくら引かれる 額面'],
    ['gasoline.html','ガソリン代・交通費の計算','距離・燃費・ガソリンの値段から往復のガソリン代、高速代・駐車場代を足して1人あたり、電車とのくらべ','money','がそりん ガソリン ガソリン代 がそりんだい 燃費 ねんぴ 交通費 こうつうひ 車 くるま ドライブ 高速代 駐車場 割り勘 帰省 旅行 往復 マイカー通勤 km'],
    ['insatsu.html','印刷の枚数と料金の計算','ページ数と部数から、両面・2in1・4in1で紙は何枚？白黒・カラーの1枚の値段を入れて料金、印刷のしかたのくらべ表','other','いんさつ 印刷 プリント ぷりんと 枚数 両面 りょうめん 2in1 4in1 集約 割り付け コピー コンビニ 料金 白黒 カラー レジュメ 資料 論文 PDF 部数'],
    ['pfc.html','PFCバランスの計算','目標カロリーとたんぱく質・脂質・炭水化物の%から何gとればいいか、食事摂取基準とのくらべ、1食ごとの量、食べた量からPFCの%','health','ぴーえふしー pfc PFCバランス たんぱく質 タンパク質 プロテイン 脂質 炭水化物 糖質 マクロ栄養素 栄養 えいよう 何g カロリー ダイエット 減量 筋トレ 増量 食事'],
    ['fukushu.html','復習日のカレンダー','勉強した日から1・3・7・14・30日後の復習日を自動で計算、今日やる復習・遅れている復習、月のカレンダー、科目ごとの一覧、.ics','univ','ふくしゅう 復習 復習日 復習のタイミング 忘却曲線 ぼうきゃくきょくせん エビングハウス 分散学習 暗記 記憶 勉強 資格 受験 テスト カレンダー スケジュール'],
    ['iryohi.html','医療費控除のめやす','1年の医療費と保険金・所得から医療費控除の金額と戻る所得税・住民税、10万円か所得の5%、セルフメディケーション税制とのくらべ','money','いりょうひこうじょ 医療費控除 医療費 いりょうひ 控除 確定申告 還付 かんぷ 10万円 セルフメディケーション 市販薬 病院 歯医者 出産 税金 戻る'],
    ['juminzei.html','住民税の計算','前の年の年収から住民税の1年の金額と毎月の天引き、新社会人の2年目にいくら引かれるか、住民税がかからない年収','money','じゅうみんぜい 住民税 市民税 県民税 特別徴収 普通徴収 天引き 6月 新社会人 2年目 手取り 減る 非課税 110万 119万 均等割 所得割 森林環境税'],
    ['kanji.html','幹事ツール','飲み会・旅行・合宿の参加者と出欠をまとめて管理','other money','かんじ 幹事 出欠 しゅっけつ 参加者 名簿 旅行 合宿 飲み会 イベント 計画 精算 せいさん 集金 しゅうきん 立て替え'],
    ['ai.html','ツール箱AI（AIに相談）','やりたいことを書くと、AIが合うツールと計算のめやすを教えてくれる','other','えーあい ai チャット 相談 そうだん 質問 しつもん'],
  ];
  // ツール箱AIの中つぎ（Cloudflare Workers）のURL。空のあいだは「準備中」で、何も送らない（worker/README.md）
  const AI_ENDPOINT='';
  // 「AI機能がほしい？」投票の集計先（同じ Worker の /vote）。APIキーなしで先に公開できる。空のあいだは端末に覚えておき、URLが入ったら送る
  const VOTE_ENDPOINT='';
  // 幹事ツールの出欠の共有URLの中つぎ（同じ Worker。/kanji/…）。空のあいだは「準備中」で、何も送らない（worker/README.md）
  const KANJI_ENDPOINT='';
  window.btKanji={endpoint:KANJI_ENDPOINT};
  window.btAI={endpoint:AI_ENDPOINT,vote:VOTE_ENDPOINT,tools:TOOLS.filter(t=>t[0]!=='ai.html').map(t=>[t[0],t[1],t[2]])};

  // 項目ごとのⓘ: <button type="button" class="i" data-tip="説明">i</button>
  let box=null,owner=null;
  function closeTip(){if(box){box.remove();box=null;owner=null}}
  document.addEventListener('click',e=>{
    const b=e.target.closest('button.i');
    if(!b){if(box&&!e.target.closest('.tipbox'))closeTip();return}
    e.preventDefault();e.stopPropagation();
    if(owner===b){closeTip();return}
    closeTip();
    box=document.createElement('div');box.className='tipbox';box.setAttribute('role','tooltip');
    box.textContent=b.dataset.tip;document.body.appendChild(box);owner=b;
    const r=b.getBoundingClientRect(),w=Math.min(300,innerWidth-24);
    box.style.width=w+'px';
    box.style.left=Math.max(12,Math.min(r.left+scrollX-w/2+r.width/2,innerWidth-w-12))+'px';
    box.style.top=(r.bottom+scrollY+8)+'px';
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTip()});
  addEventListener('resize',closeTip);

  // 使い方ダイアログ: <button class="howto" data-dialog="howto">…</button> + <dialog id="howto">
  document.querySelectorAll('[data-dialog]').forEach(b=>{
    const d=document.getElementById(b.dataset.dialog);if(!d)return;
    b.addEventListener('click',()=>{closeTip();d.showModal()});
    d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.close'))d.close()});
  });

  // お気に入り・最近使ったツール（ログインなし。この端末のブラウザの中だけに保存し、外部には送らない）
  const ls={get(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},
    set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  const known=f=>TOOLS.some(t=>t[0]===f);
  const me=location.pathname.split('/').pop();
  const isTool=known(me)&&/\/tools\/[^/]*$/.test(location.pathname);
  // ツールのイラスト（自作SVG・外部読み込みなし）。色: 緑=お金 青=勉強 オレンジ=日付・時間 紫=文字 ピンク=体・くじ グレー=その他
  const S=`fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
  const ICONS={
  'moji-count.html':['#8b5cf6',`<rect x="11" y="8" width="22" height="30" rx="3" ${S}/><path d="M16 16h12M16 22h12M16 28h7" ${S}/><path d="M30 38l9-9 3 3-9 9h-3z" fill="#fde68a" stroke="#fff" stroke-width="2"/>`],
  'gpa.html':['#3b82f6',`<path d="M4 19l20-9 20 9-20 9z" fill="#fff"/><path d="M13 23v9c0 3 5 6 11 6s11-3 11-6v-9" ${S}/><path d="M40 21v11" ${S}/><circle cx="40" cy="34" r="2.5" fill="#fde68a"/>`],
  'warikan.html':['#10b981',`<circle cx="24" cy="24" r="15" fill="#fde68a" stroke="#fff" stroke-width="2.6"/><path d="M24 24V9M24 24l13 7.5M24 24l-13 7.5" ${S}/><circle cx="19" cy="17" r="1.8" fill="#ef4444"/><circle cx="31" cy="21" r="1.8" fill="#ef4444"/><circle cx="24" cy="32" r="1.8" fill="#ef4444"/>`],
  'nissu.html':['#f97316',`<rect x="8" y="11" width="32" height="29" rx="4" fill="#fff"/><rect x="8" y="11" width="32" height="8" rx="4" fill="#fed7aa"/><path d="M16 8v6M32 8v6" ${S}/><circle cx="17" cy="27" r="2" fill="#f97316"/><circle cx="24" cy="27" r="2" fill="#fdba74"/><circle cx="31" cy="27" r="2" fill="#fdba74"/><circle cx="17" cy="34" r="2" fill="#fdba74"/><path d="M28 32l3 3 6-6" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>`],
  'shohizei.html':['#10b981',`<path d="M12 7h24v34l-4-3-4 3-4-3-4 3-4-3-4 3z" fill="#fff"/><path d="M17 15h14M17 21h9" stroke="#a7f3d0" stroke-width="2.6" stroke-linecap="round"/><text x="24" y="35" font-size="9.5" font-weight="800" fill="#10b981" text-anchor="middle" font-family="Arial">10%</text>`],
  'nenrei.html':['#ec4899',`<rect x="10" y="24" width="28" height="15" rx="3" fill="#fff"/><path d="M10 30c4 3 6-2 9 0s5 3 9 0 6-2 10 0" fill="none" stroke="#fbcfe8" stroke-width="2.6"/><path d="M18 24v-6M24 24v-6M30 24v-6" ${S}/><path d="M18 11c-2 2 0 4 0 4s2-2 0-4zM24 11c-2 2 0 4 0 4s2-2 0-4zM30 11c-2 2 0 4 0 4s2-2 0-4z" fill="#fde68a" stroke="#fde68a" stroke-width="1.6"/>`],
  'password.html':['#64748b',`<path d="M16 22v-5a8 8 0 0116 0v5" ${S}/><rect x="11" y="22" width="26" height="19" rx="4" fill="#fff"/><circle cx="24" cy="30" r="3" fill="#64748b"/><path d="M24 32v4" stroke="#64748b" stroke-width="2.6" stroke-linecap="round"/><g transform="rotate(40 38 30)"><rect x="35" y="16" width="6" height="20" rx="1" fill="#fde68a" stroke="#fff" stroke-width="1.6"/><path d="M35 36l3 5 3-5z" fill="#fff"/></g>`],
  'nenshu-kabe.html':['#10b981',`<rect x="8" y="28" width="7" height="11" rx="1.5" fill="#fff"/><rect x="18" y="22" width="7" height="17" rx="1.5" fill="#fff"/><rect x="28" y="15" width="7" height="24" rx="1.5" fill="#fff"/><path d="M5 14h38" stroke="#fde68a" stroke-width="2.6" stroke-dasharray="4 3"/><circle cx="39" cy="9" r="5" fill="#fde68a"/><text x="39" y="12" font-size="7" font-weight="800" fill="#b45309" text-anchor="middle" font-family="Arial">¥</text>`],
  'zenkaku.html':['#8b5cf6',`<text x="13" y="30" font-size="16" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial">A</text><text x="35" y="31" font-size="20" font-weight="800" fill="#fde68a" text-anchor="middle" font-family="Arial">Ａ</text><path d="M18 36h12m-3-3 3 3-3 3M30 14H18m3-3-3 3 3 3" ${S} stroke-width="2"/>`],
  'qr.html':['#64748b',`<rect x="8" y="8" width="13" height="13" rx="2" ${S}/><rect x="27" y="8" width="13" height="13" rx="2" ${S}/><rect x="8" y="27" width="13" height="13" rx="2" ${S}/><rect x="12.5" y="12.5" width="4" height="4" fill="#fff"/><rect x="31.5" y="12.5" width="4" height="4" fill="#fff"/><rect x="12.5" y="31.5" width="4" height="4" fill="#fff"/><path d="M28 28h4v4h-4zM35 28h5v3h-5zM28 35h3v5h-3zM34 34h6v6h-6z" fill="#fde68a"/>`],
  'jikyu-gekkyu.html':['#10b981',`<circle cx="20" cy="22" r="13" fill="#fff"/><path d="M20 14v8l5 4" stroke="#10b981" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="34" cy="34" r="9" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><text x="34" y="38.5" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle" font-family="Arial">¥</text>`],
  'kinmu-jikan.html':['#f97316',`<rect x="7" y="16" width="34" height="23" rx="4" fill="#fff"/><path d="M18 16v-4a2 2 0 012-2h8a2 2 0 012 2v4" ${S}/><path d="M7 26h34" stroke="#fed7aa" stroke-width="2.6"/><rect x="21" y="23" width="6" height="6" rx="1.5" fill="#f97316"/>`],
  'bmi.html':['#ec4899',`<rect x="8" y="9" width="32" height="31" rx="7" fill="#fff"/><path d="M15 21a9 9 0 0118 0z" fill="#fbcfe8"/><path d="M24 21l4-6" stroke="#ec4899" stroke-width="2.6" stroke-linecap="round"/><rect x="17" y="27" width="14" height="6" rx="2" fill="#fce7f3"/>`],
  'heikin.html':['#3b82f6',`<rect x="9" y="24" width="7" height="15" rx="1.5" fill="#fff"/><rect x="20.5" y="14" width="7" height="25" rx="1.5" fill="#fff"/><rect x="32" y="20" width="7" height="19" rx="1.5" fill="#fff"/><path d="M5 22h38" stroke="#fde68a" stroke-width="2.6" stroke-dasharray="4 3"/>`],
  'tani-henkan.html':['#64748b',`<rect x="5" y="17" width="38" height="14" rx="2.5" fill="#fff" transform="rotate(-20 24 24)"/><g transform="rotate(-20 24 24)" stroke="#64748b" stroke-width="2" stroke-linecap="round"><path d="M10 17v5M16 17v3M22 17v5M28 17v3M34 17v5M40 17v3"/></g>`],
  'romaji.html':['#8b5cf6',`<rect x="10" y="7" width="26" height="34" rx="3" fill="#fff"/><circle cx="23" cy="19" r="6" fill="none" stroke="#c4b5fd" stroke-width="2.4"/><path d="M17 19h12M23 13c-3 3-3 9 0 12M23 13c3 3 3 9 0 12" stroke="#c4b5fd" stroke-width="1.6" fill="none"/><text x="23" y="36" font-size="8" font-weight="800" fill="#8b5cf6" text-anchor="middle" font-family="Arial">SATO</text>`],
  'chusen.html':['#ec4899',`<rect x="7" y="16" width="22" height="22" rx="5" fill="#fff" transform="rotate(-12 18 27)"/><g fill="#ec4899" transform="rotate(-12 18 27)"><circle cx="13" cy="21" r="2"/><circle cx="18" cy="27" r="2"/><circle cx="23" cy="33" r="2"/></g><path d="M36 8l1.8 4.2L42 14l-4.2 1.8L36 20l-1.8-4.2L30 14l4.2-1.8z" fill="#fde68a"/><circle cx="38" cy="30" r="2.5" fill="#fde68a"/>`],
  'timer.html':['#f97316',`<circle cx="24" cy="27" r="14" fill="#fff"/><path d="M20 7h8M24 7v6M35 14l3-3" ${S}/><path d="M24 27V19" stroke="#f97316" stroke-width="2.8" stroke-linecap="round"/><path d="M24 27a8 8 0 018-8" fill="none" stroke="#fdba74" stroke-width="3"/>`],
  'wareki.html':['#f97316',`<rect x="9" y="10" width="30" height="30" rx="4" fill="#fff"/><rect x="9" y="10" width="30" height="8" rx="4" fill="#ef4444"/><text x="24" y="35" font-size="15" font-weight="800" fill="#1f2328" text-anchor="middle" font-family="sans-serif">令和</text>`],
  'waribiki.html':['#10b981',`<path d="M8 10h15l17 17-13 13L10 23z" fill="#fff" stroke-linejoin="round"/><circle cx="15" cy="16" r="2.5" fill="#10b981"/><text x="27" y="31" font-size="10" font-weight="800" fill="#ef4444" text-anchor="middle" font-family="Arial" transform="rotate(45 27 28)">OFF</text>`],
  'chokin.html':['#10b981',`<ellipse cx="23" cy="28" rx="15" ry="11" fill="#fff"/><path d="M13 20l-2-7 7 4" fill="#fff"/><rect x="14" y="36" width="5" height="6" rx="1.5" fill="#fff"/><rect x="27" y="36" width="5" height="6" rx="1.5" fill="#fff"/><rect x="36" y="25" width="6" height="7" rx="2.5" fill="#fff"/><circle cx="37.5" cy="28.5" r=".9" fill="#10b981"/><circle cx="39.8" cy="28.5" r=".9" fill="#10b981"/><circle cx="31" cy="24" r="1.6" fill="#10b981"/><path d="M19 19h8" stroke="#10b981" stroke-width="2.4" stroke-linecap="round"/><circle cx="23" cy="9" r="5.5" fill="#fde68a" stroke="#fff" stroke-width="1.6"/><text x="23" y="12" font-size="7" font-weight="800" fill="#b45309" text-anchor="middle" font-family="Arial">¥</text>`],
  'bunkatsu.html':['#10b981',`<rect x="5" y="11" width="30" height="20" rx="3.5" fill="#fff"/><rect x="5" y="15.5" width="30" height="4" fill="#6ee7b7"/><path d="M10 25h9" stroke="#a7f3d0" stroke-width="2.4" stroke-linecap="round"/><circle cx="35" cy="33" r="9.5" fill="#10b981" stroke="#fff" stroke-width="2.4"/><path d="M30.5 33a4.5 4.5 0 0 1 8-2.8M39.5 33a4.5 4.5 0 0 1-8 2.8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M38.8 27.6v2.9h-2.9M31.2 38.4v-2.9h2.9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],
  'suimin.html':['#ec4899',`<path d="M27 9a14 14 0 1 0 12 21A11 11 0 0 1 27 9z" fill="#fff"/><path d="M31 9h7l-7 8h7" fill="none" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 19h4.5l-4.5 5h4.5" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="26" r="1.6" fill="#ec4899"/><path d="M13 31c2 2 6 2 8 0" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round"/>`],
  'benkyo-keikaku.html':['#3b82f6',`<path d="M8 12c5-2 10-2 16 1v27c-6-3-11-3-16-1z" fill="#fff"/><path d="M40 12c-5-2-10-2-16 1v27c6-3 11-3 16-1z" fill="#dbeafe"/><path d="M12 18h8M12 23h8M12 28h6" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/><circle cx="36" cy="33" r="8" fill="#fde68a" stroke="#fff" stroke-width="2.2"/><circle cx="36" cy="33" r="3.6" fill="none" stroke="#ef4444" stroke-width="2"/><circle cx="36" cy="33" r="1.2" fill="#ef4444"/><path d="M28 18l2.5 2.5 5-5" fill="none" stroke="#3b82f6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`],
  'tedori.html':['#10b981',`<rect x="7" y="13" width="34" height="24" rx="4" fill="#fff"/><path d="M7 17l17 11 17-11" fill="none" stroke="#a7f3d0" stroke-width="2.4" stroke-linejoin="round"/><circle cx="34" cy="34" r="9" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><text x="34" y="38.5" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle" font-family="Arial">¥</text><path d="M13 9v-3M13 9l-2.5-2.5M13 9l2.5-2.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],
  'denki.html':['#10b981',`<path d="M27 5L13 27h10l-3 16 15-23H25z" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><circle cx="36" cy="36" r="8" fill="#fde68a"/><text x="36" y="40" font-size="10" font-weight="700" text-anchor="middle" fill="#047857" font-family="sans-serif">¥</text>`],
  'jisa.html':['#f97316',`<circle cx="22" cy="24" r="15" fill="#fff"/><path d="M7 24h30M22 9c-5 4-7 9-7 15s2 11 7 15M22 9c5 4 7 9 7 15s-2 11-7 15" fill="none" stroke="#fdba74" stroke-width="2"/><circle cx="35" cy="35" r="9" fill="#fff" stroke="#f97316" stroke-width="2"/><path d="M35 30v5l3 2" fill="none" stroke="#f97316" stroke-width="2.2" stroke-linecap="round"/>`],
  'seikei.html':['#8b5cf6',`<rect x="7" y="8" width="24" height="30" rx="3" fill="#fff"/><path d="M12 15h14M12 21h9M12 27h12" stroke="#c4b5fd" stroke-width="2.4" stroke-linecap="round"/><path d="M33 12l4 4-14 14-5 1 1-5z" fill="#fde68a" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M30 34h11M30 39h8" ${S}/>`],
  'hikkoshi.html':['#10b981',`<path d="M9 23L24 10l15 13" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 21v18h22V21" fill="#fff"/><rect x="20" y="28" width="8" height="11" rx="1.5" fill="#a7f3d0"/><circle cx="36" cy="35" r="8" fill="#fde68a" stroke="#fff" stroke-width="2.2"/><text x="36" y="39" font-size="10" font-weight="800" fill="#b45309" text-anchor="middle" font-family="Arial">¥</text>`],
  'shogakukin.html':['#10b981',`<path d="M4 17l18-8 18 8-18 8z" fill="#fff"/><path d="M12 21v8c0 3 4.5 5 10 5s10-2 10-5v-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M37 19v8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="36" cy="36" r="8" fill="#fde68a" stroke="#fff" stroke-width="2.2"/><text x="36" y="40" font-size="10" font-weight="800" fill="#b45309" text-anchor="middle" font-family="Arial">¥</text>`],
  'percent.html':['#64748b',`<circle cx="24" cy="24" r="16" fill="#fff"/><path d="M24 24V8a16 16 0 0114.9 21.8z" fill="#fde68a" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><circle cx="15" cy="20" r="3" fill="none" stroke="#64748b" stroke-width="2.2"/><circle cx="23" cy="32" r="3" fill="none" stroke="#64748b" stroke-width="2.2"/><path d="M25 17l-12 18" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>`],
  'youbi.html':['#f97316',`<rect x="8" y="11" width="32" height="29" rx="4" fill="#fff"/><rect x="8" y="11" width="32" height="8" rx="4" fill="#fdba74"/><path d="M16 8v6M32 8v6" ${S}/><g fill="#fdba74"><rect x="13" y="23" width="5" height="4" rx="1"/><rect x="21.5" y="23" width="5" height="4" rx="1"/><rect x="13" y="31" width="5" height="4" rx="1"/><rect x="21.5" y="31" width="5" height="4" rx="1"/></g><rect x="30" y="23" width="5" height="4" rx="1" fill="#ef4444"/><circle cx="32.5" cy="33" r="3.2" fill="#ef4444"/>`],
  'kiso-taisha.html':['#ec4899',`<path d="M24 6c2 7 11 11 11 22a11 11 0 01-22 0c0-6 3-9 5-12 1 4 3 5 4 5 0-6-1-10 2-15z" fill="#fff"/><path d="M24 26c1 3 5 5 5 9a5 5 0 01-10 0c0-3 2-5 3-7 .5 1.5 1.5 2 2 2z" fill="#fde68a"/>`],
  'seikatsuhi.html':['#10b981',`<path d="M8 22L24 9l16 13" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 20v19h24V20" fill="#fff"/><circle cx="24" cy="30" r="7" fill="#a7f3d0"/><path d="M24 30V23a7 7 0 016.6 9.3z" fill="#fde68a"/>`],
  'speech.html':['#f97316',`<rect x="12" y="6" width="12" height="20" rx="6" fill="#fff"/><path d="M8 20a10 10 0 0020 0M18 30v7M12 38h12" ${S}/><circle cx="35" cy="33" r="9" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><path d="M35 28v5l3 2" fill="none" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>`],
  'jikan-keisan.html':['#f97316',`<circle cx="20" cy="24" r="14" fill="#fff"/><path d="M20 15v9l6 4" fill="none" stroke="#f97316" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36" cy="34" r="8" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><path d="M36 30v8M32 34h8" stroke="#c2410c" stroke-width="2.6" stroke-linecap="round"/>`],
  'teiki.html':['#10b981',`<rect x="6" y="12" width="36" height="24" rx="4" fill="#fff"/><rect x="6" y="17" width="36" height="5" fill="#a7f3d0"/><path d="M12 30h10" stroke="#10b981" stroke-width="2.6" stroke-linecap="round"/><circle cx="34" cy="30" r="6" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M31.5 30l2 2 3.5-3.5" fill="none" stroke="#047857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],
  'gacha.html':['#ec4899',`<rect x="9" y="6" width="30" height="36" rx="6" fill="#fff"/><circle cx="24" cy="19" r="9" fill="#fbcfe8"/><path d="M15 19h18" stroke="#ec4899" stroke-width="2.4"/><circle cx="24" cy="19" r="3" fill="#fff" stroke="#ec4899" stroke-width="2"/><rect x="19" y="32" width="10" height="5" rx="2" fill="#fce7f3"/><path d="M40 5l1.5 3.5L45 10l-3.5 1.5L40 15l-1.5-3.5L35 10l3.5-1.5z" fill="#fde68a"/>`],
  'furusato.html':['#10b981',`<path d="M24 40s-15-8.5-15-19a8 8 0 0115-4 8 8 0 0115 4c0 10.5-15 19-15 19z" fill="#fff"/><path d="M17 24l5-5 4 4 5-5" fill="none" stroke="#10b981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="30" y="30" width="12" height="10" rx="2" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M36 30v10M30 34h12" stroke="#fff" stroke-width="1.6"/>`],
  'shusseki.html':['#3b82f6',`<rect x="8" y="10" width="32" height="30" rx="4" fill="#fff"/><path d="M8 18h32" stroke="#bfdbfe" stroke-width="3"/><path d="M16 6v8M32 6v8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M14 27l3 3 5-6" fill="none" stroke="#3b82f6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 25l6 6M33 25l-6 6" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/><circle cx="38" cy="38" r="6" fill="#fde68a" stroke="#fff" stroke-width="2"/>`],
  'kyuryobi.html':['#10b981',`<rect x="7" y="11" width="27" height="27" rx="4" fill="#fff"/><path d="M7 18h27" stroke="#a7f3d0" stroke-width="3"/><path d="M14 7v7M27 7v7" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M12 25h5M20 25h5M12 31h5" stroke="#10b981" stroke-width="2.4" stroke-linecap="round"/><circle cx="34" cy="33" r="9" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><path d="M30.5 28.5l3.5 4.5 3.5-4.5M34 33v5.5M31 34h6M31 37h6" fill="none" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`],
  'ryori.html':['#64748b',`<path d="M8 22h32v4a12 12 0 01-12 12h-8A12 12 0 018 26z" fill="#fff"/><path d="M5 22h38" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M18 16c0-3 3-3 3-6M26 16c0-3 3-3 3-6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="36" cy="33" rx="5" ry="3.4" fill="#fde68a" stroke="#64748b" stroke-width="1.6"/><path d="M40.5 31.5l4.5-3" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round"/>`],
  'gaika.html':['#10b981',`<circle cx="18" cy="19" r="10" fill="#fff"/><path d="M14.5 14.5c1-1.5 6-2 6 1s-6 2-6 5 5 2.5 6.5 1M18 11.5v15" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round"/><circle cx="31" cy="30" r="10" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><path d="M27 25l4 5 4-5M31 30v6M28 31h6M28 34h6" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 8c5 1 8 5 8 9M41 17l2-4M41 17l-4-1M15 40c-5-1-8-5-8-9M7 31l-2 4M7 31l4 1" ${S}/>`],
  'anki.html':['#3b82f6',`<rect x="13" y="7" width="26" height="19" rx="3" fill="#bfdbfe" stroke="#fff" stroke-width="2.4" transform="rotate(10 26 16)"/><rect x="7" y="15" width="30" height="22" rx="3.5" fill="#fff"/><circle cx="12" cy="20" r="2" fill="#3b82f6"/><path d="M5 20h7" ${S}/><text x="24" y="32" font-size="13" font-weight="800" fill="#3b82f6" text-anchor="middle" font-family="Arial">A</text><path d="M32 39l4 3 6-8" fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`],
  'tanka.html':['#10b981',`<path d="M24 8v30M14 38h20" ${S}/><path d="M9 14h30" ${S}/><path d="M9 14l-5 11h10zM39 14l-5 11h10z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="9" cy="21" r="2.6" fill="#fde68a"/><circle cx="39" cy="21" r="2.6" fill="#a7f3d0"/><path d="M30 33l3 3 6-7" fill="none" stroke="#fde68a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`],
  'loan.html':['#10b981',`<path d="M7 30l3-8c.6-1.6 1.8-2.5 3.5-2.5h13c1.7 0 2.9.9 3.5 2.5l3 8v6H7z" fill="#fff"/><circle cx="13" cy="36" r="3.4" fill="#10b981" stroke="#fff" stroke-width="2.4"/><circle cx="27" cy="36" r="3.4" fill="#10b981" stroke="#fff" stroke-width="2.4"/><path d="M13 22.5l-1.6 5h17.2l-1.6-5z" fill="#a7f3d0"/><circle cx="37" cy="14" r="8" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><path d="M34 11l3 3.5 3-3.5M37 14.5v4.5M34.5 15.5h5" fill="none" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`],
  'kinenbi.html':['#f97316',`<rect x="7" y="10" width="34" height="31" rx="4" fill="#fff"/><path d="M7 18h34" stroke="#fdba74" stroke-width="2.6"/><path d="M16 6v8M32 6v8" ${S}/><path d="M24 37c-6.5-4.2-9.5-7.4-9.5-11a4.6 4.6 0 019.5-1.6 4.6 4.6 0 019.5 1.6c0 3.6-3 6.8-9.5 11z" fill="#fb7185"/><path d="M41 2.5l1.3 3.2 3.2 1.3-3.2 1.3L41 11.5l-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#fde68a"/>`],
  'eigo-words.html':['#8b5cf6',`<rect x="7" y="9" width="34" height="30" rx="4" fill="#fff"/><text x="13" y="24" font-size="11" font-weight="800" fill="#8b5cf6" font-family="Arial">ABC</text><path d="M13 30h22M13 35h14" stroke="#c4b5fd" stroke-width="2.6" stroke-linecap="round"/><circle cx="38" cy="37" r="8" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><path d="M34.5 37l2.5 2.5 4.5-5" fill="none" stroke="#8b5cf6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`],
  'counter.html':['#64748b',`<rect x="10" y="6" width="28" height="36" rx="7" fill="#fff"/><rect x="14" y="11" width="20" height="11" rx="2.5" fill="#cbd5e1"/><text x="24" y="20.5" font-size="9" font-weight="800" fill="#334155" text-anchor="middle" font-family="Arial">128</text><circle cx="24" cy="32" r="6.5" fill="#fde68a" stroke="#64748b" stroke-width="1.5"/><path d="M24 29v6M21 32h6" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/><path d="M38 14h4M38 20h4" ${S}/>`],
  'sankou.html':['#3b82f6',`<path d="M9 10h11a4 4 0 014 4v26a3 3 0 00-3-3H9z" fill="#fff"/><path d="M39 10H28a4 4 0 00-4 4v26a3 3 0 013-3h12z" fill="#dbeafe"/><path d="M13 17h7M13 22h7M13 27h5M28 17h7M28 22h7M28 27h5" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round"/><circle cx="37" cy="36" r="7.5" fill="#fde68a" stroke="#fff" stroke-width="2.2"/><path d="M34 34h6M34 37h6M34 40h3" stroke="#3b82f6" stroke-width="1.6" stroke-linecap="round"/>`],
  'rirekisho.html':['#3b82f6',`<rect x="9" y="6" width="30" height="36" rx="3" fill="#fff"/><rect x="28" y="11" width="7" height="9" rx="1" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.4"/><path d="M13 12h11M13 17h11M13 25h22M13 30h22M13 35h14" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round"/><path d="M17 25v10" stroke="#93c5fd" stroke-width="1.4"/>`],
  'hi.html':['#64748b',`<rect x="7" y="18" width="16" height="22" rx="2" fill="#fff"/><rect x="25" y="8" width="16" height="32" rx="2" fill="#cbd5e1"/><path d="M28 13h10M28 18h10" stroke="#64748b" stroke-width="2" stroke-linecap="round"/><text x="24" y="33" font-size="12" font-weight="800" fill="#64748b" text-anchor="middle" font-family="Arial">:</text><path d="M10 14l6-6m0 0h-4.5m4.5 0v4.5" ${S}/>`],
  'pace.html':['#ec4899',`<circle cx="27" cy="27" r="13" fill="#fff"/><path d="M23 10h8M27 10v4M37 15l2.5-2.5" ${S}/><path d="M27 27v-7M27 27l5 3" stroke="#ec4899" stroke-width="2.6" stroke-linecap="round"/><path d="M5 21h7M3 28h8M6 35h6" ${S}/><circle cx="27" cy="27" r="2" fill="#fbcfe8"/>`],
  'osake.html':['#ec4899',`<path d="M9 13h18v25a3 3 0 01-3 3H12a3 3 0 01-3-3z" fill="#fff"/><path d="M9 18h18" stroke="#fbcfe8" stroke-width="3"/><path d="M27 19h3a4 4 0 014 4v5a4 4 0 01-4 4h-3" ${S}/><path d="M10 13c0-3 3-5 6-4 2-3 7-3 8 1 3 0 4 2 3 3" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="37" cy="37" r="8" fill="#fde68a" stroke="#fff" stroke-width="2.2"/><path d="M37 33v4l2.5 2" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>`],
  'hajiki.html':['#64748b',`<circle cx="24" cy="24" r="16" fill="#fff"/><path d="M8 24h32M24 24v16" stroke="#64748b" stroke-width="2.4"/><path d="M8 24a16 16 0 0132 0z" fill="#cbd5e1"/><path d="M8 24h32M24 24v16" stroke="#64748b" stroke-width="2.4"/><circle cx="24" cy="24" r="16" ${S}/><path d="M18 31h3M27 31h3" stroke="#64748b" stroke-width="2.6" stroke-linecap="round"/><path d="M21 17h6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`],
  'yakusu.html':['#3b82f6',`<path d="M24 17l-10 11M24 17l10 11M14 31l-5 6M14 31l5 6" stroke="#bfdbfe" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="13" r="8" fill="#fff"/><text x="24" y="16.5" font-size="9" font-weight="800" fill="#3b82f6" text-anchor="middle" font-family="Arial">12</text><circle cx="34" cy="30" r="6.5" fill="#fde68a" stroke="#fff" stroke-width="2"/><text x="34" y="33.5" font-size="9" font-weight="800" fill="#1e3a8a" text-anchor="middle" font-family="Arial">3</text><circle cx="14" cy="29" r="6" fill="#fff"/><text x="14" y="32.3" font-size="9" font-weight="800" fill="#3b82f6" text-anchor="middle" font-family="Arial">4</text><circle cx="9" cy="39" r="4.5" fill="#fde68a"/><circle cx="19" cy="39" r="4.5" fill="#fde68a"/><text x="9" y="42" font-size="7" font-weight="800" fill="#1e3a8a" text-anchor="middle" font-family="Arial">2</text><text x="19" y="42" font-size="7" font-weight="800" fill="#1e3a8a" text-anchor="middle" font-family="Arial">2</text>`],
  'subsc.html':['#10b981',`<rect x="7" y="9" width="34" height="31" rx="5" fill="#fff"/><path d="M7 17h34" stroke="#a7f3d0" stroke-width="3"/><path d="M15 6v6M33 6v6" ${S}/><path d="M21 23l7 4.5-7 4.5z" fill="#10b981"/><path d="M33 31a6 6 0 10-1.8 4.3" fill="none" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round"/><path d="M33.8 27.5l-.6 3.6-3.4-1.3" fill="none" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`],
  'tsumitate.html':['#10b981',`<rect x="8" y="30" width="7" height="10" rx="1.5" fill="#fff"/><rect x="19" y="24" width="7" height="16" rx="1.5" fill="#fff"/><rect x="30" y="16" width="7" height="24" rx="1.5" fill="#fff"/><rect x="30" y="16" width="7" height="9" rx="1.5" fill="#a7f3d0"/><rect x="19" y="24" width="7" height="5" rx="1.5" fill="#a7f3d0"/><path d="M8 24l11-7 9 3 12-11" ${S}/><path d="M34 9h6v6" ${S}/><circle cx="12" cy="13" r="5.5" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M12 10.5v5M10 13h4" stroke="#b45309" stroke-width="1.6" stroke-linecap="round"/>`],
  'kakutei.html':['#10b981',`<rect x="10" y="6" width="24" height="32" rx="3" fill="#fff"/><path d="M15 14h14M15 20h14M15 26h8" stroke="#a7f3d0" stroke-width="2.6" stroke-linecap="round"/><circle cx="33" cy="33" r="9" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M29 33l3 3 5-6" fill="none" stroke="#047857" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`],
  'sotsugyo-tani.html':['#3b82f6',`<path d="M24 8L5 16l19 8 19-8z" fill="#fff"/><path d="M13 20v8c0 3 5 6 11 6s11-3 11-6v-8l-11 5z" fill="#bfdbfe"/><path d="M40 17v10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="40" cy="29" r="2.4" fill="#fde68a"/><rect x="9" y="36" width="30" height="5" rx="2.5" fill="#fff"/><rect x="9" y="36" width="20" height="5" rx="2.5" fill="#fde68a"/>`],
  'renban.html':['#8b5cf6',`<circle cx="13" cy="13" r="5.5" fill="#fff"/><circle cx="13" cy="24" r="5.5" fill="#fff"/><circle cx="13" cy="35" r="5.5" fill="#fde68a"/><text x="13" y="16.3" font-size="9" font-weight="800" fill="#8b5cf6" text-anchor="middle" font-family="Arial">1</text><text x="13" y="27.3" font-size="9" font-weight="800" fill="#8b5cf6" text-anchor="middle" font-family="Arial">2</text><text x="13" y="38.3" font-size="9" font-weight="800" fill="#8b5cf6" text-anchor="middle" font-family="Arial">3</text><path d="M23 13h16M23 24h16M23 35h10" ${S}/>`],
  'schedule.html':['#f97316',`<circle cx="24" cy="24" r="17" fill="#fff"/><path d="M24 24V7a17 17 0 0 1 14.7 25.5z" fill="#fde68a"/><path d="M24 24l-14.7 8.5A17 17 0 0 1 24 7z" fill="#fed7aa"/><circle cx="24" cy="24" r="8" fill="#f97316"/><path d="M24 20v4l3 2" ${S} stroke-width="2"/>`],
  'jisshitsu-jikyu.html':['#10b981',`<circle cx="18" cy="21" r="11" fill="#fde68a" stroke="#fff" stroke-width="2.6"/><path d="M18 15v6l4 2" fill="none" stroke="#10b981" stroke-width="2.4" stroke-linecap="round"/><path d="M30 41l6-6 6 6M36 35v-12" ${S}/><path d="M6 40h18" ${S}/>`],
  'furima.html':['#10b981',`<path d="M8 20l16-8 16 8v16l-16 8-16-8z" fill="#fff"/><path d="M8 20l16 8 16-8M24 28v16" fill="none" stroke="#a7f3d0" stroke-width="2.4" stroke-linejoin="round"/><path d="M27 4h12l5 5v12L31 34l-17-17z" fill="#fde68a" stroke="#fff" stroke-width="2"/><circle cx="37.5" cy="10.5" r="2.4" fill="#10b981"/><path d="M26.5 13l3.5 4.5 3.5-4.5M30 17.5v7M26.8 19h6.4M26.8 22h6.4" fill="none" stroke="#047857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],
  'jikanwari.html':['#3b82f6',`<rect x="6" y="8" width="36" height="33" rx="4" fill="#fff"/><path d="M6 16h36" stroke="#bfdbfe" stroke-width="2.4"/><rect x="10" y="20" width="8" height="6" rx="1.5" fill="#fde68a"/><rect x="20" y="20" width="8" height="6" rx="1.5" fill="#bfdbfe"/><rect x="30" y="28" width="8" height="6" rx="1.5" fill="#a7f3d0"/><rect x="10" y="28" width="8" height="6" rx="1.5" fill="#fbcfe8"/><rect x="20" y="33" width="8" height="5" rx="1.5" fill="#bfdbfe"/><path d="M15 5v6M33 5v6" ${S}/>`],
  'shukatsu.html':['#f97316',`<rect x="9" y="6" width="26" height="35" rx="3" fill="#fff"/><path d="M15 15h14M15 21h14M15 27h8" stroke="#fdba74" stroke-width="2.4" stroke-linecap="round"/><rect x="17" y="3" width="10" height="6" rx="2" fill="#fed7aa"/><circle cx="35" cy="35" r="9" fill="#fde68a" stroke="#fff" stroke-width="2.6"/><path d="M35 30v5l3 2" fill="none" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>`],
  'giga.html':['#64748b',`<rect x="14" y="5" width="20" height="38" rx="4" fill="#fff"/><rect x="17" y="10" width="14" height="24" rx="1.5" fill="#cbd5e1"/><path d="M19 30v-3M23 30v-7M27 30v-11" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="38.5" r="1.8" fill="#cbd5e1"/><path d="M34 14a8 8 0 018 8M34 19a3.5 3.5 0 013.5 3.5" fill="none" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round"/>`],
  'hosuu.html':['#ec4899',`<path d="M15 9c4 0 6 4 6 9s-2 9-6 9-5-4-5-9 1-9 5-9z" fill="#fff"/><ellipse cx="15" cy="32" rx="4.5" ry="3.5" fill="#fff"/><path d="M33 16c4 0 5 4 5 9s-2 9-5 9-6-4-6-9 2-9 6-9z" fill="#fbcfe8" stroke="#fff" stroke-width="2"/><ellipse cx="33" cy="39" rx="4.5" ry="3.5" fill="#fbcfe8" stroke="#fff" stroke-width="2"/>`],
  'kansuji.html':['#8b5cf6',`<rect x="7" y="8" width="23" height="32" rx="3" fill="#fff"/><text x="18.5" y="22" font-size="11" font-weight="800" fill="#8b5cf6" text-anchor="middle" font-family="serif">壱</text><text x="18.5" y="35" font-size="11" font-weight="800" fill="#8b5cf6" text-anchor="middle" font-family="serif">萬</text><rect x="26" y="24" width="16" height="14" rx="3" fill="#ddd6fe" stroke="#fff" stroke-width="2.2"/><text x="34" y="34.5" font-size="8.5" font-weight="800" fill="#5b21b6" text-anchor="middle" font-family="Georgia,serif">XII</text>`],
  'mokuhyo-ten.html':['#3b82f6',`<rect x="8" y="7" width="26" height="34" rx="3" fill="#fff"/><path d="M13 15h10M13 21h14M13 27h8" stroke="#bfdbfe" stroke-width="2.4" stroke-linecap="round"/><circle cx="34" cy="32" r="9" fill="#fde68a" stroke="#fff" stroke-width="2.4"/><circle cx="34" cy="32" r="4.5" fill="#fff"/><circle cx="34" cy="32" r="1.8" fill="#3b82f6"/>`],
  'yukyu.html':['#f97316',`<rect x="7" y="10" width="28" height="28" rx="4" fill="#fff"/><path d="M7 17h28" stroke="#fed7aa" stroke-width="3"/><path d="M14 7v6M28 7v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M13 26l4 4 8-9" stroke="#f97316" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="35" cy="33" r="6" fill="#fde68a" stroke="#fff" stroke-width="2.2"/><path d="M35 23.5v2M35 40.5v2M25.5 33h2M42.5 33h2M28.3 26.3l1.4 1.4M41.7 39.7l-1.4-1.4M41.7 26.3l-1.4 1.4M28.3 39.7l1.4-1.4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`],
  'caffeine.html':['#ec4899',`<path d="M9 18h22v12a9 9 0 01-9 9h-4a9 9 0 01-9-9z" fill="#fff"/><path d="M31 21h3a4.5 4.5 0 010 9h-3" stroke="#fff" stroke-width="3" fill="none"/><path d="M7 42h26" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M15 8c-2 2.5 2 4 0 7M22 7c-2 2.5 2 4 0 7" stroke="#fbcfe8" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M38 6l-3 6h4l-3 6" stroke="#fde68a" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  'download.html':['#64748b',`<path d="M14 19a8 8 0 0115.4-3A6.5 6.5 0 1135 29H14a5 5 0 010-10z" fill="#fff"/><path d="M24 22v15" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><path d="M18.5 32l5.5 5.5 5.5-5.5" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 42h24" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="38" r="6" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M38 35v3l2 1.5" stroke="#64748b" stroke-width="1.6" fill="none" stroke-linecap="round"/>`],
  'shinpaku.html':['#ec4899',`<path d="M24 40C14 33 7 26 7 18a8.5 8.5 0 0117-3 8.5 8.5 0 0117 3c0 8-7 15-17 22z" fill="#fff"/><path d="M5 25h9l3-6 5 12 4-9 3 3h14" stroke="#fbcfe8" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  'enbun.html':['#ec4899',`<path d="M17 17h14l3 23a3 3 0 01-3 3H17a3 3 0 01-3-3z" fill="#fff"/><rect x="16" y="9" width="16" height="9" rx="3" fill="#fbcfe8" stroke="#fff" stroke-width="2"/><circle cx="21" cy="13.5" r="1.3" fill="#ec4899"/><circle cx="27" cy="13.5" r="1.3" fill="#ec4899"/><path d="M19 28h10M19 33h7" stroke="#fbcfe8" stroke-width="2.6" stroke-linecap="round"/><path d="M38 7l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1zM9 22l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#fff"/>`],
  'mizu.html':['#ec4899',`<path d="M12 12h20l-2.5 28a3 3 0 01-3 2.7h-9a3 3 0 01-3-2.7z" fill="#fff"/><path d="M14.3 25h15.4l-1.3 14.5a1.6 1.6 0 01-1.6 1.5h-9.6a1.6 1.6 0 01-1.6-1.5z" fill="#fbcfe8"/><path d="M38 9c3 4 5 7 5 9.5a5 5 0 01-10 0C33 16 35 13 38 9z" fill="#fff"/>`],
  'tsuhan.html':['#10b981',`<path d="M4 9h6l4.5 20h22L41 15H12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.5 17h26l-3.6 10H15.8z" fill="#fff"/><circle cx="18" cy="36.5" r="3.5" fill="#fff"/><circle cx="33" cy="36.5" r="3.5" fill="#fff"/><circle cx="37" cy="9" r="6" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M34.5 7.5l2.5 2.5 2.5-2.5M37 10v3.5M35 11.5h4" stroke="#10b981" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  'taishoku.html':['#f97316',`<rect x="5" y="10" width="30" height="30" rx="4" fill="#fff"/><path d="M5 18h30" stroke="#fed7aa" stroke-width="3"/><path d="M13 6v7M27 6v7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="10" y="23" width="6" height="5" rx="1.2" fill="#fdba74"/><rect x="18" y="23" width="6" height="5" rx="1.2" fill="#a7f3d0"/><rect x="26" y="23" width="5" height="5" rx="1.2" fill="#a7f3d0"/><rect x="10" y="31" width="6" height="5" rx="1.2" fill="#a7f3d0"/><path d="M33 28h10M39 23l5 5-5 5" stroke="#fde68a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  'kihaku.html':['#64748b',`<path d="M9 8h12M11 8v9l-6 18a4 4 0 003.8 5.2h14.4A4 4 0 0027 35l-6-18V8" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M8.2 30h17.6l1.2 4.5a3 3 0 01-2.9 3.5H9.9A3 3 0 017 34.5z" fill="#93c5fd"/><path d="M38 11c3 4.2 5 7.2 5 9.7a5 5 0 01-10 0c0-2.5 2-5.5 5-9.7z" fill="#fff"/><path d="M30 31h12M30 36h8" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round"/>`],
  'nimotsu.html':['#64748b',`<path d="M8 17l16-8 16 8v16l-16 8-16-8z" fill="#fff"/><path d="M8 17l16 8 16-8M24 25v16" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/><path d="M15.5 13.2l16 8v6" fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/><path d="M4 38h12M4 38l3-2.5M4 38l3 2.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`],
  'shiken-jikan.html':['#3b82f6',`<circle cx="24" cy="25" r="16" fill="#fff"/><path d="M24 25V9a16 16 0 0115.2 11z" fill="#93c5fd"/><path d="M24 25l-9.4 13A16 16 0 018 25z" fill="#fde68a"/><path d="M24 25V15M24 25l6 4" stroke="#1e3a8a" stroke-width="2.4" stroke-linecap="round"/><rect x="20" y="3" width="8" height="4" rx="1.5" fill="#fff"/>`],
  'shokuhi.html':['#10b981',`<path d="M7 24h34a17 15 0 01-34 0z" fill="#fff"/><path d="M13 24c1-5 5-8 11-8s10 3 11 8" fill="#fde68a"/><path d="M18 12c0-2 2-2 2-4M24 12c0-2 2-2 2-4M30 12c0-2 2-2 2-4" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="38" cy="36" r="7" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M35.5 33l2.5 3 2.5-3M38 36v4M36 37.5h4" stroke="#065f46" stroke-width="1.5" stroke-linecap="round" fill="none"/>`],
  'bonus.html':['#10b981',`<rect x="8" y="16" width="32" height="24" rx="3" fill="#fff"/><rect x="21" y="16" width="6" height="24" fill="#fde68a"/><rect x="6" y="12" width="36" height="7" rx="2" fill="#fff" stroke="#a7f3d0" stroke-width="1.5"/><rect x="21" y="12" width="6" height="7" fill="#fde68a"/><path d="M24 12c-3-5-9-6-9-2s6 2 9 2zM24 12c3-5 9-6 9-2s-6 2-9 2z" fill="#fde68a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><text x="14.5" y="33" font-size="10" font-weight="800" fill="#059669" text-anchor="middle" font-family="Arial">¥</text>`],
  'gasoline.html':['#10b981',`<path d="M6 31l4-9c1-2 2-3 4-3h14c2 0 3 1 4 3l4 9v6H6z" fill="#fff"/><path d="M13 22h17l2.5 7h-22z" fill="#a7f3d0"/><circle cx="13" cy="37" r="4" fill="#065f46" stroke="#fff" stroke-width="2"/><circle cx="30" cy="37" r="4" fill="#065f46" stroke="#fff" stroke-width="2"/><path d="M40 8c0 0-5 6-5 9.5a5 5 0 0010 0C45 14 40 8 40 8z" fill="#fde68a" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`],
  'pfc.html':['#ec4899',`<circle cx="24" cy="24" r="16" fill="#fff"/><path d="M24 24V8a16 16 0 0115.2 11z" fill="#fbcfe8"/><path d="M24 24l15.2-5A16 16 0 0130 38.8z" fill="#fde68a"/><circle cx="24" cy="24" r="5" fill="#ec4899"/>`],
  'fukushu.html':['#3b82f6',`<rect x="8" y="11" width="32" height="29" rx="4" fill="#fff"/><path d="M8 19h32" stroke="#3b82f6" stroke-width="2.5"/><path d="M16 8v6M32 8v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M30 29a6 6 0 11-2-4.5" stroke="#3b82f6" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M29 21v4h-4" stroke="#3b82f6" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  'iryohi.html':['#10b981',`<rect x="8" y="10" width="32" height="28" rx="4" fill="#fff"/><path d="M24 15v14M17 22h14" stroke="#10b981" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="36" r="8" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M33 33l3 3 3-3M36 36v4M33.5 38h5" stroke="#b45309" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  'juminzei.html':['#10b981',`<path d="M8 20L24 9l16 11z" fill="#fff"/><rect x="11" y="21" width="26" height="3" fill="#fff"/><path d="M14 25v10M21 25v10M28 25v10" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><rect x="9" y="36" width="24" height="4" rx="1.5" fill="#fff"/><circle cx="36" cy="35" r="8" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M33 31.5l3 3.5 3-3.5M36 35v4.5M33.5 37.5h5" stroke="#b45309" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  'insatsu.html':['#64748b',`<rect x="14" y="7" width="20" height="12" rx="1.5" fill="#fff"/><rect x="6" y="17" width="36" height="16" rx="4" fill="#fff"/><circle cx="36" cy="23" r="2" fill="#a7f3d0"/><rect x="13" y="28" width="22" height="14" rx="1.5" fill="#fde68a" stroke="#fff" stroke-width="2"/><path d="M17 33h14M17 37h9" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>`],
  'kanji.html':['#f97316',`<rect x="10" y="9" width="28" height="33" rx="4" fill="#fff"/><rect x="17" y="5" width="14" height="7" rx="2.5" fill="#fed7aa" stroke="#fff" stroke-width="2"/><path d="M15 21l2.5 2.5 4.5-4.5M15 30l2.5 2.5 4.5-4.5" fill="none" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 21h8M25 30h8" stroke="#fdba74" stroke-width="2.4" stroke-linecap="round"/><path d="M37 30v13M37 31h8l-2.5 3 2.5 3h-8" fill="#fde68a" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`],
  'ai.html':['#64748b',`<path d="M8 12a5 5 0 015-5h18a5 5 0 015 5v12a5 5 0 01-5 5H19l-7 6v-6h0a5 5 0 01-4-5z" fill="#fff"/><circle cx="16" cy="18" r="2" fill="#64748b"/><circle cx="22" cy="18" r="2" fill="#64748b"/><circle cx="28" cy="18" r="2" fill="#64748b"/><path d="M38 26l1.6 3.6L43 31l-3.4 1.6L38 36l-1.6-3.4L33 31l3.4-1.4z" fill="#fde68a"/><path d="M33 37l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z" fill="#fde68a"/>`],
  };
  const icon=f=>{const d=ICONS[f];return d?`<svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="${d[0]}"/>${d[1]}</svg>`:''};
  const card=(t,pre)=>`<a class="card has-ic" href="${pre}${t[0]}">${icon(t[0])}<div class="ct"><b>${t[1]}</b><span>${t[2]}</span></div></a>`;
  if(isTool){
    ls.set('bt-recent',[me].concat(ls.get('bt-recent').filter(f=>f!==me)).slice(0,6));
    const row=document.querySelector('.h1row');
    if(row){
      const fb=document.createElement('button');fb.type='button';fb.className='fav';
      const draw=()=>{const on=ls.get('bt-fav').includes(me);fb.textContent=on?'★ お気に入り':'☆ お気に入り';
        fb.classList.toggle('on',on);fb.setAttribute('aria-pressed',on)};
      fb.addEventListener('click',()=>{let f=ls.get('bt-fav');
        f=f.includes(me)?f.filter(x=>x!==me):f.concat(me);ls.set('bt-fav',f);draw()});
      draw();
      const hb=row.querySelector('.howto');
      const wrap=document.createElement('div');wrap.className='h1btns';
      row.appendChild(wrap);wrap.appendChild(fb);if(hb)wrap.appendChild(hb);
    }
  }
  const home=document.getElementById('home-favs');
  if(home){
    const pick=k=>ls.get(k).filter(known).map(f=>TOOLS.find(t=>t[0]===f));
    const fav=pick('bt-fav'),rec=pick('bt-recent').filter(t=>!fav.includes(t)).slice(0,4);
    let h='';
    if(fav.length)h+='<h2>★ お気に入り</h2><div class="grid">'+fav.map(t=>card(t,'tools/')).join('')+'</div>';
    else h+='<p class="note">💡 ツールのページで「☆ お気に入り」を押すと、ここにすぐ開けるように並びます（この端末だけに保存・登録不要）。</p>';
    if(rec.length)h+='<h2>🕘 最近使ったツール</h2><div class="grid">'+rec.map(t=>card(t,'tools/')).join('')+'</div>';
    if(fav.length||rec.length)h+='<h2>すべてのツール</h2>';
    home.innerHTML=h;
    // トップのカードにイラストを付け、1列⇔2列を切りかえ（選んだ形はこの端末に覚えておく）
    document.querySelectorAll('main .grid > a.card[href^="tools/"]:not(.has-ic)').forEach(a=>{
      const f=a.getAttribute('href').slice(6);if(!ICONS[f])return;
      const ct=document.createElement('div');ct.className='ct';while(a.firstChild)ct.appendChild(a.firstChild);
      a.classList.add('has-ic');a.insertAdjacentHTML('afterbegin',icon(f));a.appendChild(ct)});
    const sw=document.createElement('div');sw.className='viewsw';sw.setAttribute('role','group');sw.setAttribute('aria-label','ツールの並べかた');
    sw.innerHTML='<button type="button" data-v="list">☰ 1列</button><button type="button" data-v="two">▦ 2列</button>';
    home.before(sw);
    const setV=v=>{document.querySelectorAll('main .grid').forEach(g=>{g.classList.toggle('two',v==='two');g.classList.toggle('list',v!=='two')});
      sw.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
    let v='list';try{v=localStorage.getItem('bt-view')==='two'?'two':'list'}catch(e){}
    setV(v);
    sw.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setV(b.dataset.v);try{localStorage.setItem('bt-view',b.dataset.v)}catch(e){}});

    // 「やりたいこと」で探す相談検索とカテゴリ分け（AIや外部送信は使わず、下の言葉の辞書だけで判定。入力はどこにも送らない）
    const all=document.querySelector('main > .grid');
    if(all){
      const CATS=[['','すべて','🧰'],['money','お金','💰'],['univ','大学・勉強','🎓'],['date','日付・時間','📅'],['moji','文字','✏️'],['health','健康','💪'],['other','その他','🧩']];
      // 全角→半角、大文字→小文字、カタカナ→ひらがな にそろえて、「ワリカン」「わりかん」「ＧＰＡ」でも見つかるようにする
      const norm=x=>(x||'').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/\s+/g,' ').trim();
      // 言葉の辞書: [ふくまれていたら合う言葉（空白区切り）, 合う強さ, なぜ合うかの1行]
      const HINT={
        'warikan.html':[['割り勘 割勘 わりかん 飲み会 のみかい 打ち上げ 宴会 会費 集金 幹事 1人いくら 一人いくら ひとりいくら 1人あたり 一人あたり 人で 人の 等分 分ける',3,'合計金額を人数で分けて、1人いくら集めればいいかがわかります'],
          ['立て替え 立替 精算 せいさん 旅行 送金 返す 払った',3,'だれがだれにいくら返せばいいかを、少ない送金回数で出せます']],
        'nenshu-kabe.html':[['年収の壁 壁 103万 106万 123万 130万 150万 160万 178万 扶養 年末まで あといくら 働ける 稼げる 稼いで 上限 超えない 親の 勤労学生 所得税 税金がかから',4,'今年あといくら働けるか、扶養や税金の「壁」までの残りがわかります'],
          ['バイト 年収 月収 稼ぎ 時給 週',1.5,'バイトの年収を出して、年収の壁まであといくらか確かめられます']],
        'jikyu-gekkyu.html':[['時給 月給 日給 年収 月収 給料 給与 換算 求人 残業代 割増',3,'時給から月給・年収を、月給から時給を計算できます']],
        'kinmu-jikan.html':[['勤務時間 シフト 実働 休憩 出勤 退勤 何時から 何時まで 何時間働 深夜 夜勤 残業 給料計算 今月の給料',3,'出勤・退勤の時刻から実働時間と給料、1か月のシフトから月給を出せます'],
          ['バイト 時から 時まで',1.5,'バイトの勤務時間と給料を計算できます']],
        'shohizei.html':[['消費税 税込 税抜 税込み 税抜き 内税 外税 軽減税率 8% 10% 税金いくら',3,'税込⇔税抜の計算や、10%と8%がまざった合計を出せます']],
        'waribiki.html':[['割引 わりびき 割り引 オフ off セール 値引 半額 割引き 何割 %引 円引 クーポン 値下げ 特価 安く 2点目',3,'〇%オフ・〇割引・〇円引きのあとの値段と、いくら得かがわかります']],
        'nissu.html':[['何日 あと何日 締め切り しめきり 〆切 期限 日後 日前 カウントダウン 記念日 までの日数 期間 営業日 提出日 試験日 テストまで 日まで',3,'〇日後の日付や、締め切り・試験まであと何日かを数えられます']],
        'nenrei.html':[['年齢 何歳 なんさい 干支 えと 誕生日 生まれ 数え年 厄年 年男 年女 入学年 卒業年 何年卒',3,'生年月日から満年齢・干支・入学や卒業の年がわかります']],
        'wareki.html':[['和暦 西暦 令和 平成 昭和 大正 明治 元号 年号 何年生まれ 年は何年 早見表',3,'西暦と令和・平成・昭和をすぐ変換できます']],
        'gpa.html':[['gpa 成績 単位 卒業 進級 履修 評定 秀 優 良 可 留年 必修',3,'成績からGPAと、卒業・進級まであと何単位かがわかります']],
        'heikin.html':[['平均 平均点 合計 偏差値 点数 何点 目標点 得点 中央値 テスト 試験の点 標準偏差 順位',3,'点数の合計・平均・偏差値と、目標の平均まであと何点かがわかります']],
        'moji-count.html':[['文字数 字数 何文字 何字 文字 レポート 作文 感想文 小論文 エントリーシート es 志望動機 自己pr 原稿用紙 投稿 ツイート 字以内 字程度',3,'レポートやESの文字数、原稿用紙の枚数を数えられます']],
        'zenkaku.html':[['全角 半角 ぜんかく はんかく 英数字 カタカナを半角 半角に 全角に 文字化け',3,'英数字・記号・カタカナの全角と半角をまとめて変換できます']],
        'romaji.html':[['ローマ字 パスポート ヘボン 英語表記 名前を英語 アルファベット 英字 ローマ字表記',3,'名前をパスポートと同じヘボン式のローマ字にできます']],
        'password.html':[['パスワード 暗証 pass セキュリティ ログイン アカウント 推測されない',3,'推測されにくいパスワードを作ったり、強さを確かめたりできます']],
        'qr.html':[['qr qrコード wi-fi wifi わいふぁい 連絡先 名刺 url 二次元コード',3,'URL・Wi-Fi・連絡先をQRコードにして、読み取ってもらえます']],
        'bmi.html':[['bmi 体重 身長 ダイエット 痩せ やせ 太り 肥満 適正体重 標準体重 健康診断 kg cm 何キロ',3,'身長と体重からBMIと適正体重、目標まであと何kgかがわかります']],
        'tani-henkan.html':[['単位 インチ inch センチ ポンド フィート マイル ヤード 華氏 摂氏 ℉ 坪 畳 平米 ㎡ オンス リットル 合 何センチ 換算',2.5,'cm・インチ・kg・ポンド・℃・℉・坪・畳などを一度に変換できます']],
        'chusen.html':[['抽選 くじ くじ引き ランダム 順番 グループ分け チーム分け 班分け 席替え 当選 当たり だれが 誰が 決める ルーレット',3,'名前を入れて、当選者・順番・グループをくじ引きで決められます']],
        'hikkoshi.html':[['引っ越し 引越し ひっこし 初期費用 賃貸 家賃 敷金 礼金 仲介手数料 日割り 前家賃 部屋を借り 一人暮らし 新生活 入居 契約金 部屋探し 物件',3,'家賃から、敷金・礼金・仲介手数料などを足した初期費用の合計がわかります']],
        'shogakukin.html':[['奨学金 しょうがくきん 返済 返還 jasso 日本学生支援機構 第一種 第二種 貸与 借りた 毎月いくら返す 何年で返す 繰り上げ返済 繰上返還 利息 学生ローン 教育ローン',3,'借りた奨学金の総額から、毎月の返済額と利息、繰り上げ返済の効果がわかります']],
        'percent.html':[['パーセント % ％ 何% 何パーセント 割合 わりあい 百分率 歩合 何割 割分厘 増減率 増加率 減少率 前年比 前月比 伸び率 値上げ率 何倍 比率 得点率 正答率 達成率 計算式',3,'〇は〇の何%、〇の〇%はいくら、増減率・前年比などの割合をすぐ計算できます']],
        'anki.html':[['暗記 あんき 暗記カード 単語帳 たんごちょう フラッシュカード 単語 英単語 古文単語 用語 覚える 覚えたい 覚えられない おぼえる 一問一答 小テスト 単語テスト 語彙 条文 年号 暗記アプリ',3,'表と裏のカードを作って、まだ覚えていないカードだけをくり返し出題できます'],
          ['資格 試験 テスト 英検 toeic 宅建 簿記',1,'試験に出る用語や単語を、めくるカードで覚えられます']],
        'tanka.html':[['単価 たんか 単価比較 どっちが安い どちらが安い どれが安い 安いのは 100gあたり 100グラムあたり 1個あたり 1枚あたり 1本あたり 1mlあたり グラム単価 まとめ買い 大容量 詰め替え つめかえ コスパ 割安 お得 業務スーパー 特売 箱買い セット 何個入り',3,'値段と内容量から100gあたり・1個あたりの値段を出して、どれがいちばん安いかくらべられます'],
          ['スーパー 買い物 ドラッグストア 通販 円 g ml',1,'量がちがう商品の値段を、同じ量あたりでくらべられます']],
        'loan.html':[['ローン ろーん マイカーローン 自動車ローン カーローン オートローン ショッピングローン 教育ローン 学資ローン 借入 借り入れ 借りる 返済額 毎月の返済 返済総額 元利均等 元金均等 ボーナス払い 頭金 年利 金利 利息 何年で返す 車を買う 車の購入 バイクを買う',3,'借りる金額・金利・期間から、毎月の返済額と利息の合計を計算できます'],
          ['車 バイク 年 % 万円',1,'ローンで買うときの毎月の返済額と総額がわかります']],
        'kinenbi.html':[['記念日 きねんび 付き合って 付き合った日 交際 何日目 なんにちめ 100日記念 100日目 1000日 か月記念 ヶ月記念 カ月記念 周年 結婚記念日 入籍 誕生日 たんじょうび 誕生日まで バースデー 推しの誕生日 カップル 彼氏 彼女 記念',3,'はじまりの日から今日で何日目か、100日・〇か月・〇周年の記念日と、誕生日まであと何日かがわかります'],
          ['あと何日 何日たった 日',1,'記念日や誕生日まであと何日かを数えられます']],
        'eigo-words.html':[['英文 英作文 えいさくぶん ワードカウント わーどかうんと words word 単語数 語数 英単語の数 エッセイ essay 英検 えいけん ielts toefl ライティング 要約 意見論述 何語 語以上',3,'英作文を貼りつけると、単語数（words）と目標の語数まであと何語かがすぐわかります'],
          ['英語 えいご 数える 文字数',1,'英語の文の単語数・文の数を数えられます']],
        'counter.html':[['数取り かずとり 数取り器 カウンター かうんたー カチカチ 数える かぞえる 数を数え 人数を数え 何人来た 来場者 来客数 交通量 通行量 調査 野鳥 回数を数え 正の字',3,'大きなボタンをタップして人数や回数を数え、合計と割合も出せます'],
          ['人数 回数 何回',1,'タップで人数や回数を数えられます']],
        'sankou.html':[['参考文献 さんこうぶんけん 引用文献 文献リスト 参考資料 出典 しゅってん 書き方 卒論 卒業論文 そつろん 論文 引用 判例の書き方 判例 はんれい 民集 判時 apa 五十音順',3,'本・論文・Webページ・判例の情報を入れると、参考文献の書き方に整えて並べます'],
          ['レポート ゼミ 文献 本 webページ url',1,'レポートの最後に書く参考文献リストを作れます']],
        'rirekisho.html':[['履歴書 りれきしょ 学歴 がくれき 職歴 入学年 卒業年 入学 卒業 何年卒 何年に卒業 卒業見込み 早生まれ はやうまれ 浪人 留年 年表 学歴の書き方 エントリーシート',3,'生年月日から、履歴書に書く入学・卒業の年月を西暦・和暦で出します'],
          ['就活 しゅうかつ 転職 応募 西暦 和暦 平成 令和',1,'履歴書の学歴の年を自動で計算できます']],
        'hi.html':[['比 比例式 ひれいしき 比の計算 比をかんたん 簡単な比 比を簡単 最大公約数 比で分け 縮尺 しゅくしゃく 地図 実際の距離 25000 地形図 リサイズ 縦横比 アスペクト比 拡大 縮小 コピー 倍率 a4 a3 b5 画像のサイズ px ピクセル',3,'比例式のx、かんたんな比、地図の縮尺、画像や紙の拡大・縮小を計算できます'],
          ['算数 数学 宿題 :',1,'比や比例式の計算を、式つきで出せます']],
        'pace.html':[['ペース ぺーす キロ km キロ何分 キロを 1kmあたり 1キロ ランニング ジョギング ウォーキング マラソン フルマラソン ハーフ ハーフマラソン 10km 5km 予想タイム 目標タイム サブ4 サブ3 ラップ 通過タイム 走る 走った 歩く 歩いた 何分で',3,'距離とタイムから1kmあたりのペースと時速、目標タイムに必要なペースやマラソンの予想タイムがわかります']],
        'osake.html':[['お酒 酒 アルコール 純アルコール アルコール量 何グラム 分解 抜ける 抜けるまで 何時間 アルコールが残 翌日 次の日 朝 運転 飲酒運転 二日酔い ビール チューハイ ストロング ハイボール 日本酒 ワイン 焼酎 ウイスキー 梅酒 飲み会 飲みすぎ 適量',3,'飲んだお酒の純アルコール量と、体重から分解にかかる時間のめやすがわかります（運転はしないで）']],
        'hajiki.html':[['はじき みはじ 速さ 時速 分速 秒速 距離 道のり きょり 何時間かかる 何分かかる かかる時間 到着 着く時間 何時に着く km/h 単位の換算 算数 宿題 新幹線 車で 自転車で 歩いて',3,'速さ・距離・かかる時間を途中の式つきで計算し、時速・分速・秒速もなおせます']],
        'yakusu.html':[['最大公約数 最小公倍数 公約数 公倍数 gcd lcm 素因数分解 素因数 約数 素数 すだれ算 連除法 互除法 ゆーくりっど 約分 通分 分母をそろえ 既約分数 帯分数',3,'最大公約数・最小公倍数・素因数分解・約分・通分を、途中の式つきで出せます'],
          ['算数 数学 宿題 分数 spi 中学受験 わり切れる 倍数',1,'約数や倍数の計算を、式つきでたしかめられます']],
        'subsc.html':[['サブスク さぶすく サブスクリプション 定額 月額 年額 年払い 月払い 解約 見直し 固定費 動画配信 音楽配信 ネトフリ アマプラ プライム 会員費 毎月かかる 引き落とし',3,'サブスクの1か月・1年の合計と、やめたら浮くお金がわかります'],
          ['節約 せつやく 毎月 使ってない アプリ',1,'毎月かかっている定額サービスを洗い出して見直せます']],
        'kakutei.html':[['確定申告 かくていしんこく 申告 副業 ふくぎょう 20万 20万円 住民税の申告 還付 かんぷ 戻ってくる 源泉徴収 年末調整 かけもち 掛け持ち ダブルワーク 2か所 途中でやめた 退職 経費 雑所得 せどり ぶろぐ あふぃりえいと らいたー ふりーらんす 税務署 e-tax ばれる',3,'副業やバイトのかけもちで、確定申告が必要かどうかがわかります'],
          ['税金 ぜいきん 所得税 申告',1,'確定申告が必要か、税金が戻るかのめやすがわかります']],
        'sotsugyo-tani.html':[['卒業 そつぎょう 卒業要件 卒業単位 必要単位 必要な単位 あと何単位 単位足りる 単位が足りな 単位不足 進級 しんきゅう 進級条件 留年 りゅうねん 必修 専門必修 教養 選択科目 履修 りしゅう 履修登録 cap きゃっぷ 124単位 何単位',3,'卒業に必要な単位があと何単位か、足りない区分がわかります'],
          ['大学 だいがく 単位 たんい 学期',1,'卒業までに1学期に何単位取ればいいかのめやすがわかります']],
        'renban.html':[['連番 れんばん 通し番号 番号をふる 番号を振る ゼロうめ ゼロ埋め 0埋め 001 丸数字 第1回 第〇回 問1 オートフィル 一覧を作 リスト 日付の一覧 日付を並べ 毎週月曜 平日だけ 繰り返し くり返し 何回も',3,'「第1回〜」「001〜」の連番や、毎日・毎週の日付の一覧をすぐ作ってコピーできます'],
          ['エクセル excel スプレッドシート 予定表 シフト表',1,'表に貼りつける連番や日付の列を、スマホで作れます']],
        'schedule.html':[['タイムスケジュール スケジュール 1日の予定 一日の予定 1日の流れ 生活リズム 生活習慣 円グラフ 24時間 時計 ルーティン 夏休みの計画 計画表 すきま時間 空き時間 睡眠時間 勉強時間 何時間勉強 1日の過ごし方',3,'1日の予定を24時間の円グラフにして、睡眠・勉強・空き時間の合計がわかります'],
          ['平日 休日 予定 よてい 朝 夜',1,'平日と休日の1日の過ごし方を円グラフでくらべられます']],
        'jisshitsu-jikyu.html':[['実質時給 本当の時給 じっしつ 交通費 交通費なし 交通費が出な 移動時間 通勤時間 通勤 遠い 近い どっちのバイト どっちが得 バイト比較 バイトをくらべ 研修期間 研修中 深夜手当 まかない',3,'交通費・移動時間・研修をふくめた本当の時給で、バイトをくらべられます'],
          ['時給 バイト 求人 片道',1,'時給が高いバイトと近いバイト、どっちが得か計算できます']],
        'giga.html':[['ギガ ぎが ギガ不足 ギガが足りな データ量 でーたりょう 通信量 何gb 何ギガ gb ぎがばいと 容量 プラン 格安sim 速度制限 ギガ減る 動画 何時間 youtube ゆーちゅーぶ tiktok 20gb 3gb 1gb',3,'1か月に使うデータ量（ギガ）のめやすと、プランで足りるかがわかります'],
          ['スマホ すまほ wi-fi わいふぁい 携帯 けいたい',1,'動画やSNSの時間から、スマホのギガをどれくらい使うかわかります']],
        'tsumitate.html':[['つみたて 積立投資 積み立て投資 つみたて投資 nisa 新nisa にーさ つみたて投資枠 成長投資枠 投資信託 インデックス オルカン s&p500 複利 利回り 年利 運用 資産運用 72の法則 2倍になる 将来いくら 老後',3,'毎月の積立額と年利から、将来いくらになるかと新NISAの枠がわかります'],
          ['投資 とうし 増やす お金を増やし 1000万 2000万 毎月 年',1,'つみたて投資で将来いくらになるかのめやすを計算できます']],
        'furima.html':[['フリマ ふりま フリマアプリ メルカリ めるかり ラクマ らくま ヤフーフリマ ペイペイフリマ 手数料 販売手数料 送料こみ 送料込み 利益 利益率 仕入れ 仕入れ値 せどり 転売 出品 値下げ 値下げ交渉 売上金 手元に残る いくら残る 赤字',3,'フリマで売ったときの手数料・送料を引いた利益と、ほしい利益から売る値段がわかります'],
          ['売る うる 不用品 中古 古着 梱包',1,'フリマで売ると手元にいくら残るか計算できます']],
        'jikanwari.html':[['時間割 じかんわり 時間わり 時間割表 時間割作成 時間割アプリ 履修登録 履修 りしゅう コマ数 何コマ 全休 空きコマ 1限 2限 3限 4限 5限 前期 後期 授業の予定 時間割の画像 ロック画面',3,'授業名・教室・単位を入れて、色分けした時間割を作り、画像で保存できます'],
          ['大学 授業 じゅぎょう 教室 単位 時限 曜日',1,'大学の時間割と単位の合計をスマホで作れます']],
        'shukatsu.html':[['就活 しゅうかつ 就職活動 エントリー エントリーシート es es締め切り esの締め切り webテスト spi 玉手箱 適性検査 面接 一次面接 二次面接 最終面接 説明会 インターン 選考 内定 お祈り 志望度 マイページ 何社 締め切り管理 就活スケジュール 就活の予定',3,'会社ごとのES・Webテスト・面接の締め切りを、近い順に「あと〇日」で管理できます'],
          ['締め切り しめきり 予定 よてい スケジュール カレンダー',1,'就活の締め切りと選考の段階をまとめて管理できます']],
        'hosuu.html':[['歩数 ほすう 何歩 万歩 1万歩 8000歩 歩数計 万歩計 歩幅 歩いた距離 何km歩 歩くと何kcal 歩いたカロリー 消費カロリー ウォーキング 散歩 ひと駅 何歩歩',3,'歩数から距離・時間・消費カロリー、距離や時間から何歩かがわかります']],
        'kansuji.html':[['漢数字 かんすうじ 大字 だいじ 壱 弐 参 萬 漢字で書く 数字を漢字 金額の書き方 金壱萬円也 円也 ご祝儀 ご祝儀袋 のし袋 中袋 香典 領収書 ローマ数字 ろーますうじ 縦書き 位取り 二〇二六 百二十三',3,'数字を漢数字・大字（壱萬）・金額の書き方・ローマ数字にしたり、もどしたりできます']],
        'mokuhyo-ten.html':[['目標点 期末 期末テスト 期末試験 何点取れば 何点とれば 何点必要 単位がもらえる 単位とれる 落単 平常点 出席点 レポート 中間 成績 評価 シラバス 割合 60点 可 優 秀 逆算',3,'平常点やレポートの割合と点数から、期末で何点取れば単位・A・Sになるかを逆算します']],
        'yukyu.html':[['有給 有休 ゆうきゅう 有給休暇 年次有給休暇 年休 有給何日 有給の日数 有給はいつ 有給もらえる 有給がない 付与 付与日 比例付与 バイトの有給 パートの有給 有給の時効 有給が消える くりこし 繰り越し 年5日 5日取得 半年 入社 労働基準法',3,'入社日と週の勤務日数から、有給がいつ何日もらえるかと、今使える日数・消える日がわかります']],
        'caffeine.html':[['カフェイン かふぇいん カフェインの量 カフェイン何mg 何mg 400mg カフェインのとりすぎ 過剰摂取 カフェイン中毒 コーヒー何杯 コーヒーの飲みすぎ 紅茶 緑茶 玉露 エナジードリンク レッドブル モンスター 眠れない 寝る前 夕方 半減期 妊娠中 授乳中 デカフェ',3,'コーヒーやお茶、エナジードリンクの杯数から、1日のカフェインの量と寝るときに残る量がわかります']],
        'download.html':[['ダウンロード だうんろーど ダウンロード時間 アップロード 何分かかる 何時間かかる 終わらない おそい 遅い 回線速度 通信速度 mbps gbps mb/s メガビット メガバイト 実効速度 光回線 ゲームのダウンロード アップデート アプデ 容量 50gb 100gb 換算',3,'ファイルのサイズと回線の速さから、ダウンロードにかかる時間や必要な速さがわかります']],
        'shinpaku.html':[['心拍数 しんぱくすう 心拍 脈拍 みゃくはく 脈 カルボーネン 目標心拍数 最大心拍数 220-年齢 安静時心拍数 心拍数ゾーン 脂肪燃焼 有酸素 運動強度 何拍 スマートウォッチ ジョギングの心拍数',3,'年齢と安静時心拍数から、運動中にめざす心拍数と強さごとのゾーンがわかります']],
        'enbun.html':[['塩分 えんぶん 塩 しお 食塩 食塩相当量 ナトリウム なとりうむ mg 何グラム 換算 2.54 栄養成分表示 減塩 げんえん 高血圧 しょっぱい 塩分のとりすぎ 1日の塩分 目標量 ラーメンの塩分 カップめん',3,'ナトリウム（mg）を食塩（g）に直し、1日の塩分を目標量とくらべられます']],
        'mizu.html':[['水 みず 水分 すいぶん 水分補給 1日に飲む水 水を飲む 何リットル 2リットル 1.2リットル 飲む量 熱中症 脱水 のどがかわく 汗 部活 運動のあと 水分不足 ペットボトル何本',3,'1日に飲む水のめやすと、汗をかいた日に足す量、今日飲んだ量の記録ができます']],
        'tsuhan.html':[['通販 つうはん ネット通販 ネットショッピング 実質価格 実質 送料 送料無料 送料込み ポイント還元 還元率 ポイント何倍 クーポン どこで買う どの店が安い どこが安い 最安 最安値 ショップ くらべ 比較 代引き',3,'お店ごとの値段・送料・クーポン・ポイントをふくめて、どこで買うのがいちばん安いかくらべられます']],
        'taishoku.html':[['退職 たいしょく 退職日 有給消化 有給を使い切る 有給休暇を消化 最終出勤日 最終出社日 いつまで出勤 逆算 引きつぎ 引き継ぎ 退職を伝える いつ言う 何日前 2週間前 1か月前 民法 627条 就業規則 退職届 退職願 辞める やめる 転職 バイトをやめる',3,'退職日と残りの有給から、最終出勤日と退職を伝える日のめやすがわかります']],
        'kihaku.html':[['希釈 きしゃく うすめる 薄める 薄め方 何倍にうすめる 10倍 100倍 1000倍 原液 水で割る 濃度 ppm パーセント 0.05% 0.1% 消毒液の作り方 塩素系漂白剤 ハイター キッチンハイター 次亜塩素酸ナトリウム キャップ何杯 洗剤 肥料 液肥 めんつゆ',3,'〇倍・〇%にうすめるのに、原液と水が何mlかとキャップ何杯分かがわかります']],
        'nimotsu.html':[['荷物 にもつ サイズ 何サイズ 60サイズ 80サイズ 100サイズ 120サイズ 140サイズ 160サイズ 3辺の合計 三辺 ダンボール 段ボール 箱の大きさ 宅配便 送料 発送 フリマ 送る 引っ越し 実家に送る',3,'荷物の3辺の合計と重さから何サイズか、あと何cmで次のサイズかがわかります']],
        'shiken-jikan.html':[['時間配分 じかんはいぶん 試験 しけん 試験時間 1問あたり 1問何分 何分 時間が足りない 見直し 大問 配点 模試 過去問 toeic リーディング spi 資格試験 期末試験 共通テスト',3,'試験時間と問題数から1問あたり何分か、大問ごとの時間割がわかります']],
        'shokuhi.html':[['食費 しょくひ 自炊 じすい 外食 コンビニ 中食 お弁当 弁当 節約 食費を減らす 食費をへらす 1か月の食費 食費いくら 一人暮らし 学食 ランチ 料理 自炊は得 時給換算',3,'外食・コンビニ・自炊の食費と、自炊にすると浮くお金がわかります']],
        'bonus.html':[['ぼーなす ボーナス 賞与 しょうよ ボーナスの手取り 賞与の手取り 冬のボーナス 夏のボーナス ボーナスから引かれる 賞与の所得税 算出率 ボーナスの税金 ボーナス いくら引かれる',3,'ボーナスの額面から、社会保険料と所得税を引いた手取りがわかります']],
        'gasoline.html':[['がそりん ガソリン ガソリン代 燃費 ねんぴ 交通費 車 くるま ドライブ 高速代 高速料金 駐車場代 割り勘 わりかん 帰省 旅行 往復 何リットル 電車と車 マイカー通勤 1kmあたり',3,'距離と燃費から、ガソリン代と1人あたりの交通費がわかります']],
        'pfc.html':[['pfc PFC pfcバランス マクロ マクロ栄養素 たんぱく質 タンパク質 たんぱく質何g タンパク質何g プロテイン 脂質 炭水化物 糖質 栄養バランス 三大栄養素 何gとれば 筋トレの食事 減量の食事 増量 バルクアップ 食事管理',3,'目標カロリーから、たんぱく質・脂質・炭水化物を1日何gとればいいかがわかります'],
          ['ダイエット 食事 カロリー 栄養 えいよう',1,'目標カロリーとPFCバランスから1日の量がわかります']],
        'fukushu.html':[['復習 ふくしゅう 復習日 復習のタイミング 復習の間隔 いつ復習 何日後に復習 忘却曲線 エビングハウス 分散学習 間隔反復 スペースドリピティション 暗記 記憶 忘れない 覚え方 単語 英単語 資格勉強 受験勉強 テスト勉強',3,'勉強した日から、1・3・7・14・30日後などの復習日を自動で出し、今日やる復習がわかります'],
          ['勉強 カレンダー スケジュール 予定',1,'復習の予定をカレンダーで管理できます']],
        'iryohi.html':[['医療費控除 いりょうひこうじょ 医療費 いりょうひ 医療費が10万 10万円をこえ 医療費いくら戻る 戻ってくる 還付 かんぷ 還付金 セルフメディケーション セルフメディケーション税制 市販薬 ドラッグストア 領収書 通院 入院 出産費用 歯医者 歯の矯正 不妊治療',3,'1年の医療費から、医療費控除でいくら戻るかのめやすがわかります'],
          ['確定申告 税金 控除 病院',1,'医療費控除で戻る所得税・住民税のめやすがわかります']],
        'juminzei.html':[['住民税 じゅうみんぜい 住民税いくら 住民税の計算 市民税 県民税 区民税 特別徴収 普通徴収 天引き 6月から 住民税が引かれる 新社会人 2年目 手取りが減る 住民税 非課税 住民税がかからない 110万 119万 均等割 所得割 森林環境税 住民税決定通知書 納付書',3,'前の年の年収から、住民税の1年の金額と毎月の天引きがわかります'],
          ['税金 手取り 給料 新社会人',1,'住民税の毎月の天引きと、2年目にいくら引かれるかがわかります']],
        'insatsu.html':[['いんさつ 印刷 プリント 印刷枚数 紙の枚数 両面印刷 両面 2in1 4in1 集約印刷 割り付け コピー代 印刷代 コンビニ印刷 白黒 カラー レジュメ 資料 論文 部数 何枚',3,'ページ数と部数から、紙の枚数と印刷の料金がわかります']],
        'kanji.html':[['幹事 かんじ 出欠 しゅっけつ 出席 参加者 参加者リスト 名簿 メンバー 人数集計 未回答 返事 旅行の計画 合宿 送別会 歓迎会 忘年会 新年会 bbq イベント 準備 段取り',3,'イベントごとに参加者と出欠をまとめて、参加人数や未回答の人を自動で数えます']],
        'chokin.html':[['貯金 ちょきん 貯める 貯めたい ためる 積立 積み立て つみたて 目標額 毎月いくら いつ貯まる 貯まる 留学費 nisa 利息 複利 へそくり',3,'毎月いくら貯めればいつ目標に届くか、期限から毎月の金額を逆算できます']],
        'bunkatsu.html':[['分割 分割払い 分割手数料 リボ リボ払い リボルビング 手数料 実質年率 クレジットカード クレカ カード払い 何回払い 回払い 毎月の支払い ローン 金利',3,'カードの分割払い・リボ払いで、毎月の支払額と手数料の合計を出せます']],
        'suimin.html':[['睡眠 すいみん 寝る時間 寝る時刻 何時に寝 何時に起き 起きる時間 起きたい 早起き 寝坊 目覚め 目覚まし アラーム 90分 睡眠サイクル 仮眠 昼寝 夜ふかし 徹夜 眠い ねむい',3,'起きたい時刻から何時に寝ればいいか、すっきり起きられる時刻がわかります']],
        'benkyo-keikaku.html':[['勉強計画 勉強の計画 スケジュール 計画 計画表 ノルマ 1日何ページ 1日何問 何ページ 何問 逆算 問題集 参考書 テキスト 資格 資格試験 検定 宅建 簿記 toeic 受験 定期テスト 期末 中間 過去問 間に合う 終わらせ',3,'試験日までの日数から、1日に何ページ・何問やればいいかと毎日の予定表を作れます']],
        'tedori.html':[['手取り てどり 額面 がくめん 手取り額 実際にもらえる 振り込まれる 天引き 社会保険料 健康保険料 厚生年金 所得税 住民税 税金いくら 初任給 新社会人 月給 年収',3,'額面の月給・年収から、税金と社会保険料を引いた手取りがわかります']],
        'denki.html':[['電気代 でんきだい 電気料金 電気 でんき 光熱費 家電 エアコン クーラー 暖房 冷房 ドライヤー こたつ 電子レンジ ストーブ ホットカーペット 電気毛布 冷蔵庫 ワット w kwh 節電 つけっぱなし',3,'家電のW数と使う時間から、1日・1か月・1年の電気代がわかります']],
        'jisa.html':[['時差 じさ 世界時計 海外 日本時間 現地時間 現地 サマータイム 夏時間 留学 海外旅行 フライト 到着 ニューヨーク ロンドン パリ ハワイ ロサンゼルス シドニー ソウル 国際電話 海外の会議 オンライン会議 配信 時間帯',3,'日本時間と海外の時間を、サマータイムもふくめて変換できます']],
        'seikei.html':[['改行 かいぎょう 改行を消 改行削除 空白 スペース 空白を消 置換 置き換え 置きかえ 一括 pdf pdfからコピー コピペ 貼り付け 整形 整える 句読点 、。 ，． 表記ゆれ 1行に',3,'改行や空白をまとめて消したり、PDFからコピーした文をつなぎ直したり、文字を置きかえたりできます']],
        'youbi.html':[['曜日 何曜日 なんようび 何曜 カレンダー 祝日 休日 振替休日 祝日一覧 連休 3連休 ゴールデンウィーク gw シルバーウィーク 第1 第2 第3 第4 第5 第何 毎月第 定休日 ゴミの日 万年カレンダー',3,'日付から曜日がわかり、第〇曜日の一覧や祝日・連休つきのカレンダーも見られます']],
        'kiso-taisha.html':[['基礎代謝 代謝 消費カロリー カロリー kcal キロカロリー 摂取カロリー 1日の 何キロカロリー ダイエット 減量 痩せたい やせたい 痩せる 太りたい 増量 目標体重 運動 消費 ジョギング ウォーキング メッツ',3,'基礎代謝と1日の消費カロリー、目標体重までに1日何kcal食べればいいかがわかります']],
        'seikatsuhi.html':[['生活費 一人暮らし ひとり暮らし 家計 家計簿 予算 やりくり 仕送り 食費 光熱費 水道光熱費 通信費 固定費 節約 毎月いくら 月いくら 赤字 新生活 上京 生活できる',3,'家賃・食費・光熱費などの1か月の予算と、手取りに対する割合・毎月の残りがわかります']],
        'speech.html':[['スピーチ 発表 プレゼン 原稿 読み上げ 読む時間 何分 何文字 文字数 分スピーチ 1分 3分 5分 自己紹介 面接 ゼミ 卒論発表 朗読 あいさつ 挨拶 結婚式 時間配分 話す速さ 早口',3,'原稿を読むと何分かかるか、〇分のスピーチなら何文字書けばいいかがわかります']],
        'jikan-keisan.html':[['後は何時 分後は 時間後は 分後は何時 何時何分 時間の計算 時間の足し算 時間の引き算 時間の合計 合計時間 何時間何分 何分後 何時間後 何時になる 何時に 分後 時間後 時刻 経過時間 かかる時間 動画の長さ 再生時間 曲の長さ 60進法 小数 7.5時間 勉強時間の合計',3,'〇時間〇分の合計や差、〇時の〇分後は何時か、〇時から〇時までの時間がわかります']],
        'teiki.html':[['定期 定期券 通学定期 通勤定期 定期代 ic icカード suica pasmo 毎回払い 運賃 片道 往復 交通費 電車代 バス代 定期は得 定期と 何日以上 週3 週4 3か月定期 6か月定期 元が取れる 損益分岐',3,'片道の運賃と通う日数から、定期券とICのどちらが安いか、何日以上通えば定期が得かがわかります']],
        'gacha.html':[['ガチャ がちゃ 確率 かくりつ 排出率 提供割合 ドロップ率 ドロップ 天井 何回引 何連 10連 単発 当たる確率 当たらない 爆死 沼 課金 石 くじ 宝くじ 抽選 当選確率 確率計算 期待値 出る確率 引けば',3,'〇%を〇回引いて当たる確率や、〇%で当てるのに何回・いくら必要かがわかります']],
        'furusato.html':[['ふるさと納税 ふるさとのうぜい 上限 上限額 控除上限 限度額 寄付 寄附 返礼品 ワンストップ 自己負担 2000円 2,000円 いくらまで 楽天ふるさと さとふる ふるなび 節税 住民税 還付',3,'年収と家族構成から、自己負担2,000円で寄付できる上限額のめやすがわかります']],
        'shusseki.html':[['あと何回休める 何回休める 休める 欠席 けっせき 出席 しゅっせき 出席日数 出席率 遅刻 ちこく 3分の2 3分の1 単位落とす 単位を落と 落単 サボ 休んでも 授業 講義 出席回数 欠席回数 公欠',3,'授業の回数と出席のルールから、科目ごとにあと何回休めるかがわかります']],
        'kyuryobi.html':[['給料日 給料日まで 1日いくら 一日いくら 1日に使える 使えるお金 予算 やりくり 残金 残高 金欠 ピンチ 足りない 生活費 仕送り バイト代 振込日 次の給料 月末 節約 使いすぎ 家計簿',3,'残金と給料日から、給料日まで1日・1週間にいくら使えるかがわかります']],
        'ryori.html':[['料理 りょうり レシピ 分量 何人分 人分 人前 倍量 半量 大さじ 小さじ おおさじ こさじ 計量スプーン 計量カップ カップ グラム 何グラム 調味料 しょうゆ 砂糖 小麦粉 薄力粉 バター 合 お菓子作り',3,'レシピの分量を人数に合わせたり、大さじ・小さじをグラムに換算したりできます']],
        'gaika.html':[['外貨 為替 為替レート レート 両替 ドル ユーロ ウォン 台湾ドル 元 バーツ ポンド 円に 円で 何円 日本円 海外 海外旅行 旅行の予算 旅行代 留学 チップ 海外通販 手数料 カード 外国',3,'自分で入れたレートで外貨⇔円を換算し、手数料・旅行の予算・チップも計算できます']],
        'ai.html':[['ai えーあい チャット 相談 質問 わからない どれを使え どのツール おすすめ 教えて',2,'やりたいことを文で書くと、AIが合うツールと計算のめやすを答えます']],
        'timer.html':[['タイマー ストップウォッチ ポモドーロ 集中 勉強時間 計測 測る はかる ラップ アラーム 分後に 分計 砂時計 オイル時計',3,'タイマーやストップウォッチで時間を計れます。勉強時間の記録も'],
          ['勉強 休憩',1,'集中と休けいをくり返すポモドーロで勉強できます']],
      };
      const DICT={};
      Object.keys(HINT).forEach(f=>{DICT[f]=HINT[f].map(h=>({w:norm(h[0]).split(' ').filter(Boolean),p:h[1],r:h[2]}))});
      // 文の中の数字をツールに引きつぐ（ツールの入力欄のidに入れて開く。合わなければ何もしない）
      const N=s=>parseFloat(String(s).replace(/,/g,''));
      const yens=t=>[...t.matchAll(/(\d[\d,]*(?:\.\d+)?)\s*(万)?\s*円(引)?/g)].map(m=>({v:Math.round(N(m[1])*(m[2]?10000:1)),off:!!m[3]}));
      const one=(t,re)=>{const m=t.match(re);return m?N(m[1]):null};
      const FILL={
        'warikan.html':t=>{const r=[],y=yens(t).find(x=>!x.off),p=one(t,/(\d+)\s*人/);
          if(y||p)r.push(['tab','t-collect','']);if(y)r.push(['total',y.v,y.v.toLocaleString()+'円']);if(p)r.push(['g0n',p,p+'人']);return r},
        'loan.html':t=>{const r=[],y=yens(t).find(x=>!x.off),pc=one(t,/(\d+(?:\.\d+)?)\s*(?:%|％)/),yr=one(t,/(\d+)\s*年(?:で|ろーん|返済|間|払い|かけ)/);
          if(y)r.push(['price',y.v,y.v.toLocaleString()+'円']);if(pc!=null&&pc<=30)r.push(['rate',pc,'年利'+pc+'%']);if(yr&&yr<=50)r.push(['yrs',yr,yr+'年']);return r},
        'waribiki.html':t=>{const r=[],y=yens(t).find(x=>!x.off),off=yens(t).find(x=>x.off),pc=one(t,/(\d+(?:\.\d+)?)\s*(?:%|％|ぱーせんと)/),wr=one(t,/(\d+(?:\.\d+)?)\s*割(?!り勘)/);
          if(y)r.push(['p',y.v,y.v.toLocaleString()+'円']);
          if(pc!=null&&pc<100)r.push(['kind','pct',''],['d1',pc,pc+'%オフ']);
          else if(wr!=null&&wr<10)r.push(['kind','wari',''],['d1',wr,wr+'割引']);
          else if(off)r.push(['kind','yen',''],['d1',off.v,off.v.toLocaleString()+'円引き']);
          return r},
        'bmi.html':t=>{const r=[],h=one(t,/(\d{2,3}(?:\.\d+)?)\s*(?:cm|せんち)/),w=one(t,/(\d{2,3}(?:\.\d+)?)\s*(?:kg|きろ)/);
          if(h&&h>=50&&h<=250)r.push(['h',h,h+'cm']);if(w&&w>=10&&w<=300)r.push(['w',w,w+'kg']);return r},
        'jikyu-gekkyu.html':t=>{const r=[],p=one(t,/時給\s*(\d[\d,]*)/)||one(t,/(\d[\d,]*)\s*円?の時給/),h=one(t,/(\d+(?:\.\d+)?)\s*時間/),d=one(t,/週\s*(\d(?:\.\d+)?)\s*(?:日|回)/);
          if(p)r.push(['pay',p,'時給'+p.toLocaleString()+'円']);if(h&&h<=24&&!/週\s*\d+(?:\.\d+)?\s*時間/.test(t))r.push(['hrs',h,'1日'+h+'時間']);
          if(d&&d<=7)r.push(['unit','w',''],['days',d,'週'+d+'日']);return r},
        'nenshu-kabe.html':t=>{const r=[],p=one(t,/時給\s*(\d[\d,]*)/)||one(t,/(\d[\d,]*)\s*円?の時給/),h=one(t,/週\s*(\d+(?:\.\d+)?)\s*時間/);
          if(p||h)r.push(['tab','t-est',''],['mode','hour','']);if(p)r.push(['wage',p,'時給'+p.toLocaleString()+'円']);if(h)r.push(['hours',h,'週'+h+'時間']);return r},
        'chokin.html':t=>{const r=[],y=yens(t).filter(x=>!x.off),m=one(t,/(?:毎月|月に?|ひと月)\s*(\d[\d,]*(?:\.\d+)?)\s*(万)?/);
          const mv=m!=null?Math.round(m*(/(?:毎月|月に?|ひと月)\s*\d[\d,]*(?:\.\d+)?\s*万/.test(t)?10000:1)):null;
          const g=y.find(x=>x.v!==mv);if(g)r.push(['goal',g.v,'目標'+g.v.toLocaleString()+'円']);if(mv)r.push(['month',mv,'毎月'+mv.toLocaleString()+'円']);return r},
        'nissu.html':t=>{const m=t.match(/(\d+)\s*日\s*(後|ご|たったら|前|まえ)/);if(!m)return[];const b=/前|まえ/.test(m[2]);
          return [['a-dir',b?-1:1,''],['a-n',N(m[1]),m[1]+'日'+(b?'前':'後')]]},
        'moji-count.html':t=>{const n=one(t,/(\d[\d,]*)\s*(?:字|文字)/);return n?[['goal',n,'目標'+n.toLocaleString()+'字']]:[]},
        'suimin.html':t=>{const m=t.match(/(\d{1,2})\s*(?:時|じ|:)\s*(半|\d{1,2})?\s*分?\s*に?\s*(起き|おき)/);if(!m||+m[1]>23)return[];
          const v=String(m[1]).padStart(2,'0')+':'+(m[2]==='半'?'30':String(m[2]||0).padStart(2,'0'));return [['wake',v,v+'に起きる']]},
        'tedori.html':t=>{const y=yens(t).find(x=>!x.off);if(!y)return[];if(/年収/.test(t))return [['y',y.v,'年収'+y.v.toLocaleString()+'円']];return [['m',y.v,'月給'+y.v.toLocaleString()+'円']]},
        'gacha.html':t=>{const r=[],p=one(t,/(\d+(?:\.\d+)?)\s*(?:%|％|ぱーせんと)/),n=one(t,/(\d[\d,]*)\s*(?:回|連)/);
          if(p!=null&&p>0&&p<=100)r.push(['p',p,p+'%']);if(n)r.push(['tab','mode-a',''],['n',n,n.toLocaleString()+'回']);return r},
        'furusato.html':t=>{const y=yens(t).find(x=>!x.off);return y&&/年収/.test(t)?[['g',y.v,'年収'+y.v.toLocaleString()+'円']]:[]},
        'kyuryobi.html':t=>{const r=[],y=yens(t).find(x=>!x.off),d=one(t,/(\d{1,2})\s*日\s*(?:が|に|の)?\s*(?:給料|きゅうりょう|振込|仕送り)/)||one(t,/(?:給料日|給料|振込日|仕送り)\s*(?:は|が)?\s*(\d{1,2})\s*日/);
          if(y)r.push(['zan',y.v,'残金'+y.v.toLocaleString()+'円']);if(d&&d>=1&&d<=31)r.push(['pday',d,'給料日'+d+'日']);return r},
        'ryori.html':t=>{const r=[],a=one(t,/(\d+(?:\.\d+)?)\s*人(?:分|前)?(?:の|を|から)/),b=one(t,/(?:を|に|→)\s*(\d+(?:\.\d+)?)\s*人(?:分|前)?/);
          if(a)r.push(['from',a,a+'人分']);if(b)r.push(['to',b,b+'人分']);return r},
        'gaika.html':t=>{const m=t.match(/(\d[\d,]*(?:\.\d+)?)\s*(ドル|ユーロ|ウォン|元|バーツ|ポンド)/);if(!m)return[];
          const c={'ドル':'USD','ユーロ':'EUR','ウォン':'KRW','元':'CNY','バーツ':'THB','ポンド':'GBP'}[m[2]];const v=N(m[1]);
          return [['tab','mode-a',''],['cur',c,''],['amt',v,v.toLocaleString()+m[2]]]},
        'wareki.html':t=>{const n=one(t,/((?:18|19|20)\d\d)\s*年/);return n?[['sy',n,n+'年']]:[]},
        'hajiki.html':t=>{const r=[],vm=t.match(/(時速|分速|秒速)\s*(\d+(?:\.\d+)?)\s*(km|m|きろ|めーとる)?/),U={'時速':'kmh','分速':'mpm','秒速':'mps'};
          const u=vm?t.replace(vm[0],''):t,dm=u.match(/(\d+(?:\.\d+)?)\s*(km|きろ(?:めーとる)?|m|めーとる)(?![a-z\/])/),hm=u.match(/(\d+(?:\.\d+)?)\s*時間\s*(?:(\d+)\s*分)?/),mm=hm?null:u.match(/(\d+(?:\.\d+)?)\s*分(?!速)/);
          const du=dm?(/^(km|きろ)/.test(dm[2])?'km':'m'):null,dl=dm?dm[1]+(du==='km'?'km':'m'):'',tl=hm?hm[0]:mm?mm[0]:'',H=hm?+hm[1]:0,M=hm?(hm[2]?+hm[2]:0):mm?+mm[1]:0;
          if(vm&&(hm||mm)&&!dm)r.push(['tab','t-2',''],['vu2',U[vm[1]],''],['v2',+vm[2],vm[0]],['h2',H,''],['m2',M,tl]);
          else if(vm&&dm)r.push(['tab','t-3',''],['du3',du,''],['d3',+dm[1],dl],['vu3',U[vm[1]],''],['v3',+vm[2],vm[0]]);
          else if(vm)r.push(['tab','t-4',''],['vu4',U[vm[1]],''],['v4',+vm[2],vm[0]]);
          else if(dm&&(hm||mm))r.push(['du1',du,''],['d1',+dm[1],dl],['h1',H,''],['m1',M,tl]);
          return r},
        'yakusu.html':t=>{const ns=[...t.matchAll(/\d+/g)].map(m=>+m[0]).filter(n=>n>0&&n<=1e12),fm=t.match(/(\d+)\s*(?:\/|分の)\s*(\d+)/);
          if(/約分|やくぶん/.test(t)&&fm){const b=/分の/.test(fm[0]);return [['tab','t-3',''],['ya',b?+fm[2]:+fm[1],''],['yb',b?+fm[1]:+fm[2],'分数']]}
          if(/素因数|約数|素数/.test(t)&&!/公約数/.test(t)&&ns.length)return [['tab','t-2',''],['p',ns[0],String(ns[0])]];
          if(ns.length>=2&&!/\//.test(t))return ns.slice(0,10).map((n,i)=>['n'+(i+1),n,i?'':ns.slice(0,10).join('と')]);return[]},
        'kakutei.html':t=>{const y=yens(t).find(x=>!x.off);return y&&/副業|ふくぎょう|せどり|ぶろぐ|らいたー|ふりーらんす|ねっと/.test(t)?[['sideIn',y.v,'副業の収入'+y.v.toLocaleString()+'円']]:[]},
        'furima.html':t=>{const r=[],y=yens(t).filter(x=>!x.off),pc=one(t,/(\d+(?:\.\d+)?)\s*(?:%|％)/);
          if(/(?:利益|もうけ).*(?:したい|ほしい|にする|出したい)|逆算|いくらで(?:売|出品)/.test(t)&&y[0]){r.push(['tab','t-price',''],['g-t',y[0].v,'利益'+y[0].v.toLocaleString()+'円']);}
          else if(y[0])r.push(['f-p',y[0].v,y[0].v.toLocaleString()+'円']);
          if(pc!=null&&pc<50)r.push(['f-r',pc,'手数料'+pc+'%']);return r},
        'tsumitate.html':t=>{const r=[],y=yens(t).find(x=>!x.off),yr=one(t,/(\d+)\s*年(?!利)/),pc=one(t,/(\d+(?:\.\d+)?)\s*(?:%|％)/);
          if(/72の法則|2倍/.test(t)){if(pc!=null&&pc<=100)r.push(['tab','t-3',''],['r3',pc,'年利'+pc+'%']);return r}
          if(y&&y.v<=1000000)r.push(['m1',y.v,'毎月'+y.v.toLocaleString()+'円']);if(yr&&yr<=60)r.push(['y1',yr,yr+'年']);if(pc!=null&&pc<=30)r.push(['r1',pc,'年利'+pc+'%']);return r},
        'pace.html':t=>{const r=[],d=/ふる(?:まらそん)?/.test(t)?42.195:/はーふ/.test(t)?21.0975:one(t,/(\d+(?:\.\d+)?)\s*(?:km|きろ(?:めーとる)?)(?!\s*(?:\d|あたり))/),
          pm=t.match(/(?:きろ|1\s*km\s*あたり|km\s*あたり|1\s*きろ\s*あたり)\s*(\d+)\s*分\s*(?:(\d+)\s*秒)?/),u=pm?t.replace(pm[0],''):t,
          hm=u.match(/(\d+)\s*時間\s*(?:(\d+)\s*分)?/),mm=hm?null:one(u,/(\d+)\s*分/),sec=hm?(+hm[1])*3600+(hm[2]?+hm[2]*60:0):mm?mm*60:0,dl=d===42.195?'フル':d===21.0975?'ハーフ':d+'km';
          if(d&&d>300)return r;
          if(pm&&!sec){if(d)r.push(['tab','t-2',''],['d2',d,dl]);else r.push(['tab','t-3','']);const n=d?'2':'3';r.push(['pm'+n,+pm[1],'キロ'+pm[1]+'分'+(pm[2]?pm[2]+'秒':'')],['ps'+n,pm[2]?+pm[2]:0,''])}
          else if(pm&&sec&&!d)r.push(['tab','t-3',''],['h3',Math.floor(sec/3600),''],['m3',Math.floor(sec%3600/60),hm?hm[0]:mm+'分'],['pm3',+pm[1],'キロ'+pm[1]+'分'],['ps3',pm[2]?+pm[2]:0,'']);
          else{if(d)r.push(['d1',d,dl]);if(sec&&sec<=172800)r.push(['h1',Math.floor(sec/3600),''],['m1',Math.floor(sec%3600/60),hm?hm[0]:mm+'分'])}
          return r},
      };
      const cards=[...all.querySelectorAll('a.card[href^="tools/"]')].map((a,i)=>{
        const f=a.getAttribute('href').slice(6),t=TOOLS.find(x=>x[0]===f)||[];
        const cs=(t[3]||'other').split(' ');
        const label=CATS.filter(c=>cs.includes(c[0])).map(c=>c[1]).join(' ');
        const hay=norm([t[1],t[2],t[4],label,a.textContent].join(' '));
        const ct=a.querySelector('.ct')||a;const why=document.createElement('small');why.className='why';why.hidden=true;ct.appendChild(why);
        return {a,f,i,cs,why,desc:t[2]||'',hay,toks:norm([t[1],t[2],t[4]].join(' ')).split(/[\s・、（）()?？⇔]+/).filter(w=>w.length>=2)}});
      const score=(x,text,words)=>{
        let s=0,r='',best=0;
        (DICT[x.f]||[]).forEach(h=>{const hit=h.w.filter(w=>text.includes(w)).length;
          if(hit){s+=h.p+Math.min(hit-1,2)*0.5;if(h.p>best){best=h.p;r=h.r}}});
        let m=0;words.forEach(w=>{if(x.hay.includes(w))m+=2});            // 「わりかん」のような短い言葉
        let k=0;x.toks.forEach(w=>{if(text.includes(w))k++});s+=m+Math.min(k,3)*0.5; // 文の中にツールの名前・よみがなが出てくる
        return {s:s>=1?s:0,r:r||x.desc}};
      const fd=document.createElement('div');fd.className='finder';
      // 例は毎回ちがうものを5つ（開くたびにランダムに選ぶ）
      const EXALL=['3人で12000円の飲み会','年末までにあといくら働ける？','3980円の30%オフはいくら？','レポート2000字','テストまであと何日？',
        '1万歩は何km？','期末で何点取れば単位とれる？','10000を漢数字で','時給1100円で月いくら？','月給22万の手取り','身長170cm体重60kgのBMI',
        '12と18の最大公約数','毎月3万円を20年 年利5%','200万円の車を5年ローンで金利3%','5万ウォンは何円？','副業 30万円 確定申告',
        '時速40kmで2時間30分','フル4時間のペース','付き合って何日？','何時に寝ればいい？','サブスクの合計','ご祝儀袋に3万円',
        '履歴書の学歴','英作文の単語数','24/36を約分','スマホのギガが足りない','フリマの手数料と利益','時間割を作りたい','就活の締め切り管理','パスワードを作る'];
      const EX=EXALL.slice().sort(()=>Math.random()-.5).slice(0,5);
      fd.innerHTML='<div class="find-t"><label for="find-q">🔍 やりたいことで、ツールをさがす</label>'+
        '<button type="button" class="i" data-tip="ツールの名前だけでなく「3人で12000円の飲み会」「年末までにあといくら働ける？」のように、やりたいことを文で入れても大丈夫です。合いそうなツールを、合う順に上から並べて、なぜ合うかを1行で出します。文の中の金額や人数などは、そのツールに入れた状態で開きます。入れた文はこの端末の中だけで調べ、どこにも送りません。">i</button></div>'+
        '<input type="search" id="find-q" placeholder="例: 3人で12000円の飲み会" autocomplete="off" enterkeyhint="search">'+
        '<div class="find-ex"><span>例をタップ <button type="button" class="i" data-tip="押すと、その文で探した結果が出ます。使い方の見本です。">i</button></span>'+EX.map(e=>`<button type="button" class="ex">${e}</button>`).join('')+'</div>'+
        '<div class="find-t"><span>カテゴリ</span><button type="button" class="i" data-tip="使いみちごとにツールを分けています。ボタンを押すと、そのなかまのツールだけが出ます。「すべて」で全部にもどります。1つのツールが2つのカテゴリに入っていることもあります（例: タイマーは「日付・時間」と「大学・勉強」）。">i</button></div>'+
        '<div class="chips" role="group" aria-label="カテゴリ">'+CATS.map(c=>{
          const n=c[0]?cards.filter(x=>x.cs.includes(c[0])).length:cards.length;
          return `<button type="button" data-c="${c[0]}">${c[2]} ${c[1]} <small>${n}</small></button>`}).join('')+'</div>'+
        '<p class="find-st" aria-live="polite"></p>';
      sw.before(fd);
      const nores=document.createElement('p');nores.className='note find-none';nores.hidden=true;
      nores.innerHTML='合うツールが見つかりませんでした。「割り勘」「締め切り」「バイト」のように、短い言葉にしてみてください。<a href="tools/ai.html">ツール箱AIに聞いてみる →</a> <button type="button" class="find-reset">条件を消す</button>';
      all.after(nores);
      const q=fd.querySelector('#find-q'),st=fd.querySelector('.find-st');
      const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      let cat='';
      const run=()=>{
        const text=norm(q.value),words=text.split(' ').filter(Boolean),on=!!(cat||words.length);
        let list=cards.map(x=>{const r=words.length?score(x,text,words):{s:1,r:''};return {x,s:r.s,r:r.r}});
        list.forEach(o=>{o.ok=(!cat||o.x.cs.includes(cat))&&o.s>=1});
        if(words.length)list.sort((a,b)=>b.s-a.s||a.x.i-b.x.i);else list.sort((a,b)=>a.x.i-b.x.i);
        let n=0;
        list.forEach(o=>{const x=o.x,base='tools/'+x.f;all.appendChild(x.a);x.a.hidden=!o.ok;x.a.classList.remove('best');
          let href=base,why='';
          if(o.ok)n++;
          if(o.ok&&words.length){
            why=o.r;
            const fl=FILL[x.f]?FILL[x.f](text):[];
            if(fl.length){href+='?'+fl.map(v=>'f.'+v[0]+'='+encodeURIComponent(v[1])).join('&');
              const lab=fl.map(v=>v[2]).filter(Boolean);if(lab.length)why+=`（${lab.join('・')}を入れて開きます）`}
          }
          x.a.setAttribute('href',href);x.why.textContent=why;x.why.hidden=!why});
        if(words.length&&n){const top=list.find(o=>o.ok);if(top&&(list.filter(o=>o.ok)[1]||{s:0}).s<top.s)top.x.a.classList.add('best')}
        fd.querySelectorAll('.chips button').forEach(b=>{const s=b.dataset.c===cat;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)});
        home.hidden=on; // しぼりこみ中は、お気に入り・最近使ったを隠して結果を見やすく
        st.innerHTML=on?(words.length?`「${esc(q.value.trim().slice(0,30))}」に合いそうなツール <b>${n}</b> 件（合う順）`:`<b>${n}</b> 件のツール`)+(n?' <button type="button" class="find-reset">すべて表示</button>':''):`全 <b>${cards.length}</b> ツール`;
        nores.hidden=n>0;
      };
      q.addEventListener('input',run);
      // 結果の先頭が見えるところまで動かす（スマホでは検索ボックスの下に隠れやすいため）
      const toRes=()=>{const f=all.querySelector('a.card:not([hidden])')||nores;const r=f.getBoundingClientRect();
        if(r.top>innerHeight*0.45||r.top<0)scrollTo({top:scrollY+r.top-90,behavior:'smooth'})};
      q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();q.blur();toRes()}});
      fd.querySelector('.find-ex').addEventListener('click',e=>{const b=e.target.closest('button.ex');if(!b)return;q.value=b.textContent;run();toRes()});
      fd.querySelector('.chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;run()});
      document.addEventListener('click',e=>{if(e.target.closest('.find-reset')){q.value='';cat='';run()}});
      // ツール箱AI（準備中）などから ?q=文 で来たら、その文で探す
      let pq='';try{pq=new URLSearchParams(location.search).get('q')||''}catch(e){}
      if(pq)q.value=pq.slice(0,100);
      run();
      if(pq)setTimeout(toRes,50);
    }
  }

  // 入力をこの端末に覚えておく（次に開いたとき続きから。外部には送らない）
  // 行を足すタイプのツールは自分で保存しているので、そのキーを消すだけにする
  const OWN={'fukushu.html':'benri-fukushu-v1','tsuhan.html':'benri-tsuhan-v1','caffeine.html':'benri-caffeine-v1','mokuhyo-ten.html':'benri-mokuhyo-v1','shukatsu.html':'benri-shukatsu-v1','jikanwari.html':'benri-jikanwari-v1','jisshitsu-jikyu.html':'benri-jjikyu-v1','schedule.html':'benri-schedule-v1','sotsugyo-tani.html':'benri-sotsugyo-v1','benkyo-keikaku.html':'benri-benkyo-v1','denki.html':'benri-denki-v1','gpa.html':'benri-gpa-v1','warikan.html':'benri-warikan','shohizei.html':'benri-shohizei','shusseki.html':'benri-shusseki-v1','kyuryobi.html':'benri-kyuryobi-v1','tanka.html':'benri-tanka-v1','counter.html':'benri-counter-v1','osake.html':'benri-osake-v1','subsc.html':'benri-subsc-v1'};
  // ほかの入力は共通の仕組みで覚えつつ、ツールが自分で別に保存している分（消すときだけ一緒に消す）
  const EXTRA={'mizu.html':'benri-mizu-log','enbun.html':'benri-enbun-list','rirekisho.html':'benri-rireki-jobs','nissu.html':'benri-nissu-dl','jisa.html':'benri-jisa-cities','kinmu-jikan.html':'benri-kinmu-shift','qr.html':'benri-qr-tab','jikan-keisan.html':'benri-jikan-rows','gaika.html':'benri-gaika-v1','kinenbi.html':'benri-kinenbi-v1','furima.html':'benri-furima-ship'};
  const main=document.querySelector('main'),head=main&&main.querySelector('.h1row');
  if(isTool&&head&&me!=='ai.html'&&me!=='kanji.html'&&me!=='anki.html'&&me!=='sankou.html'){ // ツール箱AIは入力を保存しない。幹事ツールは自分で保存する（「入力を消す」で全イベントが消えないように）
    const KEY='bt-in:'+me,OFF='bt-memo-off';
    const off=()=>{try{return localStorage.getItem(OFF)==='1'}catch(e){return false}};
    const wipe=()=>{try{localStorage.removeItem(KEY);if(OWN[me])localStorage.removeItem(OWN[me]);if(EXTRA[me])localStorage.removeItem(EXTRA[me])}catch(e){}};
    const fields=()=>[...main.querySelectorAll('input,select,textarea')].filter(el=>
      !el.closest('.memo,dialog,.guide,#related')&&!el.hasAttribute('data-nosave')&&!el.readOnly&&!el.disabled&&
      !/^(button|submit|file|password|hidden)$/.test(el.type)&&(el.id||(el.type==='radio'&&el.name)));
    const keyOf=el=>el.type==='radio'?'r:'+el.name:el.id;
    const bar=document.createElement('div');bar.className='memo';
    bar.innerHTML='<span class="memo-g"><label><input type="checkbox" class="memo-on"> この端末に入力を覚えておく</label>'+
      '<button type="button" class="i" data-tip="オンにすると、入れた数字や文字をこのスマホ（パソコン）のブラウザの中だけに保存し、次に開いたときに続きから使えます。インターネットには送りません。共用のパソコンではオフにしてください。" aria-label="説明">i</button></span>'+
      '<span class="memo-g"><button type="button" class="ghost memo-clr">入力を消す</button>'+
      '<button type="button" class="i" data-tip="このページに入れた内容と、覚えておいた内容をまとめて消して、最初の状態にもどします。" aria-label="説明">i</button></span>'+
      '<span class="memo-msg" aria-live="polite"></span>';
    const lead=main.querySelector('p.lead');
    (lead&&lead.previousElementSibling===head?lead:head).after(bar);
    const chk=bar.querySelector('.memo-on'),msg=bar.querySelector('.memo-msg');
    chk.checked=!off();
    let data={};
    try{data=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
    // 前回の入力をもどす（ユーザーが自分で変えた項目だけ保存しているので、「今日の日付」などの自動の値は上書きしない）
    let restoring=false;
    if(!off()&&!OWN[me]){
      let n=0;restoring=true;
      fields().forEach(el=>{const k=keyOf(el);if(!(k in data))return;const v=data[k];
        if(el.type==='radio'){if(el.value!==v)return;el.checked=true}
        else if(el.type==='checkbox')el.checked=!!v;else el.value=v;
        n++;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});
      restoring=false;
      if(n)msg.textContent='前回の入力を呼び出しました';
    }
    let timer=0;
    const save=el=>{
      if(off()||OWN[me]||!el||!fields().includes(el))return;
      data[keyOf(el)]=el.type==='checkbox'?el.checked:String(el.value).slice(0,100000);
      clearTimeout(timer);timer=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}},300);
    };
    ['input','change'].forEach(t=>main.addEventListener(t,e=>{if(!restoring)save(e.target)}));
    chk.addEventListener('change',()=>{
      try{if(chk.checked){localStorage.removeItem(OFF);msg.textContent='これから入れる内容を覚えておきます'}
      else{localStorage.setItem(OFF,'1');wipe();data={};msg.textContent='覚えておくのをやめました'}}catch(e){}
    });
    // オフのときは、ツールが自分で保存した分もページを閉じるときに消す
    addEventListener('pagehide',()=>{if(off())wipe()});
    bar.querySelector('.memo-clr').addEventListener('click',()=>{clearTimeout(timer);wipe();location.reload()});
  }

  // 結果を「コピー」「LINEで送る」（押したときだけ。文章はブラウザの中で作り、サイトからはどこにも送らない）
  // ツール側で window.btShare=()=>'文章' を決めればそれを使う。無ければ見えている .stat / .big の数字をまとめる
  const NOSHARE=['fukushu.html','shukatsu.html','jikanwari.html','renban.html','sankou.html','counter.html','password.html','qr.html','timer.html','zenkaku.html','seikei.html','ai.html','kanji.html','anki.html'];
  const ad=main&&main.querySelector(':scope > .ad');
  if(isTool&&ad&&!NOSHARE.includes(me)){
    const vis=el=>!!(el&&el.getClientRects().length);
    const txt=el=>{if(!el)return'';const c=el.cloneNode(true);c.querySelectorAll('button,.i').forEach(b=>b.remove());
      return c.textContent.replace(/\s+/g,' ').trim()};
    const empty=v=>!v||/^[—\-―–]+$/.test(v);
    // 数字や文字をまだ何も入れていないときは送らない（0ばかりの結果になるため）
    const touched=()=>[...main.querySelectorAll('input,textarea')].some(el=>!el.closest('.memo,.share,dialog,.guide,#related')&&
      /^(number|text|textarea|date|time|search|)$/.test(el.type)&&String(el.value).trim()!=='');
    const collect=()=>{
      if(!touched())return'';
      let body='';
      if(typeof window.btShare==='function'){try{body=String(window.btShare()||'').trim()}catch(e){body=''}}
      else{
        const lines=[];
        main.querySelectorAll('.stat,.big').forEach(s=>{
          if(!vis(s)||s.closest('.guide,#related,dialog'))return;
          const v=txt(s.querySelector('.n'));if(empty(v))return;
          if(s.classList.contains('stat')){const l=txt(s.querySelector('.l'));lines.push(l?l+'：'+v:v)}
          else{const sub=txt(s.querySelector('.s'));lines.push(v+(sub?'（'+sub+'）':''))}
        });
        body=lines.join('\n');
      }
      if(!body)return'';
      const h1=main.querySelector('h1');
      return '【'+(h1?h1.textContent.trim():document.title)+'】\n'+body+'\n\n'+location.origin+location.pathname;
    };
    const sb=document.createElement('div');sb.className='share';
    sb.innerHTML='<span class="share-t">結果を送る <button type="button" class="i" data-tip="いま表示されている結果を文章にまとめます。「コピー」はスマホに文章を覚えさせるので、LINEやメモに長押しで貼りつけられます。「LINEで送る」はLINEアプリが開き、送る相手を選べます（押したときだけ。自動では送りません）。" aria-label="説明">i</button></span>'+
      '<button type="button" class="ghost share-cp">📋 結果をコピー</button>'+
      '<button type="button" class="share-line">LINEで送る</button>'+
      '<span class="share-msg" aria-live="polite"></span>';
    ad.before(sb);
    const smsg=sb.querySelector('.share-msg');let st=0;
    const say=t=>{smsg.textContent=t;clearTimeout(st);st=setTimeout(()=>smsg.textContent='',2500)};
    const copyText=async t=>{
      try{await navigator.clipboard.writeText(t);return true}catch(e){}
      try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok}catch(e){return false}
    };
    sb.querySelector('.share-cp').addEventListener('click',async()=>{
      const t=collect();if(!t){say('まだ結果がありません。先に数字や文字を入れてください');return}
      say(await copyText(t)?'コピーしました。LINEやメモに貼りつけられます':'コピーできませんでした。結果を長押ししてコピーしてください');
    });
    sb.querySelector('.share-line').addEventListener('click',()=>{
      const t=collect();if(!t){say('まだ結果がありません。先に数字や文字を入れてください');return}
      window.open('https://line.me/R/share?text='+encodeURIComponent(t),'_blank','noopener');
    });
  }

  // トップの相談検索から来たとき、文の中の数字を入力欄に入れる（?f.入力欄のid=値。このサイトのページの中だけで使う）
  if(isTool&&main&&/[?&]f\./.test(location.search)){
    const ps=new URLSearchParams(location.search);let n=0;
    ps.forEach((v,k)=>{
      if(k.slice(0,2)!=='f.')return;const id=k.slice(2);
      if(id==='tab'){const b=document.getElementById(v);if(b&&b.closest('.tabs'))b.click();return}
      const el=document.getElementById(id);
      if(!el||!main.contains(el)||!/^(INPUT|SELECT)$/.test(el.tagName))return;
      if(el.tagName==='INPUT'&&!/^(number|text|date|time)$/.test(el.type))return;
      if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===v))return;
      if(el.type==='number'&&!isFinite(parseFloat(v)))return;
      el.value=v.slice(0,30);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));
      if(el.tagName==='INPUT')n++;
    });
    if(n){const m=document.querySelector('.memo-msg');if(m)m.textContent='さがした文の数字を入れました';}
  }

  // 関連ツール: <div id="related"></div>
  const rel=document.getElementById('related');
  if(rel){
    rel.innerHTML='<h2>ほかの便利ツール</h2><div class="grid">'+TOOLS.filter(t=>t[0]!==me)
      .map(t=>card(t,'')).join('')+'</div>';
  }
})();
