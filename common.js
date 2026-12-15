// べんりツール箱 共通スクリプト（ⓘ説明・使い方ダイアログ・関連ツール・お気に入り・入力の保存）
(function(){
  // ツール一覧（新しいツールを作ったらここに1行足す）
  const TOOLS=[
    ['moji-count.html','文字数カウント','レポート・ES・SNSの文字数をすぐ確認'],
    ['gpa.html','GPA・単位計算','成績と単位数からGPAと残り単位を計算'],
    ['warikan.html','割り勘計算・立て替え精算','傾斜割り勘OK、だれがだれにいくら払うかも'],
    ['nissu.html','日数計算','〇日後・期間・締め切りカウントダウン一覧'],
    ['shohizei.html','消費税計算','税込⇔税抜、10%と8%がまざってもOK'],
    ['nenrei.html','年齢・干支計算','満年齢・数え年・干支・和暦・入学年'],
    ['password.html','パスワード生成','安全なランダムパスワードをすぐ作成'],
    ['nenshu-kabe.html','バイト年収計算・年収の壁','178万・136万・130万の壁まであといくら？毎月の記録とグラフも'],
    ['zenkaku.html','全角⇔半角 変換','英数字・記号・カタカナをまとめて変換'],
    ['qr.html','QRコード作成','URLや文章からQRコード、画像で保存OK'],
    ['jikyu-gekkyu.html','時給⇔月給換算','時給から月給・年収、月給から時給を計算'],
    ['kinmu-jikan.html','勤務時間計算','実働時間と給料・1か月のシフトから月給'],
    ['bmi.html','BMI・適正体重計算','身長と体重からBMI・肥満度・適正体重'],
    ['heikin.html','平均点・合計の計算','数字を貼るだけで合計・平均・最大最小・偏差値'],
    ['tani-henkan.html','単位変換','cm・インチ・kg・ポンド・℃・℉・坪・畳を一度に変換'],
    ['romaji.html','ローマ字変換（名前）','パスポートと同じヘボン式、SATO・SATOHもわかる'],
    ['chusen.html','ランダム抽選・くじ引き','名前を入れて当選者・順番・グループ分け'],
    ['timer.html','ストップウォッチ・タイマー','ラップ計測、アラーム音つきタイマー、ポモドーロと今日の勉強時間'],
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
  // ほかの入力は共通の仕組みで覚えつつ、ツールが自分で別に保存している分（消すときだけ一緒に消す）
  const EXTRA={'nissu.html':'benri-nissu-dl','kinmu-jikan.html':'benri-kinmu-shift'};
  const main=document.querySelector('main'),head=main&&main.querySelector('.h1row');
  if(isTool&&head){
    const KEY='bt-in:'+me,OFF='bt-memo-off';
    const off=()=>{try{return localStorage.getItem(OFF)==='1'}catch(e){return false}};
    const wipe=()=>{try{localStorage.removeItem(KEY);if(OWN[me])localStorage.removeItem(OWN[me]);if(EXTRA[me])localStorage.removeItem(EXTRA[me])}catch(e){}};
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
