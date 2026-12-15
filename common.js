// べんりツール箱 共通スクリプト（ⓘ説明・使い方ダイアログ・関連ツール・お気に入り・入力の保存）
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

  // お気に入り・最近使ったツール（ログインなし。この端末のブラウザの中だけに保存し、外部には送らない）
  const ls={get(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},
    set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  const known=f=>TOOLS.some(t=>t[0]===f);
  const me=location.pathname.split('/').pop();
  const isTool=known(me)&&/\/tools\/[^/]*$/.test(location.pathname);
  const card=(t,pre)=>`<a class="card" href="${pre}${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></a>`;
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
  }

  // 入力をこの端末に覚えておく（次に開いたとき続きから。外部には送らない）
  // 行を足すタイプのツールは自分で保存しているので、そのキーを消すだけにする
  const OWN={'gpa.html':'benri-gpa-v1','warikan.html':'benri-warikan','shohizei.html':'benri-shohizei'};
  const main=document.querySelector('main'),head=main&&main.querySelector('.h1row');
  if(isTool&&head){
    const KEY='bt-in:'+me,OFF='bt-memo-off';
    const off=()=>{try{return localStorage.getItem(OFF)==='1'}catch(e){return false}};
    const wipe=()=>{try{localStorage.removeItem(KEY);if(OWN[me])localStorage.removeItem(OWN[me])}catch(e){}};
    const fields=()=>[...main.querySelectorAll('input,select,textarea')].filter(el=>
      !el.closest('.memo,dialog,.guide,#related')&&!el.readOnly&&!el.disabled&&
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

  // 関連ツール: <div id="related"></div>
  const rel=document.getElementById('related');
  if(rel){
    rel.innerHTML='<h2>ほかの便利ツール</h2><div class="grid">'+TOOLS.filter(t=>t[0]!==me)
      .map(t=>card(t,'')).join('')+'</div>';
  }
})();
