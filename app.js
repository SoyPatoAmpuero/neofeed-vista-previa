
(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],terms=[["Tetina", "La pieza flexible de la mamadera que el beb\u00e9 succiona para tomar leche. No es lo mismo que el chupete ni que el cubretetina."], ["Flujo de la tetina", "Qu\u00e9 tan r\u00e1pido sale el l\u00edquido por la tetina. \u00abLento\u00bb y \u00abr\u00e1pido\u00bb se interpretan dentro de la l\u00ednea de cada marca; no equivalen autom\u00e1ticamente entre fabricantes."], ["Tetina de flujo lento", "Una tetina cuyo paso de l\u00edquido es m\u00e1s lento en comparaci\u00f3n con otras referencias de su misma l\u00ednea. La etiqueta describe el producto; no indica por s\u00ed sola cu\u00e1l necesita un beb\u00e9."], ["SSS, SS y S (Pigeon)", "C\u00f3digos que distinguen referencias de tetina en l\u00edneas de Pigeon. SSS identifica una opci\u00f3n de flujo especialmente lento. Revisa siempre la l\u00ednea y el modelo antes de comparar."], ["Preemie o P (Dr. Brown\u2019s)", "Nombre de una tetina de flujo bajo de Dr. Brown\u2019s. \u00abPreemie\u00bb significa \u00abprematuro\u00bb en ingl\u00e9s; en este contexto tambi\u00e9n identifica una referencia concreta del cat\u00e1logo."], ["Ultra-Preemie (Dr. Brown\u2019s)", "Una tetina de Dr. Brown\u2019s que deja pasar el l\u00edquido m\u00e1s lentamente que la Preemie de la misma marca. No equivale autom\u00e1ticamente a un c\u00f3digo de Pigeon."], ["Nivel 1 y Nivel 2 (Dr. Brown\u2019s)", "Niveles de flujo de la marca. En una misma l\u00ednea, el Nivel 2 ofrece un flujo mayor que el Nivel 1. Los n\u00fameros no son edades ni pasos obligatorios."], ["Tetina con rosca y sin rosca", "Son presentaciones que se distinguen por si la pieza incluye o no un anillo roscado para fijarla a la mamadera. Revisa la foto y qu\u00e9 incluye la referencia exacta."], ["Cubretetina", "Cubierta que protege la tetina cuando no se usa. No es el anillo que la fija ni se debe dar por incluida si la ficha no lo confirma."], ["Anillo o collar roscado", "Pieza que se enrosca en el cuello de la mamadera para sujetar la tetina. En una ficha tambi\u00e9n puede aparecer como \u00abrosca\u00bb."], ["Cuello angosto o ancho", "Describe la abertura de la mamadera donde se instala la tetina. Dos mamaderas del mismo volumen pueden tener cuellos distintos y necesitar piezas diferentes."], ["Compatibilidad", "Indica qu\u00e9 piezas est\u00e1n hechas para funcionar juntas. Para comprobarla, revisa la marca, la l\u00ednea y el modelo, no solo la capacidad o el parecido visual."], ["Mililitros (ml)", "Unidad de volumen. Si una mamadera dice \u00ab100 ml\u00bb o \u00ab200 ml\u00bb, ese n\u00famero describe cu\u00e1nto l\u00edquido puede contener, no cu\u00e1nto deber\u00eda tomar el beb\u00e9."], ["Pack de dos", "Una presentaci\u00f3n de venta que incluye dos unidades del producto indicado. Si dice \u00abpack de dos tetinas\u00bb, son dos tetinas, no dos mamaderas."], ["SKU o c\u00f3digo de producto", "C\u00f3digo que identifica una referencia exacta en el cat\u00e1logo. Ayuda a distinguir productos que se ven parecidos, por ejemplo, una tetina con rosca de otra sin rosca."], ["Sistema de alimentaci\u00f3n especial", "Conjunto de mamadera, tetina y piezas espec\u00edficas dise\u00f1ado para apoyar determinadas dificultades de alimentaci\u00f3n. \u00abSpecialty Feeding System\u00bb es el nombre que usa Dr. Brown\u2019s para uno de esos sistemas."], ["V\u00e1lvula unidireccional", "En el sistema de alimentaci\u00f3n especial de Dr. Brown\u2019s, es una pieza que permite que el l\u00edquido avance hacia la tetina y limita su retorno. Es distinta del respiradero."], ["Sistema de ventilaci\u00f3n o respiradero", "Pieza o conjunto que deja entrar aire a la mamadera mientras sale el l\u00edquido. Su forma y sus componentes dependen del modelo."], ["Reci\u00e9n nacido (RN)", "RN es la abreviatura de \u00abreci\u00e9n nacido\u00bb. En una ficha puede formar parte del nombre o etiqueta del producto; no significa que sea adecuado para todos los reci\u00e9n nacidos."], ["Prematuro", "Beb\u00e9 que naci\u00f3 antes de completar 37 semanas de gestaci\u00f3n. La palabra en un envase o una ficha no basta para saber si una referencia es apropiada para un beb\u00e9 en particular."], ["Alimentaci\u00f3n oral", "Alimentarse por la boca. En el contexto de NeoFeed incluye, por ejemplo, tomar leche del pecho o de la mamadera."], ["Succi\u00f3n", "Acci\u00f3n de generar una presi\u00f3n con la boca para tomar l\u00edquido del pecho o de la tetina. Es distinta de tragarlo."], ["Degluci\u00f3n", "Es el acto de tragar: llevar el l\u00edquido o el alimento desde la boca hacia el es\u00f3fago."], ["Coordinaci\u00f3n succi\u00f3n\u2013degluci\u00f3n\u2013respiraci\u00f3n", "C\u00f3mo se alternan succionar, tragar y respirar durante una toma. Es un concepto de alimentaci\u00f3n infantil, no un nivel de tetina."], ["Disfagia", "T\u00e9rmino cl\u00ednico para la dificultad al tragar l\u00edquidos o alimentos. Su significado es informativo: el glosario no sirve para diagnosticarla."]],products=[["Dr. Brown\u2019s", "Sistema especial \u00b7 250 ml", "SB815-MED", 14240], ["Dr. Brown\u2019s", "Tetinas Ultra Preemie", "SN611-MED", 11980], ["Pigeon", "Vidrio \u00b7 100 ml \u00b7 SSS", "00186SSS", 15990], ["Dr. Brown\u2019s", "Tetinas Preemie", "SN011-MED", 7980], ["Dr. Brown\u2019s", "Mamadera \u00b7 120 ml", "SB41005", 11390], ["Dr. Brown\u2019s", "Tetinas Nivel 1", "SN11-MED", 8990], ["Pigeon", "Mamadera \u00b7 200 ml \u00b7 S", "00190S", 15990], ["Dr. Brown\u2019s", "Preemie con rosca", "SN015-MED", 11980], ["Pigeon", "Mamadera \u00b7 200 ml \u00b7 SS", "00190SS", 15990]],bag={},dialog=$('dialog'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,behavior=reduce?'instant':'smooth',money=n=>'$'+n.toLocaleString('es-CL'),svg=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const brand=$('nav img')
function transparentBrand(){
 if(!brand.naturalWidth)return
 const canvas=document.createElement('canvas')
 canvas.width=brand.naturalWidth;canvas.height=brand.naturalHeight
 const ctx=canvas.getContext('2d')
 ctx.drawImage(brand,0,0)
 const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),rgba=pixels.data
 for(let i=0;i<rgba.length;i+=4){
  const k=255-Math.min(rgba[i],rgba[i+1],rgba[i+2])
  const alpha=k<=4?0:Math.min(1,k/(rgba[i]>rgba[i+1]?102:230))
  rgba[i+3]*=alpha
  if(alpha>0&&alpha<1)for(let j=i;j<i+3;j++)rgba[j]=255-(255-rgba[j])/alpha
 }
 ctx.putImageData(pixels,0,0)
 brand.onload=null
 brand.src=canvas.toDataURL('image/png')
 brand.style.mixBlendMode='normal'
}
if(brand.complete)transparentBrand()
else brand.onload=transparentBrand
const icons=['M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6','M6 2h12v20H6zM9 18h6','M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 8 0 0 1 16 0','M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3','M3 5h18M3 12h18M3 19h18']
$('#nav').innerHTML=['Buscar','Guía gratuita','Consultas','Carrito','Menú'].map((t,i)=>'<button aria-label="'+t+'" '+['data-action="search"','data-go="guia"','data-go="jose"','data-action="bag"','data-action="menu"'][i]+'>'+svg(icons[i])+(i===3?'<span id="count"></span>':'')+'</button>').join('')
$('.search').innerHTML=svg(icons[0])
const track=$('#track'),stage=$('#stage'),clouds=all('.cloud'),door=$('.door'),off=$('.off'),hint=$('#next span')
let lastY=0,progress=0,queued=false
const ramp=(p,a,b)=>{let v=Math.min(1,Math.max(0,(p-a)/(b-a)));return v*v*(3-2*v)}
function paint(){
 queued=false
 const reader=$('.reader'),box=reader.getBoundingClientRect(),limit=innerHeight-Math.min(210,box.height*.54)
 reader.classList.toggle('on',reduce||box.top<limit)
 if(scrollY<=track.offsetHeight-stage.offsetHeight+35||scrollY<lastY)$('header').classList.remove('hide');else if(scrollY>lastY)$('header').classList.add('hide')
 lastY=scrollY
 let p=progress=reduce?1:Math.max(0,Math.min(1,-track.getBoundingClientRect().top/Math.max(1,track.offsetHeight-stage.offsetHeight)))
 let slide=ramp(p,.025,.39)
 door.style.transform='translate3d('+(-70.8*(1-slide))+'%,0,0)'
 off.style.opacity=1-ramp(p,.48,.68)
 clouds.forEach((b,i)=>{let t=[.31,.39,.59,.76][i],v=ramp(p,t,t+.15);b.style.opacity=v;b.disabled=v<.8;b.style.transform='translate(-50%,-50%) translateY('+(1-v)*13+'px) scale('+(0.75+.25*v+.065*Math.sin(v*Math.PI))+')'})
 hint.parentElement?.classList.toggle('catalog',p>=.87)
 let msg=p<.09?'Desliza para descubrir':p<.87?'Seguir explorando':'Ver Catálogo'
 if(hint.textContent!==msg)hint.textContent=msg
}
function update(){if(!queued){queued=true;requestAnimationFrame(paint)}}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);paint()
const revealArt=()=>$('.art').classList.add('ready')
if(door.decode)Promise.all([door,$('.scene'),$('.bunny')].map(img=>img.decode())).then(revealArt,revealArt)
else revealArt()
$('#next').onclick=()=>{if(progress>=.87)return go('catalogo');let v=[.48,.72,.95].find(n=>progress<n-.02);if(v)scrollTo({top:track.offsetTop-parseFloat(getComputedStyle(stage).top)+(track.offsetHeight-stage.offsetHeight)*v,behavior});else go('catalogo')}
const cards=new IntersectionObserver(entries=>{for(let e of entries){
 const node=e.target
 if(e.isIntersecting){node.classList.add('seen')}
 else if(e.boundingClientRect.top>innerHeight*.95)node.classList.remove('seen')
}},{rootMargin:'0px 0px -9% 0px',threshold:.06})
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}}),{threshold:.06})
all('.reveal').forEach(el=>reveal.observe(el))
function go(id){dialog.close();if(id==='track')scrollTo({top:0,behavior});else $('#'+id).scrollIntoView({behavior})}
function category(kind){
 $('.grid').innerHTML=products.map(([brand,title,code,price],i)=>kind&&kind!==i%2+1?'':'<button class="product reveal" data-product="'+i+'"><img src="'+photos[i]+'" alt=""><small>'+brand+'</small><strong>'+title+'</strong><b>'+money(price)+(i%2?' · Pack de 2':'')+'</b></button>').join('')
 all('.product').forEach((e,i)=>{e.style.transitionDelay=(i%(innerWidth<=720?2:3))*165+'ms';cards.observe(e)})
 all('.choices button').forEach(b=>{b.classList.toggle('active',+b.dataset.kind===kind);b.setAttribute('aria-pressed',+b.dataset.kind===kind)})
}
const photos=["assets/p0.jpg", "assets/p1.jpg", "assets/p2.jpg", "assets/p3.jpg", "assets/p4.jpg", "assets/p5.jpg", "assets/p6.jpg", "assets/p7.jpg", "assets/p8.jpg"]
category(0)
let motifs=['<circle cx="13" cy="13" r="9" fill="#78cbcc"/>','<path d="M2 19a11 11 0 0 1 22 0" stroke="#f49899" stroke-width="5" fill="none"/>','<path d="M1 13q3-6 6 0t6 0t6 0t6 0" stroke="#163956" stroke-width="2.3" fill="none"/>','<circle cx="13" cy="10" r="6" fill="#f0a6a5"/>','<g fill="#183e5f"><circle cx="5" cy="14" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="19" cy="18" r="2"/></g>']
function fillWall(){
 const w=innerWidth,h=stage.offsetHeight+90,art=$('.art').getBoundingClientRect(),base=stage.getBoundingClientRect()
 const spacing=Math.min(186,Math.max(80,w/9)),cols=Math.ceil(w/spacing),rows=Math.ceil(h/(spacing*.82))
 let html='',seed=175,r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<rows;i++)for(let k=0;k<cols;k++){
  let x=(k+.2+r()*.6)*w/cols,y=(i+.18+r()*.64)*h/rows
  if(x>art.x-12&&x<art.x+art.width+12&&y>art.top-base.top+80&&y<art.bottom-base.top+98)continue
  if(y<90&& (x<w*.27||x>w*.63))continue
  if(y>art.bottom-base.top+90&&Math.abs(x-w/2)<Math.min(w*.38,320))continue
  let size=Math.max(12,Math.min(31,art.width*.026))*(.75+r()*.4)
  html+='<svg viewBox="0 0 26 26" style="width:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size/2)+'px">'+motifs[Math.floor(r()*5)]+'</svg>'
 }
 $('#wallpaper').innerHTML=html
}
new ResizeObserver(fillWall).observe(stage);addEventListener('resize',fillWall);fillWall()
function paper(){let w=innerWidth,h=$('main').offsetHeight,s='',seed=19,r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let y=6;y<h;y+=114){for(let x of [r()*4,95+r()*3])s+='<i style="top:'+y+'px;left:'+x+'%;width:1.7%;min-width:10px">'+mark()+'</i>'}
 for(let el of all('main section,.product')){let a=el.getBoundingClientRect(),m=$('main').getBoundingClientRect();for(let j=1;j<=(el.matches('.product')?1:5);j++){let x=a.x+(j-.5)*a.width/(el.matches('.product')?1:5);s+='<i style="top:'+(a.bottom-m.top+8+r()*12)+'px;left:'+x+'px;width:'+Math.min(18,w*.022)+'px">'+mark()+'</i>'}}
 function mark(){return '<svg style="width:100%;stroke:none" viewBox="0 0 26 26">'+motifs[Math.floor(r()*5)]+'</svg>'}
 $('#wall').innerHTML=s
}
new ResizeObserver(paper).observe($('main'));document.fonts.ready.then(paper)
function modal(title,html){$('#body').innerHTML='<h2 id="title">'+title+'</h2>'+html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;($('.close')).focus({preventScroll:true})}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
let idx=0
const term=$('#term')
const labels={3:'Tallas de tetina de Pigeon',4:'Tetina Preemie',5:'Tetina Ultra Preemie',6:'Tetinas de nivel 1 y nivel 2',12:'Mililitros',14:'Código de producto',18:'Recién nacido',23:'Coordinación entre succión, deglución y respiración'}
for(const [i,label] of Object.entries(labels))terms[i][0]=label
terms[3][1]='Son las distintas referencias que usa Pigeon para distinguir sus tetinas. Revisa la línea y el modelo antes de comparar los flujos.';terms[18][1]='Es un bebé que acaba de nacer. Que un producto lleve esta etiqueta no significa que sea adecuado para todos los recién nacidos.'
terms[12][1]=terms[12][1].replaceAll(' ml',' mililitros')
let letters=reduce?terms[0][0].length:1,hold=0
function word(){
 const label=terms[idx][0]
 term.setAttribute('aria-label','Ver definición de '+label)
 term.innerHTML='<span class="word" aria-hidden="true">'+label.slice(0,letters)+'</span>'
}
word()
if(!reduce)setInterval(()=>{
 if(dialog.open||document.hidden||$('#glosario').getBoundingClientRect().bottom<0||$('#glosario').getBoundingClientRect().top>innerHeight)return
 if(letters<terms[idx][0].length)letters++
 else if(term.matches(':hover,:focus')||++hold<49)return
 else{idx=(idx+1)%terms.length;letters=1;hold=0}
 word()
},78)
$('#term').onclick=()=>definition(idx)
function definition(i){modal(terms[i][0],'<p>'+terms[i][1]+'</p><small>Información general para familias. Si tienes dudas sobre tu bebé, consulta con un profesional.</small><div class="line"><button style="font-size:16px" data-action="dict">Ver diccionario</button><button style="font-size:16px" data-def="'+((i+1)%terms.length)+'">Siguiente →</button></div>')}
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/biberon/g,'mamadera').replace(/[^a-z0-9]/g,'')
function lookup(full){modal(full?'Buscar en NeoFeed':'¿Qué significa?','<input type="search" id="find" placeholder="'+(full?'Producto, código o palabra':'Escribe una palabra')+'" aria-label="Buscar"><div id="results"></div>');let f=$('#find');f.oninput=()=>{let q=norm(f.value),r=''
 if(full)products.forEach(([b,t,c],i)=>{if(norm([b,t,c,i%2?'tetinas':'mamadera'].join(' ')).includes(q))r+='<button class="entry" data-product="'+i+'">'+b+' · '+t+'</button>'})
 terms.forEach(([t,d],i)=>{if(norm(t).includes(q)||(q==='mamadera'&&i===0)||(q.length>3&&norm(d).includes(q)))r+='<button class="entry" data-def="'+i+'">'+t+'</button>'})
 $('#results').innerHTML=q==='dina'?'<button class="entry" data-def="0">¿Quisiste decir tetina?</button>':r||'Prueba con otro término.'};f.oninput();f.focus()}
function product(i){let [b,t,c,p]=products[i];modal(t,'<img src="'+photos[i]+'" alt="'+t+'"><small>'+b+' · '+c+'</small><p><strong>'+money(p)+'</strong> '+(i%2?'por pack de 2':'por mamadera')+'</p><button class="cta" data-add="'+i+'">Agregar al carrito</button>')}
function cart(){let total=0,n=0,html='';for(let k in bag){let qty=bag[k];if(!qty)continue;let [b,t,c,p]=products[k];total+=qty*p;n+=qty;html+='<div class="line"><strong>'+t+'<br><small>'+money(p*qty)+'</small></strong><button aria-label="Quitar una unidad" data-minus="'+k+'">−</button>'+qty+'<button aria-label="Agregar una unidad" data-add="'+k+'">+</button></div>'}
 $('#count').textContent=n||'';modal('Tu carrito',n?html+'<p>Subtotal · <strong>'+money(total)+'</strong></p><button class="cta" data-action="pay">Continuar al pago</button>':'<p>Tu carrito está vacío.</p><button class="cta" data-go="catalogo">Ver catálogo</button>')}
const info={reserve:['Consultas desde $15.000','Elige una modalidad para ver cómo continuar.'],pay:['Fin de la demostración','En la tienda se abrirá el pago de Shopify. No se generó ningún pedido ni cobro.'],contact:['Contacto','Los canales de contacto se habilitarán al publicar la tienda.'],shipping:['Envíos','En la tienda podrás consultar el despacho según tu dirección al finalizar la compra.'],changes:['Cambios','La política de cambios está pendiente de aprobación.'],privacy:['Privacidad','Esta demostración no envía tus datos. El carrito se borra al recargar la página.'],legal:['Términos y condiciones','Sitio de demostración. Los precios son referenciales y las compras están desactivadas.']}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset,a=d.action
 if(d.go)go(d.go)
 else if(d.kind){category(+d.kind);if(b.matches('.cloud'))go('catalogo')}
 else if(d.product)product(+d.product)
 else if(d.add||d.minus){let k=d.add||d.minus;bag[k]=(bag[k]||0)+(d.add?1:-1);cart()}
 else if(d.def)definition(+d.def)
 else if(d.query)definition(terms.findIndex(t=>t[0]===d.query))
 else if(a==='dict'||a==='search')lookup(a==='search')
 else if(a==='bag')cart()
 else if(a==='menu')modal('NeoFeed',['Inicio','Mamaderas y tetinas','¿Qué significa?','Consultas','Online o presencial','Guía gratuita'].map((t,i)=>'<button class="entry" data-go="'+['track','catalogo','glosario','jose','modalidades','guia'][i]+'">'+t+'</button>').join(''))
 else if(d.mode)modal('Consulta '+d.mode,'<p>En la tienda se abrirá la agenda de Jose en Encuadrado para elegir una hora. Esta prueba no realiza reservas.</p>')
 else if(info[a])modal(info[a][0],'<p>'+info[a][1]+'</p>'+(a==='reserve'?'<button class="entry" data-mode="online">Online →</button><button class="entry" data-mode="presencial en Puerto Montt">Presencial en Puerto Montt →</button>':''))
})
const guidePages=["assets/guia-0.webp", "assets/guia-1.webp", "assets/guia-2.webp", "assets/guia-3.webp"]
function slides(target){
 if(!guidePages.length)return
 const panel=$(target)
 panel.innerHTML=guidePages.map((src,i)=>'<img alt="" class="'+(i?'':'active')+'" src="'+src+'">').join('')
 if(reduce||guidePages.length<2)return
 let i=0,elapsed=0
 setInterval(()=>{
 const box=panel.getBoundingClientRect()
 if(document.hidden||dialog.open||box.bottom<0||box.top>innerHeight||!(target==='.heroPages'?progress>.68:$('.reader').classList.contains('on')))return
 if(++elapsed<(i===0?12:16))return
 elapsed=0;panel.children[i].classList.remove('active');i=(i+1)%guidePages.length;panel.children[i].classList.add('active')
 },500)
}
slides('.heroPages');slides('.formPages')
const music=$('#music')
const trackAudio=new Audio("assets/alex-morgan-kids-background-music-579469.mp3")
trackAudio.loop=true
trackAudio.volume=.23
let autoPending=true,manualPause=false
function indicate(on){
 music.setAttribute('aria-pressed',String(on))
 music.title=on?'Pausar música':'Activar música'
 music.setAttribute('aria-label',music.title)
}
trackAudio.onplaying=()=>{autoPending=false;indicate(true)}
trackAudio.onpause=()=>indicate(false)
async function startMusic(manual=false){
 try{await trackAudio.play();autoPending=false;indicate(!trackAudio.paused)}
 catch(error){
  if(!trackAudio.paused||manualPause)return
  indicate(false)
  if(manual)modal('Música','El navegador no pudo reproducir la música. Puedes volver a intentarlo con el botón de sonido.')
 }
}
function activate(e){
 if(autoPending&&!manualPause&&!music.contains(e.target))startMusic()
}
addEventListener('click',activate,true)
addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')activate(e)},true)
music.onclick=()=>{
 autoPending=false
 manualPause=!trackAudio.paused
 if(manualPause){trackAudio.pause();indicate(false)}
 else return startMusic(true)
}
startMusic()
$('#datos').onsubmit=e=>{e.preventDefault();modal('¡Todo listo!','<p>Los datos son válidos. En la tienda recibirás la guía por correo. En esta demostración no se envía ni guarda información.</p>');e.target.reset()}
})()
