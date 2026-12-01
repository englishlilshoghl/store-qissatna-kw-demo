const CONFIG={endpoint:'',token:'DEMO'}; // endpoint = Apps Script web app URL (empty in demo)
const SD='١٠ يونيو ٢٠٢٤';
// f: [key,label,type,placeholder,required,opts]; p in KWD; lead=[min,max] working days after approval
const P=[
{id:'frame',img:'frame',n:'إطار الأسماء بالخط العربي',cat:'wedding',p:14,d:'إطار خشبي بتصميم أنيق، أسماؤكم وتاريخكم بخط عربي على ورق كريمي فاخر. هدية زفاف أو خطوبة أو ذكرى.',lead:[5,7],th:{k:'mat'},f:[['n1','الاسم الأول','text','أحمد',1],['n2','الاسم الثاني','text','سارة',1],['date','التاريخ','text',SD,1],['line','جملة قصيرة (اختياري)','text','يوم قلنا نعم',0]]},
{id:'starmap',img:'starmap',n:'خريطة النجوم «ليلة زفافنا»',cat:'wedding',p:12,d:'السماء كما كانت في ليلتكم، مطبوعة بالذهبي على خلفية كحلية بعنوان بالخط العربي وإطار أسود.',lead:[4,6],th:{k:'navy'},f:[['title','العنوان','text','ليلة زفافنا',1],['date','التاريخ (مهم لحساب السماء)','text',SD,1],['city','المدينة والبلد (مهم لحساب السماء)','text','مدينة الكويت، الكويت',1]]},
{id:'mugs',img:'mugs',n:'مج زوجي وزوجتي (طقم اثنين)',cat:'couples',p:8,d:'طقم مجين سيراميك مطفي بحواف ذهبية، «زوجي» و«زوجتي» بخط عربي مع تاريخكم، في علبة هدايا.',lead:[4,6],th:{k:'mugs'},f:[['t1','نص المج الأول','text','زوجي',1],['t2','نص المج الثاني','text','زوجتي',1],['date','التاريخ','text',SD,0]]},
{id:'plaque',img:'plaque',n:'لوحة دعاء الزواج على خشب جوز',cat:'wedding',p:16,d:'«اللهم بارك لهما وبارك عليهما واجمع بينهما في خير» محفورة بالليزر على خشب، مع الأسماء والتاريخ.',lead:[5,8],th:{k:'wood'},f:[['n1','الاسمان','text','أحمد وسارة',1],['date','التاريخ','text',SD,1]]},
{id:'necklace',img:'necklace',n:'سلسلة اسم بالعربي مطلية بالذهب',cat:'couples',p:14,d:'ميدالية بيضاوية باسمك محفور بخط عربي واضح على سلسلة مطلية بالذهب، في علبة هدية.',lead:[5,7],th:{k:'gold'},f:[['name','الاسم (كلمة أو اثنتان)','text','سارة',1],['len','طول السلسلة','sel','',1,['٤٠ سم','٤٥ سم','٥٠ سم']]]},
{id:'keychain',img:'keychain',n:'ميداليات جلد بالحروف والتاريخ (طقم اثنين)',cat:'couples',p:14,d:'ميداليتان جلد بخياطة بارزة وحلقة معدنية، حروفكما والتاريخ محفورة أو مذهبة.',lead:[3,5],th:{k:'leather'},f:[['l1','الحرف الأول','text','أ',1],['l2','الحرف الثاني','text','س',1],['date','التاريخ','text',SD,1],['line','عبارة قصيرة (اختياري)','text','معاً للأبد',0]]},
{id:'cushion',img:'cushion',n:'مخدة «بيتنا الصغير»',cat:'home',p:7,d:'مخدة كتانية بطباعة عربية بلون التيراكوتا وأيقونة بيت صغيرة، مع التاريخ.',lead:[4,6],th:{k:'linen'},f:[['title','العنوان','text','بيتنا الصغير',1],['date','التاريخ (اختياري)','text',SD,0],['col','لون الكتابة','sel','',1,['تيراكوتا','رمادي فحمي']]]},
{id:'guestbook',img:'guestbook',n:'سجل التهاني بغلاف قماش',cat:'wedding',p:22,d:'غلاف أخضر بعنوان «سجل التهاني» وأسماؤكم بالتذهيب، وصفحات لتوقيعات الضيوف.',lead:[7,10],th:{k:'green'},f:[['n1','الأسماء','text','أحمد وسارة',1],['date','التاريخ','text',SD,1]]},
{id:'memorybox',img:'memorybox',n:'صندوق الذكريات الخشبي «قصتنا»',cat:'home',p:19,d:'صندوق خشبي لحفظ رسائلكم وتذاكركم وصوركم، بلوحة معدنية محفورة بعنوان «قصتنا» أو اسمكما.',lead:[5,8],th:{k:'box'},f:[['plate','نص اللوحة','text','قصتنا',1],['n1','الأسماء (اختياري)','text','أحمد وسارة',0]]},
{id:'cards',img:'cards',n:'كروت «عشرة أسباب لأحبك»',cat:'couples',p:6,d:'علبة صلبة بعنوان مذهب وعشرة كروت بخط عربي واضح. كلمات رقيقة ومحتشمة.',lead:[3,5],th:{k:'cards'},f:[['mode','النص','sel','',1,['نصوص جاهزة من عندنا','أكتب أسبابي بنفسي']],['note','لو ستكتب بنفسك: اكتب الأسباب (حتى ١٠، كل سبب في سطر)','area','سبب ١\nسبب ٢',0]]},
{id:'tray',img:null,n:'صينية تقديم خشبية بالأسماء',cat:'home',p:15,d:'صينية خشب بمقبضين، أسماؤكم وتاريخكم محفورة بالليزر. للضيافة أو للتزيين. [الخامة والمقاس بحسب المطبعة]',lead:[5,8],th:{k:'tray'},f:[['n1','الاسمان','text','أحمد وسارة',1],['date','التاريخ','text',SD,1]]},
{id:'coasters',img:null,n:'طقم كوسترات خشب بالأسماء (٤ قطع)',cat:'home',p:6,d:'أربع قطع كوستر خشب بحفر ليزر: الأسماء والتاريخ وزخرفة بسيطة. [الخامة بحسب المطبعة]',lead:[4,6],th:{k:'coaster'},f:[['n1','الاسمان','text','أحمد وسارة',1],['date','التاريخ','text',SD,1]]},
{id:'acrylic',img:null,n:'لوحة أكريليك بالأسماء والتاريخ',cat:'wedding',p:10,d:'لوحة أكريليك شفافة بقاعدة، أسماؤكم بالخط العربي مع التاريخ. [القص والطباعة بحسب المطبعة]',lead:[4,6],th:{k:'acrylic'},f:[['n1','الاسمان','text','أحمد وسارة',1],['date','التاريخ','text',SD,1]]},
{id:'bundle',img:'mugs',img2:['frame','cards'],n:'بوكس العروسين (مجان + كروت + ميداليتان)',cat:'boxes',p:25,was:28,d:'بوكس هدية جاهز: طقم مجين «زوجي وزوجتي»، كروت «عشرة أسباب»، وميداليتا جلد، بالأسماء والتاريخ. أوفر من الشراء منفصلاً.',lead:[5,8],th:{k:'bundle'},f:[['n1','الاسمان','text','أحمد وسارة',1],['date','التاريخ','text',SD,1],['l1','حرف الأول للميدالية','text','أ',1],['l2','حرف الثاني للميدالية','text','س',1]]}
];
const CATS={all:'الكل',wedding:'الزفاف',couples:'للأزواج',home:'للبيت الجديد',boxes:'بوكسات'};
const SHIP_FEE=2; // PLACEHOLDER KWD, not sourced
const GOV=['العاصمة','حولي','الفروانية','الأحمدي','الجهراء','مبارك الكبير'];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>(+n).toFixed(3).replace(/\.?0+$/,m=>m=='.000'?'':m)+' د.ك';
const fmtn=n=>(+n).toFixed(3)+' د.ك';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cart=[];try{cart=JSON.parse(localStorage.getItem('kwcart')||'[]').filter(c=>P.find(p=>p.id==c.id))}catch(e){cart=[]}
const save=()=>{try{localStorage.setItem('kwcart',JSON.stringify(cart))}catch(e){cart.forEach(c=>c.pic='');localStorage.setItem('kwcart',JSON.stringify(cart))}$('#cc').textContent=cart.reduce((a,b)=>a+b.q,0)};
const prod_=id=>P.find(x=>x.id==id);
const sub=()=>cart.reduce((a,c)=>a+prod_(c.id).p*c.q,0);
const shipFee=()=>cart.length?SHIP_FEE:0;
const STEPS=[['١','تطلب','تختار المنتج وتكتب الأسماء والتاريخ'],['٢','معاينة التصميم','نرسل لك صورة التصميم على واتساب'],['٣','موافقتك','تراجع الإملاء وتوافق كتابةً أو تطلب تعديلاً'],['٤','التصنيع والتوصيل','نبدأ التصنيع بعد موافقتك فقط']];
const flow=c=>`<div class="flow ${c?'compact':''}">${STEPS.map(s=>`<div class="fs"><span class="fn">${s[0]}</span><b>${s[1]}</b>${c?'':`<p>${s[2]}</p>`}</div>`).join('')}</div>`;
const approvalNote='لا نبدأ التصنيع قبل موافقتك على معاينة التصميم. بعد موافقتك يصبح النص المعتمد مسؤوليتك. [شروط الاسترجاع للمنتجات المخصصة تُحدد بعد المراجعة القانونية]';
function pvHTML(p,v){const g=k=>{const x=(v[k]||'').trim();return x||(p.f.find(f=>f[0]==k)||[])[3]||''};const dt=g('date');
 switch(p.th.k){
 case 'mat':return `<div class="pv mat"><div class="nm">${esc(g('n1'))}<br>و${esc(g('n2'))}</div><div class="dt">${esc(dt)}</div><div class="sm">${esc(g('line'))}</div></div>`;
 case 'navy':return `<div class="pv navy"><div class="circ">✦ ✧ ✦</div><div class="nm">${esc(g('title'))}</div><div class="dt">${esc(dt)}</div><div class="sm">${esc(g('city'))}</div></div>`;
 case 'mugs':return `<div class="pv mugs"><div class="mg"><div class="nm">${esc(g('t1'))}</div><div class="sm">${esc(dt)}</div></div><div class="mg"><div class="nm">${esc(g('t2'))}</div><div class="sm">${esc(dt)}</div></div></div>`;
 case 'wood':return `<div class="pv wood"><div class="nm sm2">اللهم بارك لهما وبارك عليهما<br>واجمع بينهما في خير</div><div class="sm">${esc(g('n1'))} · ${esc(dt)}</div></div>`;
 case 'gold':return `<div class="pv gold"><div class="oval"><span>${esc(g('name'))}</span></div></div>`;
 case 'leather':return `<div class="pv leather"><div class="tag t1"><div class="nm">${esc(g('l1'))} + ${esc(g('l2'))}</div><div class="sm">${esc(dt)}</div></div><div class="tag t2"><div class="nm sm2">${esc(g('line'))}</div><div class="sm">${esc(dt)}</div></div></div>`;
 case 'linen':{const c=(v.col||'تيراكوتا')=='تيراكوتا'?'#B5553A':'#4a4642';return `<div class="pv linen"><div class="nm" style="color:${c}">${esc(g('title'))}</div><div class="sm" style="color:${c}">${esc(dt)}</div></div>`}
 case 'green':return `<div class="pv green"><div class="sm2 gl">سجل التهاني</div><div class="nm">${esc(g('n1'))}</div><div class="sm">${esc(dt)}</div></div>`;
 case 'box':return `<div class="pv box"><div class="plate">${esc(g('plate'))}</div><div class="sm">${esc(g('n1'))}</div></div>`;
 case 'cards':return `<div class="pv cards"><div class="nm">عشرة أسباب لأحبك</div><div class="sm">${(v.mode||'نصوص جاهزة من عندنا')=='نصوص جاهزة من عندنا'?'الكروت: نصوص جاهزة من عندنا':'الكروت: بنصوصك أنت'}</div></div>`;
 case 'tray':return `<div class="pv tray"><div class="tr"><div class="nm">${esc(g('n1'))}</div><div class="sm">${esc(dt)}</div></div></div>`;
 case 'coaster':return `<div class="pv coaster">${[0,1,2,3].map(()=>`<div class="co"><div class="nm sm2">${esc(g('n1'))}</div><div class="sm">${esc(dt)}</div></div>`).join('')}</div>`;
 case 'acrylic':return `<div class="pv acrylic"><div class="ac"><div class="nm">${esc(g('n1'))}</div><div class="sm">${esc(dt)}</div></div></div>`;
 case 'bundle':return `<div class="pv bundle"><div class="bx"><b>بوكس العروسين</b><span>${esc(g('n1'))} · ${esc(dt)}</span><span>ميدالية: ${esc(g('l1'))} + ${esc(g('l2'))}</span><span>مجان + كروت + ميداليتان</span></div></div>`}
 return ''}
const pic=(p,s)=>p.img?`<img loading="lazy" src="img/${p.img}${s?'-s':''}.jpg" alt="${esc(p.n)}">`:`<div class="ph">${pvHTML(p,{})}<small>صورة المنتج النهائية قيد التصوير</small></div>`;
const card=p=>`<a class="card" href="#/p/${p.id}">${pic(p,1)}<div class="t"><h3>${p.n}</h3><div class="p">${fmt(p.p)}${p.was?` <s>${fmt(p.was)}</s>`:''}</div><div class="eta">معاينة قبل التصنيع</div></div></a>`;
const FAQ=[['هل أرى التصميم قبل التصنيع؟','نعم. بعد طلبك نرسل لك معاينة التصميم بالأسماء والتاريخ على واتساب، ولا نبدأ التصنيع قبل موافقتك.'],['وإذا وجدت خطأ في المعاينة؟','أخبرنا وسنعدلها قبل التصنيع. عدد التعديلات المجانية [يحدد عند الإطلاق].'],['متى يمكنني الاسترجاع؟','بعد موافقتك على المعاينة يبدأ التصنيع والمنتج مخصص باسمكم. [شروط الاسترجاع تُحدد بعد المراجعة القانونية وفق نظام التجارة الرقمية في الكويت]'],['كيف أدفع؟','الدفع عند الاستلام متاح بعد تأكيد واتساب. الدفع بكي نت قريباً.'],['هل التوصيل لكل مناطق الكويت؟','نعم، لجميع المحافظات. [رسوم التوصيل ومدته تتحدد بعد اختيار شركة التوصيل]']];
function home(){return `
<div class="hero"><div><div class="orn">◆ ◆ ◆</div><h1>هدية تحكي<br>قصتكم</h1><p>أسماؤكم وتاريخكم بخط عربي أصيل، على خشب وجلد وسيراميك. نصمم كل قطعة خصيصاً لكم، وترى معاينة التصميم وتوافق عليها قبل أن نبدأ التصنيع.</p><a class="btn" href="#/shop">اختر هديتك</a> <a class="btn ghost" href="#/how">كيف نعمل</a></div><div class="heroimg"><img src="img/frame.jpg" alt="إطار الأسماء"></div></div>
<div class="strip"><div><span>◆ معاينة وموافقة قبل التصنيع</span><span>◆ تصميم عربي مراجع حرفاً بحرف</span><span>◆ تغليف جاهز للإهداء</span><span>◆ توصيل لجميع مناطق الكويت</span></div></div>
<section><div class="sec-h"><div class="orn">◆</div><h2>الأكثر طلباً</h2><p>قطع تُصنع خصيصاً باسمكم</p></div><div class="grid">${['frame','plaque','mugs','bundle'].map(i=>card(prod_(i))).join('')}</div></section>
<section style="background:var(--cream2);max-width:none"><div style="max-width:1180px;margin:auto"><div class="sec-h"><h2>ترى قبل أن نصنع</h2><p>لا يبدأ تصنيع طلبك إلا بعد موافقتك على معاينة التصميم</p></div>${flow()}<p class="note c">${approvalNote} <span class="draft">(صيغة مسودة)</span></p></div></section>
<section><div class="sec-h"><h2>كل الهدايا</h2></div><div class="grid">${P.filter(p=>!['frame','plaque','mugs','bundle'].includes(p.id)).map(card).join('')}</div></section>
<section style="background:var(--cream2);max-width:none"><div style="max-width:820px;margin:auto"><div class="sec-h"><h2>أسئلة شائعة</h2></div>${FAQ.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></section>
<section class="quote"><h2>قصتكم تستحق أن تُكتب</h2><p>اختر هديتك وأرسل لنا الأسماء والتاريخ، ونرسل لك المعاينة.</p><a class="btn gold" href="#/shop">ابدأ الآن</a></section>`}
function shop(c){c=CATS[c]?c:'all';const l=P.filter(p=>c=='all'||p.cat==c);return `<section><div class="sec-h"><h2>الهدايا</h2><div class="tabs">${Object.entries(CATS).map(([k,v])=>`<a href="#/shop/${k}" class="${k==c?'on':''}">${v}</a>`).join('')}</div></div><div class="grid">${l.map(card).join('')}</div></section>`}
function field([k,l,t,ph,req,o]){const r=req?'<em>*</em>':'';
 if(t=='sel')return `<label for="f-${k}">${l}${r}</label><select id="f-${k}" onchange="pv()">${o.map(x=>`<option>${x}</option>`).join('')}</select>`;
 if(t=='area')return `<label for="f-${k}">${l}${r}</label><textarea id="f-${k}" rows="4" placeholder="${esc(ph)}" oninput="pv()"></textarea>`;
 return `<label for="f-${k}">${l}${r}</label><input id="f-${k}" placeholder="${esc(ph)}" oninput="pv()" autocomplete="off"><div class="err" id="e-${k}"></div>`}
const dayName=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function addWork(d,n){d=new Date(d);while(n>0){d.setDate(d.getDate()+1);if(d.getDay()!=5&&d.getDay()!=6)n--}return d}
const ar=d=>d.toLocaleDateString('ar-KW',{day:'numeric',month:'long',year:'numeric',weekday:'long'});
const SHIP_DAYS=[1,3]; // PLACEHOLDER
function prod(id){const p=prod_(id);if(!p)return shop();const rel=P.filter(x=>x.id!=id&&x.cat==p.cat).concat(P.filter(x=>x.id!=id&&x.cat!=p.cat)).slice(0,4);
return `<section class="pp"><div class="gal">${p.img?`<img id="gimg" src="img/${p.img}.jpg" alt="${esc(p.n)}" onclick="zoom('${p.img}')" title="اضغط للتكبير"><div class="hint c">اضغط على الصورة للتكبير. الأسماء في الصورة مثال.</div>`:`<div class="ph big">${pvHTML(p,{})}<small>صورة المنتج النهائية قيد التصوير. المسودة أدناه توضح التصميم.</small></div>`}</div><div><div class="crumbs"><a href="#/">الرئيسية</a> / <a href="#/shop">الهدايا</a> / ${p.n}</div><h1>${p.n}</h1><div class="price">${fmt(p.p)}${p.was?` <s>${fmt(p.was)}</s>`:''}</div><p>${p.d}</p>
<div class="form"><h4>١. اكتب بياناتك</h4>${p.f.map(field).join('')}
<h4 style="margin-top:18px">٢. مسودة التصميم (للتوضيح)</h4><div id="pvbox"></div><p class="hint">هذه مسودة سريعة للتوضيح. نرسل لك معاينة التصميم الحقيقية على واتساب وتوافق عليها قبل التصنيع.</p></div>
<div class="row"><input id="qty" class="qty" type="number" min="1" max="20" value="1" aria-label="الكمية"><button class="btn" onclick="add('${id}')">أضف للسلة</button><span class="eta2">التجهيز بعد موافقتك: ${p.lead[0]} إلى ${p.lead[1]} أيام عمل [تقديري]</span></div>
<div class="mini"><b>طريقة الطلب</b>${flow(true)}<p class="hint">${approvalNote}</p></div>
<details><summary>التوصيل</summary><p>لجميع مناطق الكويت. [الرسوم والمدة بعد اختيار شركة التوصيل]. الدفع عند الاستلام بعد تأكيد واتساب.</p></details><details><summary>الاسترجاع</summary><p>${approvalNote} <a href="#/returns">التفاصيل</a></p></details></div></section>
<section><div class="sec-h"><h2>هدايا أخرى</h2></div><div class="grid">${rel.map(card).join('')}</div></section>`}
const vals=()=>{const v={};$$('[id^=f-]').forEach(e=>v[e.id.slice(2)]=e.value);return v};
function pv(){const b=$('#pvbox');if(!b)return;const p=prod_(location.hash.split('/')[2]);if(p)b.innerHTML=pvHTML(p,vals())}
function validate(p){let ok=true;p.f.forEach(([k,l,t,ph,req])=>{const e=$('#f-'+k),m=$('#e-'+k);if(!e||!m)return;m.textContent='';e.classList.remove('bad');const x=e.value.trim();
 if(req&&!x){m.textContent='هذا الحقل مطلوب';ok=false;e.classList.add('bad')}
 else if(x&&k!='note'&&/[A-Za-z]{3,}/.test(x)){m.textContent='اكتب بالعربي من فضلك (نص التصميم بالعربي)';ok=false;e.classList.add('bad')}});
 if(!ok){const f=document.querySelector('.bad');if(f)f.focus()}return ok}
async function snap(){try{const el=$('#pvbox .pv');if(!el||!window.html2canvas)return '';const c=await html2canvas(el,{backgroundColor:null,scale:1.5});return c.toDataURL('image/jpeg',.82)}catch(e){return ''}}
async function add(id){const p=prod_(id);if(!validate(p))return;const v=vals();const o=p.f.map(([k,l])=>[l.replace(/ \(.*\)/,''),(v[k]||'').trim()]).filter(x=>x[1]);const q=Math.min(20,Math.max(1,parseInt($('#qty').value)||1));
 const pc=await snap();const key=id+JSON.stringify(o);const ex=cart.find(c=>c.key==key);if(ex)ex.q=Math.min(20,ex.q+q);else cart.push({key,id,o,q,pic:pc});save();draw();toast('أضيفت إلى السلة');open_()}
function chg(i,d){cart[i].q=Math.min(20,Math.max(1,cart[i].q+d));save();draw()}
const rm=i=>{cart.splice(i,1);save();draw()};
function draw(){const el=$('#items');
 if(!cart.length){el.innerHTML='<div class="empty"><p>السلة فارغة</p><a class="btn ghost" href="#/shop" onclick="close_()">تصفح الهدايا</a></div>';$('#df').style.display='none';return}
 $('#df').style.display='block';
 el.innerHTML=cart.map((c,i)=>{const p=prod_(c.id);return `<div class="it">${c.pic?`<img src="${c.pic}" alt="">`:p.img?`<img src="img/${p.img}-s.jpg" alt="">`:'<div></div>'}<div><b>${p.n}</b><small>${c.o.map(x=>esc(x[0])+': '+esc(x[1])).join('<br>')}</small><div class="qrow"><button aria-label="نقص" onclick="chg(${i},-1)">−</button><span>${c.q}</span><button aria-label="زد" onclick="chg(${i},1)">+</button><button class="x" onclick="rm(${i})">حذف</button></div></div><div class="ip">${fmtn(p.p*c.q)}</div></div>`}).join('');
 const s=sub(),sh=shipFee();$('#sub').textContent=fmtn(s);$('#shp').textContent=fmtn(sh)+' [مؤقت]';$('#tot').textContent=fmtn(s+sh)}
const open_=()=>{$('#drawer').classList.add('open');$('#veil').classList.add('on');$('#drawer').setAttribute('aria-hidden','false')},close_=()=>{$('#drawer').classList.remove('open');$('#veil').classList.remove('on');$('#drawer').setAttribute('aria-hidden','true')};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1800)}
function zoom(img){$('#lb').innerHTML=`<img src="img/${img}.jpg" alt="">`;$('#lb').classList.add('on')}
function checkout(){if(!cart.length)return;close_();$('#co').classList.add('on');$('#co-s').innerHTML=cart.map(c=>`<li>${prod_(c.id).n} ×${c.q}</li>`).join('');$('#co-t').textContent=$('#tot').textContent;$('#co-form').style.display='block';$('#co-out').style.display='none'}
let LAST=null;
function mkorder(){const g=i=>$('#'+i).value.trim();let ok=true;
 const rules={cn:v=>!!v,cp:v=>/^(\+?965)?[569]\d{7}$/.test(v.replace(/[\s-]/g,'')),cg:v=>!!v,cb:v=>!!v,ca:v=>!!v};
 Object.entries(rules).forEach(([i,f])=>{const bad=!f(i=='cg'?$('#cg').value:g(i));$('#e-'+i).textContent=bad?(i=='cp'?'اكتب رقم موبايل كويتي صحيح (٨ أرقام)':'هذا الحقل مطلوب'):'';if(bad)ok=false});
 if(!$('#agree').checked){$('#e-agree').textContent='يجب الموافقة على هذا الشرط';ok=false}else $('#e-agree').textContent='';
 if(!ok)return;
 const now=new Date(),n=Math.floor(Math.random()*9000+1000),id='KW-'+now.toISOString().slice(0,10).replace(/-/g,'')+'-'+n;
 const maxLead=Math.max(...cart.map(c=>prod_(c.id).lead[1])),approveBy=addWork(now,1),ready=addWork(approveBy,maxLead),deliv=addWork(ready,SHIP_DAYS[1]),delivMin=addWork(addWork(approveBy,Math.max(...cart.map(c=>prod_(c.id).lead[0]))),SHIP_DAYS[0]);
 const iso=d=>d.toISOString();const s=sub(),sh=shipFee();
 const items=cart.map((c,i)=>{const p=prod_(c.id);return {line:i+1,product:p.n,product_id:p.id,qty:c.q,unit_price_kwd:p.p,line_total_kwd:p.p*c.q,personalization:Object.fromEntries(c.o),preview_file:`preview-${i+1}-${p.id}.jpg`,preview_image_base64:c.pic||''}});
 LAST={order_id:id,source:'demo',created_at:iso(now),created_local:now.toLocaleString('ar-KW',{timeZone:'Asia/Kuwait'}),status:'بانتظار إرسال المعاينة للعميل',
  customer:{name:g('cn'),phone:g('cp'),governorate:$('#cg').value,area:g('ca'),block:g('cb'),street:g('cs'),house:g('ch'),notes:g('cx')},
  items,subtotal_kwd:s,shipping_kwd:sh,shipping_is_placeholder:true,total_kwd:s+sh,currency:'KWD',payment_method:'COD',
  timeline:{order_received:iso(now),preview_due_by:iso(approveBy),preview_sent_at:null,preview_approved_at:null,production_started_at:null,estimated_ready:iso(ready),estimated_delivery_from:iso(delivMin),estimated_delivery_to:iso(deliv),delivered_at:null,estimate_note:'تقدير يفترض موافقة العميل خلال يوم عمل واحد، وعطلة الجمعة والسبت'},
  consent:{accepted:true,at:iso(now),text:$('#agree-t').textContent.trim()},token:CONFIG.token};
 const msg='السلام عليكم، حاب أطلب (رقم الطلب '+id+'):\n'+items.map(i=>'• '+i.product+' ×'+i.qty+'\n  '+Object.entries(i.personalization).map(([k,v])=>k+': '+v).join(' | ')).join('\n')+'\n\nالإجمالي: '+fmtn(s+sh)+' (التوصيل مؤقت)\nالاسم: '+LAST.customer.name+'\nالموبايل: '+LAST.customer.phone+'\nالمحافظة: '+LAST.customer.governorate+' - '+LAST.customer.area+' - قطعة '+LAST.customer.block+(LAST.customer.street?' - شارع '+LAST.customer.street:'')+(LAST.customer.house?' - منزل '+LAST.customer.house:'')+'\nالدفع: عند الاستلام\n\nمفهوم أن التصنيع يبدأ بعد موافقتي على معاينة التصميم.';
 $('#msg').textContent=msg;
 const folder=id+'_'+LAST.customer.name.replace(/\s+/g,'-');
 $('#drive').innerHTML=`<b>ما سيُحفظ في درايف المطبعة:</b><br>📁 الطلبات / ${esc(now.toISOString().slice(0,7))} / ${esc(folder)}<br>${['order.json (كل التفاصيل)','order-summary.txt (ملخص للمطبعة)',...items.map(i=>i.preview_file+' (صورة المعاينة)')].map(x=>'📄 '+esc(x)).join('<br>')}<br>＋ صف جديد في جدول «الطلبات» (التاريخ، الرقم، العميل، المنتجات، السعر، موعد التسليم المتوقع، الحالة)<div class="hint" style="margin-top:6px">طلب ${esc(id)} · التسليم المتوقع: ${ar(delivMin)} إلى ${ar(deliv)} (تقديري)</div>`;
 $('#thumbs').innerHTML=items.filter(i=>i.preview_image_base64).map(i=>`<img src="${i.preview_image_base64}" alt="">`).join('');
 $('#co-form').style.display='none';$('#co-out').style.display='block';
 $('#sendst').textContent=CONFIG.endpoint?'جارٍ الحفظ...':'نسخة تجريبية: لم يُحفظ شيء ولم يُرسل شيء.';
 if(CONFIG.endpoint)fetch(CONFIG.endpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(LAST)}).then(()=>{$('#sendst').textContent='تم إرسال الطلب للحفظ.'}).catch(()=>{$('#sendst').textContent='تعذر الحفظ، انسخ الرسالة وأرسلها على واتساب.'})}
function copyMsg(){const t=$('#msg').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('نُسخت الرسالة'),()=>toast('حدد الرسالة وانسخها'))}
function dlJson(){if(!LAST)return;const b=new Blob([JSON.stringify(LAST,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=LAST.order_id+'.json';a.click()}
const closeCo=()=>$('#co').classList.remove('on');
const DRAFT='<p class="note">صفحة مسودة: لم تُراجع قانونياً ولم يتم التحقق من نصوص نظام التجارة الرقمية الكويتي (المرسوم بقانون رقم ١٠ لسنة ٢٠٢٦ وفق مصادر ثانوية). الأسعار والمدد والرسوم نهائية بعد تأكيد المطبعة وشركة التوصيل.</p>';
const PAGES={
how:['كيف نعمل',`<p>كل قطعة تُصنع باسمكم، لذلك المعاينة هي أهم خطوة.</p>${flow()}<h3>لماذا المعاينة؟</h3><p>ترى التصميم بالأسماء والتاريخ كما سيُصنع، وتراجع الإملاء، ثم توافق. لا مفاجآت عند الاستلام.</p><p class="note">${approvalNote}</p>${DRAFT}`],
returns:['الاستبدال والاسترجاع',`${flow(true)}<h3>قبل الموافقة على المعاينة</h3><p>يمكنك تعديل النص أو إلغاء الطلب دون رسوم، لأن التصنيع لم يبدأ. عدد التعديلات المجانية [يحدد عند الإطلاق].</p><h3>بعد الموافقة</h3><p>موافقتك تعني اعتماد النص والتصميم والبدء في التصنيع. [هل تُستثنى المنتجات المخصصة من حق الاسترجاع خلال ١٤ يوماً؟ يجب تأكيده قانونياً قبل النشر].</p><h3>العيب</h3><p>إذا وصلتك قطعة بها عيب تصنيع أو كسر توصيل، صورها (ويفضل تصوير فتح الطرد) خلال ٤٨ ساعة، وسنصلحها أو نعيد صنعها مجاناً.</p><h3>اختلاف عن المعاينة</h3><p>إذا اختلفت القطعة عن المعاينة التي وافقت عليها، نعيد التنفيذ مجاناً. إذا كان الخطأ في نص أكدته أنت، لا نتحمل التكلفة.</p>${DRAFT}`],
shipping:['التوصيل والدفع',`<h3>التوصيل</h3><p>لجميع محافظات الكويت. [رسوم التوصيل ومدته تتحدد بعد اختيار شركة التوصيل. القيمة في السلة مؤقتة للعرض فقط]. التوصيل يبدأ بعد انتهاء التصنيع.</p><h3>الدفع عند الاستلام</h3><p>متاح بعد تأكيد واتساب للطلب والعنوان وموافقتك على المعاينة.</p><h3>الدفع بكي نت والبطاقات</h3><p>قريباً. لا نضيف أي رسوم على الدفع الإلكتروني.</p>${DRAFT}`],
privacy:['الخصوصية',`<p>نجمع الاسم ورقم الهاتف والعنوان ونص التخصيص وصورة المعاينة لتنفيذ الطلب والتوصيل والتواصل معك. نحفظ ملف الطلب لدى المطبعة المنفذة وشركة التوصيل بالقدر اللازم فقط. لا نبيع بياناتك. لا نخزن بيانات بطاقات الدفع. [اسم الجهة المسؤولة ورقم السجل التجاري عند الإطلاق]</p>${DRAFT}`],
contact:['اتصل بنا',`<p>الطلبات والاستفسارات عبر واتساب. <span class="note">رقم الواتساب ورقم السجل التجاري يضافان عند الإطلاق.</span></p>`]};
const TITLES={how:'كيف نعمل',returns:'الاسترجاع',shipping:'التوصيل والدفع',privacy:'الخصوصية',contact:'اتصل بنا'};
function route(){const h=location.hash.slice(2).split('/'),m=$('#main');let html,t='قصتنا | هدايا الزفاف والأزواج بالخط العربي في الكويت';
 if(!h[0])html=home();else if(h[0]=='shop'){html=shop(h[1]);t='الهدايا | قصتنا'}else if(h[0]=='p'&&prod_(h[1])){html=prod(h[1]);t=prod_(h[1]).n+' | قصتنا'}else if(PAGES[h[0]]){html=`<div class="page"><h1>${PAGES[h[0]][0]}</h1>${PAGES[h[0]][1]}</div>`;t=TITLES[h[0]]+' | قصتنا'}else html=home();
 m.innerHTML=html;document.title=t;scrollTo(0,0);close_();$('#nav').classList.remove('open');if(h[0]=='p')pv();
 $$('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#/'+h[0]))}
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key=='Escape'){close_();closeCo();$('#lb').classList.remove('on')}});
document.addEventListener('DOMContentLoaded',()=>{$('#cg').innerHTML='<option value="">اختر المحافظة</option>'+GOV.map(x=>`<option>${x}</option>`).join('');save();draw();route()});
document.addEventListener('input',e=>{const t=e.target;if(!t.id)return;const m=document.getElementById('e-'+(t.id.startsWith('f-')?t.id.slice(2):t.id));if(m&&t.value.trim())m.textContent='';t.classList.remove('bad')});
document.addEventListener('change',e=>{if(e.target.id=='agree'&&e.target.checked)$('#e-agree').textContent=''});
