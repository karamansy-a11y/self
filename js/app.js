const P=D.map((r,i)=>({id:i,name:r[0],cat:r[1],price:r[2],old:r[3],img:r[4],tag:r[5]||'',col:r[6]}));
const $=s=>document.querySelector(s);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const CAT={sw:'Светри',bg:'Сумки',bl:'Блузки',sk:'Спідниці',ct:'Пальта',sh:'Взуття',dr:'Сукні',ac:'Аксесуари'};
const CATIMG={dr:102,bl:96,sh:6,ac:97,sk:48,bg:63,sw:69,ct:35};
const COL={'Чорний':'#111','Сірий':'#777','Фіолетовий':'#5a3a85'};
const I=n=>`images/img-${String(n).padStart(3,'0')}.png`;
const M=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' UAH';
const Q=new URLSearchParams(location.search),page=document.body.dataset.page,m=$('#m');
const sale=p=>p.old?Math.round((1-p.price/p.old)*100):0;
const cnt=()=>get('cart',[]).reduce((a,x)=>a+x.q,0);
const card=p=>`<a class="card" href="product.html?id=${p.id}"><div class="ph">${p.tag=='n'?'<em>Новинка</em>':p.old?`<em>-${sale(p)}%</em>`:''}<img src="${I(p.img)}" alt="${p.name}"></div><div class="inf"><b>${p.name}</b><small>Колір</small><div class="r"><i class="dot" style="background:${sw(p.col)}"></i><span>${p.old?`<s>${M(p.old)}</s> `:''}${M(p.price)}</span></div></div></a>`;
const sw=c=>c.length>2?`linear-gradient(135deg,${c[1]} 50%,${c[2]} 50%)`:c[1];
const SZ={sh:['35','36','37','38','39','40','41']};['sw','bl','sk','ct','dr'].forEach(c=>SZ[c]=['XS','S','M','L','XL']);
const sizesOf=c=>SZ[c]||['One size'];
const chart=c=>c=='sh'?[['Розмір (EU/UA)','Довжина стопи, см'],['35','22.5'],['36','23'],['37','23.5'],['38','24'],['39','24.5'],['40','25'],['41','25.5']]:SZ[c]?[['Розмір','Укр.','Груди, см','Талія, см','Стегна, см'],['XS','40','80–84','62–66','88–92'],['S','42','84–88','66–70','92–96'],['M','44','88–92','70–74','96–100'],['L','46','92–96','74–78','100–104'],['XL','48','96–100','78–82','104–108']]:null;
const spec=x=>`Розмір: ${x.size}<br>Колір: ${x.color}`;
const sv=(c)=>{set('cart',c);$('.cb b').textContent=cnt()||''};

$('#h').innerHTML=`<img class="or" src="${I(0)}" alt=""><img class="or rt" src="${I(0)}" alt=""><div class="top"><a class="logo" href="index.html"><img src="${I(104)}" alt=""><img src="${I(103)}" alt="SELF"></a><div class="ic"><a href="#" id="s"><img src="${I(106)}" alt="Пошук"></a><a href="cart.html" class="cb"><img src="${I(105)}" alt="Кошик"><b>${cnt()||''}</b></a><a href="account.html"><img src="${I(107)}" alt="Кабінет"></a></div></div><nav><a href="new.html">Новинки</a><a href="catalog.html?sale=1">Знижки</a><a href="catalog.html">Каталог</a></nav><form id="sf" action="catalog.html" hidden><input name="q" placeholder="Пошук товару…"></form>`;
$('#s').onclick=e=>{e.preventDefault();const f=$('#sf');f.hidden=!f.hidden;f.q.focus()};
$('#f').innerHTML=`<img src="${I(103)}" alt="SELF" height="34"><small>Follow us</small><div class="so"><img src="images/social-instagram.png" alt="Instagram"><img src="images/social-pinterest.png" alt="Pinterest"><img src="images/social-x.png" alt="X"></div>`;

function grid(items,title,hero=''){
 const ORD=['XS','S','M','L','XL','35','36','37','38','39','40','41','One size'];
 const sizes=ORD.filter(s=>items.some(p=>sizesOf(p.cat).includes(s)));
 const cols=[...new Set(items.flatMap(p=>p.col[0].split(' / ')))].sort();
 const op=(l,arr)=>`<option value="">${l}</option>`+arr.map(x=>`<option value="${x}">${x}</option>`).join('');
 m.innerHTML=`${hero}<section class="w"><h1>${title}</h1><div class="fb"><span>Фільтр:</span><select id="ft"><option value="">Тип товару</option>${Object.entries(CAT).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><select id="fs">${op('Розмір',sizes)}</select><select id="fp"><option value="">Ціна</option><option value="a">Від дешевих</option><option value="d">Від дорогих</option></select><select id="fc">${op('Колір',cols)}</select><button type="button" id="rs" class="rs" hidden>Скинути фільтри</button></div><div class="g" id="g"></div></section>`;
 const ids=['ft','fs','fp','fc'];
 const fit=s=>{const t=document.createElement('span');t.style.cssText='position:absolute;visibility:hidden;white-space:pre;font:inherit';t.textContent=s.options[s.selectedIndex].text;s.parentNode.appendChild(t);s.style.width=t.offsetWidth+17+'px';t.remove()};
 const draw=()=>{const t=$('#ft').value,s=$('#fs').value,c=$('#fc').value,o=$('#fp').value;
  let r=items.filter(p=>(!t||p.cat==t)&&(!s||sizesOf(p.cat).includes(s))&&(!c||p.col[0].split(' / ').includes(c)));
  if(o)r=[...r].sort((x,y)=>o=='a'?x.price-y.price:y.price-x.price);
  $('#g').innerHTML=r.map(card).join('')||'<p>Нічого не знайдено</p>';
  $('#rs').hidden=!ids.some(id=>$('#'+id).value);ids.forEach(id=>fit($('#'+id)))};
 ids.forEach(id=>$('#'+id).onchange=draw);
 $('#rs').onclick=()=>{ids.forEach(id=>$('#'+id).value='');draw()};draw();
}
const hero=(b=1)=>`<section class="w hw"><div class="hero"><div class="ht"><small>Нова колекція</small><h2>ЧОРНА ЛІЛЕЯ</h2><p>Тендітна елегантність у темних відтінках. Для тих, хто любить дивувати.</p>${b?'<a class="btn" href="collection.html">Дивитися колекцію</a>':''}</div><div class="hi"><img src="${I(80)}" alt=""><img src="${I(47)}" alt=""><img src="${I(82)}" alt=""></div></div></section>`;

if(page=='home'){
 m.innerHTML=`${hero()}<section class="w"><h1>Категорії</h1><div class="g4">${Object.entries(CAT).map(([k,v])=>`<a class="cc" href="category.html?c=${k}"><div class="ph"><img src="${I(CATIMG[k])}" alt="${v}"></div><span>${v}</span></a>`).join('')}</div><h1>Бестселери</h1><div class="g">${P.filter(p=>p.tag=='b').map(card).join('')}</div></section>`;
}else if(page=='new')grid(P.filter(p=>p.tag=='n'),'Новинки');
else if(page=='collection')grid(P.filter(p=>p.tag=='c'),'',hero(0));
else if(page=='category'){const c=CAT[Q.get('c')]?Q.get('c'):'sw';document.title='SELF — '+CAT[c];grid(P.filter(p=>p.cat==c),CAT[c]);}
else if(page=='catalog'){const s=(Q.get('q')||'').toLowerCase();let it=P;if(Q.get('sale'))it=it.filter(p=>p.old);if(s)it=it.filter(p=>p.name.toLowerCase().includes(s)||CAT[p.cat].toLowerCase().includes(s));grid(it,Q.get('sale')?'Знижки':s?`Пошук: ${Q.get('q')}`:'Каталог');}
else if(page=='product'){
 const p=P[+Q.get('id')]||P[0],S=sizesOf(p.cat),T=chart(p.cat);let col=p.col[0],sz=S.length==1?S[0]:S.includes('M')?'M':S[3],q=1;document.title='SELF — '+p.name;
 m.innerHTML=`<section class="w pd"><div class="pl"><div class="ph"><img src="${I(p.img)}" alt="${p.name}"></div><div class="th"><div class="ph t"><img src="${I(p.img)}" alt=""></div></div></div><div class="pr"><h1>${p.name}</h1><div class="pc">${M(p.price)}${p.old?` <s>${M(p.old)}</s>`:''}</div><small>${CAT[p.cat]} · Артикул ${1000+p.id}</small><p class="ok">✔ В наявності</p><h4>Колір</h4><div class="cl"><i class="dot sel on" style="background:${sw(p.col)}"></i><span>${col}</span></div><h4>Розмір</h4><div id="sz">${S.map(s=>`<button class="sb${s==sz?' on':''}">${s}</button>`).join('')}</div>${T?`<details class="sc"><summary>Розмірна сітка</summary><table>${T.map((r,i)=>`<tr>${r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table></details>`:'<small class="ns">Універсальний розмір</small>'}<h4>Кількість</h4><div class="qt"><button id="mi">−</button><span id="qv">1</span><button id="pl">+</button></div><button class="btn big" id="add">Додати у кошик</button><p id="gc" class="ok" hidden>✔ Додано до кошика · <a href="cart.html"><u>Перейти до кошика</u></a></p></div></section>`;
 $('#sz').onclick=e=>{if(e.target.classList.contains('sb')){sz=e.target.textContent;document.querySelectorAll('.sb').forEach(b=>b.classList.toggle('on',b==e.target))}};
 $('#mi').onclick=()=>$('#qv').textContent=q=Math.max(1,q-1);$('#pl').onclick=()=>$('#qv').textContent=++q;
 $('#add').onclick=()=>{const c=get('cart',[]),f=c.find(x=>x.id==p.id&&x.size==sz&&x.color==col);f?f.q+=q:c.push({id:p.id,size:sz,color:col,q});sv(c);$('#gc').hidden=false};
}else if(page=='cart'){
 const draw=()=>{const c=get('cart',[]);const tot=c.reduce((a,x)=>a+P[x.id].price*x.q,0);
 m.innerHTML=`<section class="w"><h1>Кошик</h1>${c.length?`<div class="ch"><span>Товар</span><span>Кількість</span><span>Всього</span></div>${c.map((x,i)=>{const p=P[x.id];return `<div class="cr"><a class="ph" href="product.html?id=${p.id}"><img src="${I(p.img)}" alt="${p.name}"></a><div><a href="product.html?id=${p.id}"><b>${p.name}</b></a><small>${spec(x)}</small></div><div class="qt"><button data-a="m" data-i="${i}">−</button><span>${x.q}</span><button data-a="p" data-i="${i}">+</button></div><div class="pc">${M(p.price*x.q)}</div><button class="rm" data-a="d" data-i="${i}" title="Видалити">🗑</button></div>`}).join('')}<div class="tt">Загалом: <b>${M(tot)}</b></div><a class="btn big" href="checkout.html">Оформити замовлення</a>`:`<p>Кошик порожній. <a href="catalog.html"><u>Перейти до каталогу</u></a></p>`}</section>`};
 draw();m.onclick=e=>{const a=e.target.dataset.a;if(!a)return;const c=get('cart',[]),i=+e.target.dataset.i;if(a=='p')c[i].q++;if(a=='m')c[i].q=Math.max(1,c[i].q-1);if(a=='d')c.splice(i,1);sv(c);draw()};
}else if(page=='checkout'){
 const c=get('cart',[]),tot=c.reduce((a,x)=>a+P[x.id].price*x.q,0);
 const fl=[['Прізвище','ln'],["Ім'я",'fn'],['Адреса','ad'],['Місто','ci'],['Індекс','zp'],['Номер телефону','ph']];
 m.innerHTML=`<section class="w"><h1>Оформлення</h1>${c.length?`<div class="co"><form id="fm"><h3>Доставка</h3><div class="fg">${fl.map(([l,n])=>`<label>${l}<input name="${n}" required></label>`).join('')}</div><button class="btn big" type="submit">Продовжити оплату</button></form><aside class="sm"><h3>Підсумок замовлення</h3>${c.map(x=>{const p=P[x.id];return `<div class="sr"><div class="ph"><img src="${I(p.img)}" alt=""></div><div><b>${p.name}</b><small>${spec(x)}<br>${x.q} × ${M(p.price)}</small></div></div>`}).join('')}<div class="tt">Загальна сума: <b>${M(tot)}</b></div></aside></div>`:`<p>Кошик порожній. <a href="catalog.html"><u>До каталогу</u></a></p>`}</section>`;
 const fm=$('#fm');if(fm)fm.onsubmit=e=>{e.preventDefault();const o=get('orders',[]);o.unshift({date:new Date().toLocaleDateString('uk-UA'),items:c});set('orders',o);set('cart',[]);location.href='account.html?ok=1'};
}else if(page=='account'){
 const o=get('orders',[{items:[{id:51,size:'38',color:P[51].col[0],q:1},{id:11,size:'One size',color:P[11].col[0],q:1},{id:56,size:'S',color:P[56].col[0],q:1}]}]);
 m.innerHTML=`<section class="w"><h1>Особистий кабінет</h1>${Q.get('ok')?'<p class="ok">✔ Дякуємо! Замовлення оформлено.</p>':''}<h3>Історія замовлень</h3>${o.map(r=>`<div class="ord">${r.date?`<small>Замовлення від ${r.date}</small>`:''}${r.items.map(x=>{const p=P[x.id];return `<a class="sr" href="product.html?id=${p.id}"><div class="ph"><img src="${I(p.img)}" alt=""></div><div><b>${p.name}</b><small>${spec(x)}</small></div><span class="pc">${M(p.price*x.q)}</span></a>`}).join('')}</div>`).join('')}</section>`;
}
