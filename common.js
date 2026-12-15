// べんりツール箱 共通スクリプト（ⓘ説明・使い方ダイアログ・関連ツール）
(function(){
  // ツール一覧（新しいツールを作ったらここに1行足す）
  const TOOLS=[
    ['moji-count.html','文字数カウント','レポート・ES・SNSの文字数をすぐ確認'],
    ['gpa.html','GPA・単位計算','成績と単位数からGPAと残り単位を計算'],
    ['warikan.html','割り勘計算','端数処理・先輩多めの傾斜割り勘もOK'],
    ['nissu.html','日数計算','〇日後・期間・締め切りまであと何日'],
    ['shohizei.html','消費税計算','税込⇔税抜、10%と8%がまざってもOK'],
    ['nenrei.html','年齢・干支計算','満年齢・数え年・干支・和暦・入学年'],
    ['password.html','パスワード生成','安全なランダムパスワードをすぐ作成'],
    ['nenshu-kabe.html','バイト年収計算・年収の壁','178万・136万・130万の壁まであといくら？'],
    ['zenkaku.html','全角⇔半角 変換','英数字・記号・カタカナをまとめて変換'],
    ['qr.html','QRコード作成','URLや文章からQRコード、画像で保存OK'],
    ['jikyu-gekkyu.html','時給⇔月給換算','時給から月給・年収、月給から時給を計算'],
    ['kinmu-jikan.html','勤務時間計算','出勤・退勤・休憩から実働時間と給料'],
    ['bmi.html','BMI・適正体重計算','身長と体重からBMI・肥満度・適正体重'],
    ['heikin.html','平均点・合計の計算','数字を貼るだけで合計・平均・最大最小・偏差値'],
    ['tani-henkan.html','単位変換','cm・インチ・kg・ポンド・℃・℉・坪・畳を一度に変換'],
    ['romaji.html','ローマ字変換（名前）','パスポートと同じヘボン式、SATO・SATOHもわかる'],
    ['chusen.html','ランダム抽選・くじ引き','名前を入れて当選者・順番・グループ分け'],
    ['timer.html','ストップウォッチ・タイマー','ラップ計測、アラーム音つきタイマー、勉強用25分も'],
    ['wareki.html','西暦⇔和暦 変換・早見表','令和・平成・昭和を変換、干支と年齢の一覧も'],
    ['waribiki.html','割引計算','〇%オフ・〇割引・2点目半額、税込の値段も'],
  ];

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

  // 関連ツール: <div id="related"></div>
  const rel=document.getElementById('related');
  if(rel){
    const me=location.pathname.split('/').pop();
    rel.innerHTML='<h2>ほかの便利ツール</h2><div class="grid">'+TOOLS.filter(t=>t[0]!==me)
      .map(t=>`<a class="card" href="${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></a>`).join('')+'</div>';
  }
})();
