(function(){
  var WA='5592995070874';
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var pad=function(n){return (n<10?'0':'')+n};

  /* ---------- hero: você tá dentro ---------- */
  var tela=$('#tela'),img=tela&&$('img',tela);
  var red=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var q=new URLSearchParams(location.search);
  function entra(){
    if(!tela||red||!tela.animate){tela&&tela.classList.add('ok');return}
    var r=tela.getBoundingClientRect(),vw=innerWidth,vh=innerHeight;
    var fx=.62,fy=.42;
    var S=Math.max(vw/(2*Math.min(fx,1-fx)*r.width),vh/(2*Math.min(fy,1-fy)*r.height))*1.03;
    var tx=vw/2-r.left-S*fx*r.width,ty=vh/2-r.top-S*fy*r.height;
    tela.classList.add('ok');
    var a='translate('+tx+'px,'+ty+'px) scale('+S+')';
    var an=tela.animate([
      {transform:a,easing:'linear'},
      {transform:a,offset:.17,easing:'cubic-bezier(.55,0,.15,1)'},
      {transform:'none'}
    ],{duration:1300,fill:'backwards'});
    if(q.has('p')){an.pause();an.currentTime=+q.get('p')*1000;document.documentElement.classList.add('congela')}
  }
  if(img){
    var foi=false,go=function(){if(foi)return;foi=true;entra()};
    if(img.complete&&img.naturalWidth){go()}
    else{img.addEventListener('load',go);img.addEventListener('error',go);setTimeout(go,2500)}
  }

  /* ---------- dados ---------- */
  var Q=[];for(var i=1;i<=19;i++)Q.push({s:'img/q/'+pad(i)+'.webp',g:'img/g/q'+pad(i)+'.webp',a:'Quadro do Subproduto, obra '+i});
  var cat={cor:[1,2,3,5,6,8],traco:[4,9,13,22]};
  var T=[];for(i=1;i<=22;i++){var c=cat.cor.indexOf(i)>-1?'cor':cat.traco.indexOf(i)>-1?'traco':'bw';T.push({s:'img/t/'+pad(i)+'.webp',g:'img/g/t'+pad(i)+'.webp',c:c,a:'Tatuagem do Subproduto, '+(c=='cor'?'colorida':c=='bw'?'blackwork':'traço')})}
  var D=[1,3,4,5,6,7,8,9,11,13,14,15];

  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'}):null;
  function rv(el){if(!io)return;el.classList.add('rv');io.observe(el)}

  function fig(it,k,idx){
    var f=document.createElement('figure');f.className='it';f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','Ampliar: '+it.a);
    var im=new Image();im.src=it.s;im.alt=it.a;im.width=720;im.height=900;im.decoding='async';f.appendChild(im);
    f.addEventListener('click',function(){abre(k,idx)});
    f.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();abre(k,idx)}});
    return f;
  }
  var gq=$('[data-grid=q]'),gt=$('[data-grid=t]'),gd=$('[data-grid=d]');
  var lim=+gq.getAttribute('data-mais');
  Q.forEach(function(it,i){var f=fig(it,'q',i);if(i>=lim)f.hidden=true;gq.appendChild(f);rv(f)});
  var bm=$('[data-mais-btn=q]');
  bm.addEventListener('click',function(){$$('.it',gq).forEach(function(f){f.hidden=false});bm.hidden=true});
  T.forEach(function(it,i){var f=fig(it,'t',i);f.dataset.c=it.c;gt.appendChild(f);rv(f)});
  D.forEach(function(n,i){
    var w=document.createElement('div');w.className='disp';
    var f=document.createElement('figure');f.className='it';
    var im=new Image();im.src='img/d/'+pad(n)+'.webp';im.alt='Desenho disponível nº '+(i+1);im.width=720;im.height=900;f.appendChild(im);
    var b=document.createElement('button');b.type='button';b.className='bt';b.textContent='Quero este';
    b.addEventListener('click',function(){preenche('Disponível','Quero o disponível nº '+(i+1)+' do site.')});
    w.appendChild(f);w.appendChild(b);gd.appendChild(w);rv(w);
  });

  /* filtros */
  $$('.filtros .ch').forEach(function(b){b.addEventListener('click',function(){
    $$('.filtros .ch').forEach(function(x){x.classList.toggle('on',x===b)});
    var f=b.getAttribute('data-f');
    $$('.it',gt).forEach(function(it){it.hidden=!(f=='*'||it.dataset.c==f)});
  })});

  /* ---------- lightbox ---------- */
  var lb=$('#lb'),lbi=$('img',lb),cur={k:null,i:0};
  function lista(k){
    if(k=='q')return Q;
    return T.filter(function(t,i){return !$$('.it',gt)[i].hidden});
  }
  function mostra(){var L=lista(cur.k),it=L[cur.i];lbi.src=it.g;lbi.alt=it.a;$('.lb-q',lb).textContent=cur.k=='q'?'Quero um quadro assim':'Quero uma assim'}
  function abre(k,idx){
    cur.k=k;
    if(k=='t'){var vis=$$('.it',gt).filter(function(x){return !x.hidden});cur.i=vis.indexOf($$('.it',gt)[idx]);if(cur.i<0)cur.i=0}else cur.i=idx;
    mostra();lb.hidden=false;document.body.style.overflow='hidden';$('.lb-x',lb).focus();
  }
  function fecha(){lb.hidden=true;document.body.style.overflow=''}
  function passo(d){var n=lista(cur.k).length;cur.i=(cur.i+d+n)%n;mostra()}
  $('.lb-x',lb).addEventListener('click',fecha);
  $('.lb-p',lb).addEventListener('click',function(){passo(-1)});
  $('.lb-n',lb).addEventListener('click',function(){passo(1)});
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-f'))fecha()});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key=='Escape')fecha();if(e.key=='ArrowLeft')passo(-1);if(e.key=='ArrowRight')passo(1)});
  var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)passo(dx<0?1:-1);x0=null});
  $('.lb-q',lb).addEventListener('click',function(){
    var L=lista(cur.k),it=L[cur.i];fecha();
    if(cur.k=='q'){preenche('Quadro sob encomenda','Quero um quadro como a obra '+(Q.indexOf(it)+1)+' do site.')}
    else{var tema=it.c=='cor'?'Tattoo colorida':it.c=='bw'?'Blackwork':'Traço';preenche(tema,'Quero uma tattoo como a nº '+(T.indexOf(it)+1)+' do portfólio.')}
  });

  /* ---------- formulário ---------- */
  var form=$('#form'),cob=$('#f-cob');
  function temaMuda(){var t=(form.querySelector('input[name=tema]:checked')||{}).value;cob.hidden=(t=='Quadro sob encomenda'||t=='Disponível')}
  $$('input[name=tema]',form).forEach(function(r){r.addEventListener('change',temaMuda)});
  function preenche(tema,txt){
    var r=form.querySelector('input[name=tema][value="'+tema+'"]');if(r){r.checked=true;temaMuda()}
    var id=$('#f-ideia');id.value=txt+(id.value&&id.value.indexOf(txt)<0?'\n'+id.value:'');
    $('#form').scrollIntoView({behavior:red?'auto':'smooth',block:'start'});
    setTimeout(function(){$('#f-nome').focus({preventScroll:true})},700);
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var nome=$('#f-nome').value.trim(),er=$('#f-erro');
    if(!nome){er.hidden=false;$('#f-nome').focus();return}
    er.hidden=true;
    var v=function(n){var el=form.querySelector('[name='+n+']:checked')||form.querySelector('[name='+n+']:not([type=radio])');return el?el.value.trim():''};
    var tema=v('tema'),L=['Olá, Subproduto! Sou *'+nome+'* e '+(tema=='Quadro sob encomenda'?'quero encomendar um quadro.':'quero um orçamento.'),''];
    if(tema)L.push('*O que quero:* '+tema);
    if(!cob.hidden)L.push('*Cobertura:* '+v('cob'));
    if(v('local'))L.push('*Local:* '+v('local'));
    if(v('tam'))L.push('*Tamanho:* '+v('tam'));
    if(v('disp'))L.push('*Disponibilidade:* '+v('disp'));
    if(v('ideia'))L.push('*Ideia:* '+v('ideia'));
    L.push('','(pedido enviado pelo site)');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n')),'_blank');
  });
  $('#f-nome').addEventListener('input',function(){if(this.value.trim())$('#f-erro').hidden=true});

  /* entrada */
  $$('.sec h2,.sec .lead,.bloco,.passos li,.form,.retrato,blockquote,.mapa').forEach(rv);
})();
