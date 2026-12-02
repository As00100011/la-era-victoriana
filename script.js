const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* VERSO */
const t=$('#titulo');if(!calma){t.classList.add('prep');new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();const go=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.remove('prep')));const fu=document.fonts?Promise.race([Promise.all([document.fonts.load('40px Ganglion'),document.fonts.load('40px Lobster')]).then(()=>document.fonts.ready),new Promise(r=>setTimeout(r,1500))]):Promise.resolve();fu.catch(()=>{}).then(go)}}).observe(t)}
/* Retrato */
const r=$('#retrato'),ojos=v=>{r.classList.toggle('cerrado',v);r.setAttribute('aria-pressed',v)};
let tipo='mouse';
r.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')ojos(true)});
r.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')ojos(false)});
r.addEventListener('pointerdown',e=>tipo=e.pointerType);
r.addEventListener('click',e=>{if(tipo!=='mouse'||e.detail===0)ojos(!r.classList.contains('cerrado'));tipo='mouse'});
/* Secciones: reemplazar los datos pendientes por el contenido real */
const secciones=[['arte','Arte y arquitectura'],['moda','Moda y vestimenta'],['literatura','Literatura y poesía'],['musica','Música y entretenimiento'],['sociedad','Sociedad y vida cotidiana'],['estetica','Estética y decoración']];
/* [nombre, autor o procedencia, fecha, imagen, descripción, características, contexto, importancia, fuente] */
const obras={
arte:[
['Ofelia','John Everett Millais','1851–1852','ofelia.jpg','El personaje de Hamlet, de Shakespeare, flota en un arroyo rodeado de vegetación y flores antes de ahogarse.','Óleo sobre lienzo, con colores intensos y una naturaleza pintada con gran detalle.','Millais pintó el paisaje junto al río Hogsmill, en Surrey, y la figura en su estudio de Londres. Elizabeth Siddal posó en una bañera calentada con lámparas.','Es una de las obras más conocidas de la Hermandad Prerrafaelita, que buscaba representar la naturaleza con fidelidad.','https://www.tate.org.uk/art/artworks/millais-ophelia-n01506/story-ophelia'],
['La dama de Shalott','John William Waterhouse','1888','shalott.jpg','Una joven vestida de blanco parte en una barca hacia Camelot. La escena representa la parte final del poema de Alfred Tennyson.','Óleo sobre lienzo. Destacan la cabellera rojiza, la tela bordada, las velas y un paisaje de detalle naturalista.','Se inspira en un poema de Tennyson ambientado en el mundo legendario del rey Arturo. Henry Tate donó la pintura en 1894.','Muestra la estrecha relación entre pintura y poesía y el interés victoriano por las leyendas medievales.',''],
['El Crystal Palace desde el noreste','Lámina de Dickinson’s Comprehensive Pictures of the Great Exhibition of 1851. Edificio diseñado por Joseph Paxton','Lámina publicada en 1854; el edificio es de 1851','palacio.jpg','Vista exterior del gran edificio levantado en Hyde Park, Londres, para la Gran Exposición.','Arquitectura modular de hierro y vidrio, con largas galerías y una nave transversal abovedada.','La Gran Exposición de 1851 reunió productos de muchos países. Después, el edificio se trasladó a Sydenham, donde se incendió en 1936.','Fue un símbolo de la innovación industrial y un referente de la construcción con piezas prefabricadas.','']],
moda:[
['Lámina de moda: dos vestidos de gala','Autor no identificado','Fecha no identificada','moda1.jpg','Dos mujeres con trajes elegantes. Una lleva un vestido claro y sostiene un abanico; la otra viste una capa azul.','Falda muy amplia, volantes, cintas rojas, encajes, ribetes y adornos florales en el cabello.','No se ha identificado la publicación de origen. La amplitud de las faldas recuerda la silueta de mediados del siglo XIX.','Permite observar el gusto por el volumen y la ornamentación en la representación de la moda.',''],
['Le Moniteur de la Mode','Jules David (dibujo); grabado firmado por Lecomte','Junio de 1844','moniteur.jpg','Dos mujeres pasean por un jardín junto a una cabra. Una lleva sombrilla y un libro.','Grabado coloreado a mano. Muestra talles ceñidos, faldas largas y amplias, un vestido de rayas, un bonete y una sombrilla.','Le Moniteur de la Mode fue una revista parisina fundada en 1843. Jules David fue su principal ilustrador durante décadas.','Las láminas de moda difundían estilos y accesorios; las de David también se reprodujeron en revistas de otros países.','']],
literatura:[
['Charles Dickens','William Powell Frith','1859','dickens.jpg','El novelista aparece sentado en el estudio de su casa de Londres, con las piernas cruzadas.','Pintura al óleo. El escritorio, los papeles y los objetos del estudio acompañan al retratado.','John Forster, amigo y biógrafo de Dickens, encargó el retrato. En el original, sobre el escritorio, está parte de Historia de dos ciudades, publicada en 1859.','Muestra al escritor en el momento de mayor fama. Sus novelas dieron visibilidad a la pobreza y la desigualdad.','https://collections.vam.ac.uk/item/O17333/charles-dickens-oil-painting-frith-william-powell'],
['Charlotte Brontë','John Hunter Thompson (1808–1890)','Fecha no precisada','bronte.jpg','Retrato de la novelista y poeta inglesa (1816–1855), con vestido oscuro, cuello blanco y lazo rojo.','Óleo sobre lienzo. El rostro y el cuello claro destacan sobre el fondo oscuro, dentro de un óvalo.','Thompson conoció a Charlotte y fue amigo de su hermano Branwell. Es probable que el retrato no se pintara en vida de la autora.','Recuerda a la autora de Jane Eyre (1847), novela que destaca por la defensa de la dignidad y la independencia de su protagonista.','https://batch.artuk.org/discover/artworks/charlotte-bronte-18161855-21013']],
musica:[
['Cartel de The Yeomen of the Guard','Cartel de Dudley Hardy. Ópera de Arthur Sullivan con libreto de W. S. Gilbert','Cartel de 1897; estreno de la obra en 1888','yeomen.jpg','Cartel para la reposición de la ópera cómica en el Savoy Theatre.','Litografía publicitaria de colores llamativos y líneas marcadas.','La obra se estrenó el 3 de octubre de 1888 y tuvo 423 funciones. Su historia ocurre en la Torre de Londres.','Reúne el teatro musical de Gilbert y Sullivan con el desarrollo del cartel publicitario.','https://collections.vam.ac.uk/item/O743725'],
['Cartel de His Majesty','Cartel de Dudley Hardy. Música de Alexander Mackenzie; textos de F. C. Burnand, R. C. Lehmann y Adrian Ross','1897','majesty.jpg','Cartel de la compañía D’Oyly Carte para la ópera cómica His Majesty.','Litografía en color concebida para anunciar el espectáculo.','La obra se presentó en el Savoy Theatre del 20 de febrero al 24 de abril de 1897 y después salió de gira.','Es un testimonio de la oferta teatral londinense y de su publicidad a finales de siglo.','https://collections.vam.ac.uk/item/O743722']],
sociedad:[
['El día del Derby','William Powell Frith','1856–1858','derby.jpg','Multitud reunida en las carreras de caballos de Epsom. La imagen muestra un detalle de la pintura.','Óleo con numerosas figuras y pequeñas escenas que muestran distintos grupos sociales.','El Derby atraía a muchos londinenses. La pintura se exhibió en la Royal Academy en 1858.','Tuvo tanto éxito que hubo que instalar una barrera para protegerla. Ofrece una mirada a la vida social victoriana.',''],
['La estación de ferrocarril','William Powell Frith','1862','estacion.jpg','Viajeros y familias llenan un andén de la estación de Paddington, en Londres.','Composición horizontal con muchos personajes y escenas cotidianas bajo la gran cubierta de la estación.','El ferrocarril estaba transformando los viajes y la vida diaria.','Fue una de las imágenes más conocidas de la Gran Bretaña del siglo XIX.','']],
estetica:[
['Strawberry Thief','William Morris','Diseño de 1883','strawberry.jpg','Diseño textil con aves, fresas, flores y follaje. El título significa «ladrón de fresas». La imagen es una reproducción del patrón.','Algodón estampado con bloques mediante descarga de índigo, con aves dispuestas en pares y un patrón repetido.','Morris se inspiró en los zorzales que tomaban fruta del huerto de Kelmscott Manor.','Fue costoso de producir y llegó a ser uno de los diseños más populares de Morris.','https://www.vam.ac.uk/articles/willam-morris-textiles'],
['Papel pintado Trellis','William Morris; aves dibujadas por Philip Webb','1862; producción desde 1864','trellis.jpg','Papel con un rosal que crece sobre un enrejado, acompañado por aves e insectos.','Motivos naturales repetidos y organizados por la retícula del enrejado, con formas de apariencia plana.','Fue el primer diseño de papel pintado de Morris. Se relaciona con los rosales de Red House, su vivienda.','Anticipa el interés por la naturaleza y la artesanía asociado al movimiento Arts and Crafts.','https://collections.vam.ac.uk/item/O78220']]};
const intros={arte:'La pintura y la arquitectura victorianas miraron a la literatura, la naturaleza y el pasado, mientras la industria ofrecía nuevos materiales como el hierro y el vidrio en grandes estructuras.',moda:'El vestir expresaba gusto, posición social y ocasión. Las revistas ilustradas difundían siluetas, tejidos y accesorios que fueron cambiando a lo largo del reinado.',literatura:'La novela y la poesía exploraron los sentimientos, la moral y los cambios sociales. Las publicaciones por entregas acercaron muchas historias a un público cada vez más amplio.',musica:'Teatros, salas de concierto y reuniones en casa dieron vida al entretenimiento. La ópera cómica reunió música, humor y puesta en escena.',sociedad:'La industria y el ferrocarril transformaron las ciudades y la rutina diaria. Fue una época de avances, pero también de fuertes desigualdades.',estetica:'Los interiores reunieron color, textiles y ornamentos. William Morris defendió el valor del buen diseño y del trabajo artesanal, con la naturaleza como inspiración.'};
const ruta=f=>'imagenes/'+f.replace('.jpg','.webp');
const imagen=(f,n)=>`<img src="${ruta(f)}" alt="${n}" loading="lazy" decoding="async" draggable="false">`;
$('#main').innerHTML=secciones.map(([id,n])=>`<section class="sec" id="${id}"><div><h2>${n}</h2><p>${intros[id]}</p><div class="mandos"><button data-d="-1">Anterior</button><button data-d="1">Siguiente</button></div></div><div class="galeria" tabindex="0" role="region" aria-label="Galería de ${n}">${obras[id].map(([t,a,d,f],i)=>`<div class="ranura"><button class="carta" data-s="${id}" data-i="${i}"><span class="hueco">${imagen(f,t)}</span><strong>${t}</strong><small>${d}</small></button></div>`).join('')}</div></section>`).join('')+`<section class="sec" id="legado"><div class="legado"><h2>El legado de la era victoriana</h2><p>El Legado de la Era victoriana (1837-1901) sentó las bases de la vida moderna al transformar la tecnología, la ciencia y las costumbres sociales durante el reinado de Victoria en el Reino Unido.</p><p>Este período conectó al mundo y dio origen a las grandes ciudades actuales. Gracias al ferrocarril, el telégrafo y el teléfono, las comunicaciones cambiaron para siempre, mientras que el crecimiento urbano exigió crear sistemas de alcantarillado, alumbrado eléctrico y el primer tren subterráneo. Al mismo tiempo, la ciencia dio un salto enorme con la teoría de la evolución de Charles Darwin y la introducción de la anestesia y los antisépticos en los hospitales, avances que redujeron drásticamente la mortalidad.</p><p>En el plano social y político, se amplió el derecho al voto, nacieron los sindicatos modernos, se limitó el trabajo infantil y se estableció la educación primaria obligatoria. A nivel mundial, la máxima expansión del Imperio británico consolidó al inglés como idioma global y definió muchas fronteras actuales en África y Asia. Finalmente, su influencia sigue intacta en la cultura cotidiana, desde obras literarias universales de autores como Charles Dickens u Oscar Wilde hasta tradiciones hoy habituales, como decorar el árbol de Navidad o usar un vestido de novia blanco.</p></div></section>`;
/* Galerías 3D: solo animan mientras hay movimiento */
$$('.galeria').forEach(g=>{
 let vel=0,prev=0,raf=0,ranuras=$$('.ranura',g);
 const pinta=()=>{const d=g.scrollTop-prev;prev=g.scrollTop;vel+=(d-vel)*.18;if(Math.abs(vel)<.05)vel=0;
  const mitad=g.scrollTop+g.clientHeight/2,top=g.getBoundingClientRect().top;
  ranuras.forEach(s=>{const y=s.getBoundingClientRect().top-top+g.scrollTop+s.offsetHeight/2;const k=Math.max(-1.4,Math.min(1.4,(y-mitad)/s.offsetHeight)),v=Math.max(-9,Math.min(9,vel*.25));
   const c=s.firstElementChild;c.style.transform=calma?'':`translateZ(${-Math.abs(k)*190}px) rotateX(${-k*28-v}deg)`;c.style.opacity=1-Math.min(.55,Math.abs(k)*.45)});
  raf=(d||vel)?requestAnimationFrame(pinta):0};
 const pide=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(pinta)};
 g.addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide);pide();
 const paso=d=>g.scrollBy({top:d*ranuras[0].offsetHeight,behavior:calma?'auto':'smooth'});
 $$('[data-d]',g.parentElement).forEach(b=>b.onclick=()=>paso(+b.dataset.d));
 g.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();paso(e.key==='ArrowDown'?1:-1)}});
 let y0=null,s0=0,movio=false;
 g.addEventListener('pointerdown',e=>{movio=false;if(e.pointerType==='mouse'&&e.button===0){y0=e.clientY;s0=g.scrollTop}});
 addEventListener('pointermove',e=>{if(y0===null)return;if(Math.abs(e.clientY-y0)>6){movio=true;g.classList.add('arrastre');g.scrollTop=s0+y0-e.clientY}});
 addEventListener('pointerup',()=>{y0=null;g.classList.remove('arrastre')});
 g.addEventListener('click',e=>{const c=e.target.closest('.carta');if(c&&!movio)abre(c)});
});
/* COLLECT */
const dlg=$('#dlg');let origen,pos;
const campos=['Autor, creador o procedencia','Fecha o periodo','Descripción','Características','Contexto histórico','Importancia cultural'];
function abre(c){origen=c;const g=c.closest('.galeria');pos=[scrollX,scrollY,g,g.scrollTop];
 const [t,a0,d,f0,...resto]=obras[c.dataset.s][c.dataset.i],ref=resto.pop();$('#ft').textContent=t;$('.ficha .hueco').className='hueco';$('.ficha .hueco').innerHTML=imagen(f0,t);$('.ficha .hueco img').loading='eager';$('dl',dlg).innerHTML=campos.map((x,k)=>`<dt>${x}</dt><dd>${[a0,d,...resto][k]}</dd>`).join('')+(ref?`<dt>Para saber más</dt><dd><a href="${ref}" target="_blank" rel="noopener">Consultar referencia</a></dd>`:'');
 const a=$('.hueco',c).getBoundingClientRect();dlg.showModal();dlg.scrollTop=0;
 if(calma)return;const dur=innerWidth>800?1400:700,dest=$('.hueco',dlg),b=dest.getBoundingClientRect();
 const f=dest.cloneNode(true);f.className='hueco vuela';dlg.append(f);dest.style.visibility='hidden';
 const caja=q=>({left:q.left+'px',top:q.top+'px',width:q.width+'px',height:q.height+'px'});
 f.animate([caja(a),caja(b)],{duration:dur,easing:'cubic-bezier(.65,0,.25,1)',fill:'both'}).onfinish=()=>{dest.style.visibility='';f.remove()};
 $('#ft').parentElement.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:dur*.6,delay:dur*.4,fill:'backwards'});
 $$('.carta',g).filter(x=>x!==c).forEach((x,i)=>x.parentElement.animate([{},{opacity:0,transform:`translateX(${i%2?80:-80}px)`}],{duration:dur*.5}));}
$('.cerrar').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()});
dlg.addEventListener('close',()=>{$$('.vuela',dlg).forEach(x=>x.remove());$('.ficha .hueco').style.visibility='';origen.focus({preventScroll:true});pos[2].scrollTop=pos[3];scrollTo({left:pos[0],top:pos[1],behavior:'instant'})});
/* Sección activa */
const marca=()=>{let act='inicio';$$('.sec').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.45)act=s.id});$$('.menu a').forEach(a=>a.hash==='#'+act?(a.getAttribute('aria-current')||a.setAttribute('aria-current','true')):a.removeAttribute('aria-current'))};
addEventListener('scroll',marca,{passive:true});marca();
/* STRATA: ruido coherente, campo escalar, marching squares y contornos suavizados */
const azar=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
const ruido=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=u*u*(3-2*u),q=v*v*(3-2*v);const a=azar(i,j),b=azar(i+1,j),c=azar(i,j+1),d=azar(i+1,j+1);return a+(b-a)*s+(c-a)*q+(a-b-c+d)*s*q};
function contornos(f,nx,ny,iso){const pts={},une={};
 const corte=(k,x1,y1,x2,y2)=>{if(!pts[k]){const a=f[y1][x1],t=(iso-a)/(f[y2][x2]-a);pts[k]=[x1+(x2-x1)*t,y1+(y2-y1)*t]}return k};
 const liga=(a,b)=>{(une[a]||=[]).push(b);(une[b]||=[]).push(a)};
 for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){const m=[f[y][x],f[y][x+1],f[y+1][x+1],f[y+1][x]].map(v=>v>iso);const e=[];
  if(m[0]!==m[1])e.push(corte('h'+x+','+y,x,y,x+1,y));if(m[1]!==m[2])e.push(corte('v'+(x+1)+','+y,x+1,y,x+1,y+1));
  if(m[2]!==m[3])e.push(corte('h'+x+','+(y+1),x,y+1,x+1,y+1));if(m[3]!==m[0])e.push(corte('v'+x+','+y,x,y,x,y+1));
  if(e.length===2)liga(e[0],e[1]);if(e.length===4){liga(e[0],e[1]);liga(e[2],e[3])}}
 const visto=new Set(),lazos=[];for(const k in une){if(visto.has(k))continue;let a=k;const l=[];while(a&&!visto.has(a)){visto.add(a);l.push(pts[a]);a=une[a].find(n=>!visto.has(n))}lazos.push(l)}return lazos}
$$('.strata').forEach(sec=>{const cv=$('canvas',sec),cx=cv.getContext('2d');let vis=false,raf=0;
 const pinta=()=>{raf=0;const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio,1.5);if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  const q=sec.getBoundingClientRect(),pie=sec.classList.contains('pintura');let p=pie?(innerHeight-q.top)/q.height:(innerHeight*.5-q.top)/(q.height-innerHeight*.5);p=calma?.65:Math.max(0,Math.min(1,p));
  const paso=Math.max(14,w/70),nx=Math.ceil(w/paso)+3,ny=Math.ceil(h/paso)+3,f=[];
  for(let y=0;y<ny;y++){f.push([]);for(let x=0;x<nx;x++){const X=x*paso/230,Y=y*paso/230;f[y].push((!x||!y||x===nx-1||y===ny-1)?-9:ruido(X+p*.8,Y)*.7+ruido(X*2.3,Y*2.3-p)*.3+(p*1.5-.75))}}
  cx.setTransform(d,0,0,d,0,0);cx.globalCompositeOperation='source-over';cx.fillStyle='#481819';cx.fillRect(0,0,w,h);
  const camino=new Path2D();for(const l of contornos(f,nx,ny,.5)){const P=l.map(([x,y])=>[(x-1)*paso,(y-1)*paso]),n=P.length,med=i=>[(P[i%n][0]+P[(i+1)%n][0])/2,(P[i%n][1]+P[(i+1)%n][1])/2];camino.moveTo(...med(n-1));for(let i=0;i<n;i++)camino.quadraticCurveTo(...P[i],...med(i));camino.closePath()}
  cx.globalCompositeOperation='destination-out';cx.fill(camino,'evenodd');cx.globalCompositeOperation='source-over';cx.strokeStyle='#b99a63';cx.lineWidth=1.5;cx.stroke(camino)};
 const pide=()=>{if(vis&&!raf&&!document.hidden)raf=requestAnimationFrame(pinta)};
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;pide()}).observe(sec);
 addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide);document.addEventListener('visibilitychange',pide)});

/* sala musical: se abre aparte y al cerrar se vuelve al mismo lugar */
const sala=$('#sala');
$('#abre-sala').addEventListener('click',e=>{e.preventDefault();sala.showModal();sala.scrollTop=0;document.documentElement.style.overflow='hidden'});
$('#cierra-sala').addEventListener('click',()=>sala.close());
sala.addEventListener('close',()=>{document.documentElement.style.overflow='';hamb.focus({preventScroll:true})});

/* menú de tres rayitas */
const hamb=$('#hamb'),menu=$('#menu');
const abreMenu=v=>{menu.classList.toggle('abierto',v);hamb.setAttribute('aria-expanded',v);hamb.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú')};
hamb.addEventListener('click',()=>abreMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))abreMenu(false)});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,#hamb'))abreMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('abierto')){abreMenu(false);hamb.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('#menu,#hamb'))abreMenu(false)});
