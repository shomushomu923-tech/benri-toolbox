// べんりツール箱 共通スクリプト（ⓘ説明・使い方ダイアログ・関連ツール・お気に入り・入力の保存）
(function(){
  // ツール一覧（新しいツールを作ったらここに1行足す）
  // [ファイル, 名前, 説明, カテゴリ(money=お金 univ=大学 date=日付・時間 moji=文字 other=その他、空白で複数), 検索用のよみがな・言いかえ]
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
    ['bmi.html','BMI・適正体重計算','身長と体重からBMI・肥満度・適正体重','other','びーえむあい 体重 たいじゅう 身長 しんちょう ダイエット 肥満'],
    ['heikin.html','平均点・合計の計算','合計・平均・偏差値、目標平均まであと何点','univ','へいきん 平均点 偏差値 へんさち テスト 合計'],
    ['tani-henkan.html','単位変換','cm・インチ・kg・ポンド・℃・℉・坪・畳を一度に変換','other','たんいへんかん インチ センチ ポンド 坪 つぼ 畳'],
    ['romaji.html','ローマ字変換（名前）','パスポートと同じヘボン式、SATO・SATOHもわかる','moji','ろーまじ パスポート ヘボン式 へぼん 名前 なまえ'],
    ['chusen.html','ランダム抽選・くじ引き','名前を入れて当選者・順番・グループ分け','other','ちゅうせん くじ 抽選 ランダム グループ分け 順番'],
    ['timer.html','ストップウォッチ・タイマー','ラップ計測、アラーム音つきタイマー、ポモドーロと今日の勉強時間','date univ','たいまー すとっぷうぉっち ポモドーロ 勉強時間 べんきょう'],
    ['wareki.html','西暦⇔和暦 変換・早見表','令和・平成・昭和を変換、干支と年齢の一覧も','date','われき 和暦 西暦 せいれき 令和 平成 昭和'],
    ['waribiki.html','割引計算','〇%オフ・〇割引・2点目半額、税込の値段も','money','わりびき 割引 オフ off セール 半額'],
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

    // ツールの検索ボックスとカテゴリ分け（入力はこの端末の中だけで使い、どこにも送らない）
    const all=document.querySelector('main > .grid');
    if(all){
      const CATS=[['','すべて','🧰'],['money','お金','💰'],['univ','大学・勉強','🎓'],['date','日付・時間','📅'],['moji','文字','✏️'],['other','その他','🧩']];
      // 全角→半角、大文字→小文字、カタカナ→ひらがな にそろえて、「ワリカン」「わりかん」「ＧＰＡ」でも見つかるようにする
      const norm=x=>(x||'').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/\s+/g,' ').trim();
      const cards=[...all.querySelectorAll('a.card[href^="tools/"]')].map(a=>{
        const t=TOOLS.find(x=>x[0]===a.getAttribute('href').slice(6))||[];
        const cs=(t[3]||'other').split(' ');
        const label=CATS.filter(c=>cs.includes(c[0])).map(c=>c[1]).join(' ');
        return {a,cs,hay:norm([t[1],t[2],t[4],label,a.textContent].join(' '))}});
      const fd=document.createElement('div');fd.className='finder';
      fd.innerHTML='<div class="find-t"><label for="find-q">🔍 ツールをさがす</label>'+
        '<button type="button" class="i" data-tip="ツールの名前や、やりたいことを入れると、合うツールだけが下に残ります。「わりかん」「ぜいこみ」「締め切り」「バイト」のように、ひらがな・カタカナ・漢字のどれでも探せます。言葉を空白で区切ると、全部をふくむツールだけにしぼります。">i</button></div>'+
        '<input type="search" id="find-q" placeholder="例: わりかん、税込、締め切り、バイト" autocomplete="off" enterkeyhint="search">'+
        '<div class="find-t"><span>カテゴリ</span><button type="button" class="i" data-tip="使いみちごとにツールを分けています。ボタンを押すと、そのなかまのツールだけが出ます。「すべて」で全部にもどります。1つのツールが2つのカテゴリに入っていることもあります（例: タイマーは「日付・時間」と「大学・勉強」）。">i</button></div>'+
        '<div class="chips" role="group" aria-label="カテゴリ">'+CATS.map(c=>{
          const n=c[0]?cards.filter(x=>x.cs.includes(c[0])).length:cards.length;
          return `<button type="button" data-c="${c[0]}">${c[2]} ${c[1]} <small>${n}</small></button>`}).join('')+'</div>'+
        '<p class="find-st" aria-live="polite"></p>';
      sw.before(fd);
      const nores=document.createElement('p');nores.className='note find-none';nores.hidden=true;
      nores.innerHTML='合うツールが見つかりませんでした。言葉を短くするか、ひらがなで入れてみてください。 <button type="button" class="find-reset">条件を消す</button>';
      all.after(nores);
      const q=fd.querySelector('#find-q'),st=fd.querySelector('.find-st');
      let cat='';
      const run=()=>{
        const words=norm(q.value).split(' ').filter(Boolean);
        let n=0;
        cards.forEach(x=>{const ok=(!cat||x.cs.includes(cat))&&words.every(w=>x.hay.includes(w));x.a.hidden=!ok;if(ok)n++});
        const on=!!(cat||words.length);
        fd.querySelectorAll('.chips button').forEach(b=>{const s=b.dataset.c===cat;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)});
        home.hidden=on; // しぼりこみ中は、お気に入り・最近使ったを隠して結果を見やすく
        st.innerHTML=on?`<b>${n}</b> 件のツールが見つかりました`+(n?' <button type="button" class="find-reset">すべて表示</button>':''):`全 <b>${cards.length}</b> ツール`;
        nores.hidden=n>0;
      };
      q.addEventListener('input',run);
      q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();q.blur()}});
      fd.querySelector('.chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;run()});
      document.addEventListener('click',e=>{if(e.target.closest('.find-reset')){q.value='';cat='';run()}});
      run();
    }
  }

  // 入力をこの端末に覚えておく（次に開いたとき続きから。外部には送らない）
  // 行を足すタイプのツールは自分で保存しているので、そのキーを消すだけにする
  const OWN={'gpa.html':'benri-gpa-v1','warikan.html':'benri-warikan','shohizei.html':'benri-shohizei'};
  // ほかの入力は共通の仕組みで覚えつつ、ツールが自分で別に保存している分（消すときだけ一緒に消す）
  const EXTRA={'nissu.html':'benri-nissu-dl','kinmu-jikan.html':'benri-kinmu-shift','qr.html':'benri-qr-tab'};
  const main=document.querySelector('main'),head=main&&main.querySelector('.h1row');
  if(isTool&&head){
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
  const NOSHARE=['password.html','qr.html','timer.html','zenkaku.html'];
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

  // 関連ツール: <div id="related"></div>
  const rel=document.getElementById('related');
  if(rel){
    rel.innerHTML='<h2>ほかの便利ツール</h2><div class="grid">'+TOOLS.filter(t=>t[0]!==me)
      .map(t=>card(t,'')).join('')+'</div>';
  }
})();
