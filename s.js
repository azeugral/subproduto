(function(){
  var WA='559281222254';
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var pad=function(n){return (n<10?'0':'')+n};

  var red=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var q=new URLSearchParams(location.search);
  if(q.has('p')&&document.getAnimations){var t=+q.get('p')*1000;requestAnimationFrame(function(){document.getAnimations().forEach(function(a){a.pause();a.currentTime=t})})}

  /* ---------- catálogo ----------
     Para atualizar: cada obra é uma linha.
     i = número da imagem (img/q/NN.webp e img/g/qNN.webp)
     t = título · m = técnica e medida · s = situação (disponivel, indisponivel, leiloada, exposicao ou vazio) · d = descrição curta */
  var O=[
    {i:2, t:'Orí', m:'Acrílica sobre tela · 95 × 65 cm', s:'disponivel', d:'Pai, permite que assim te chame.'},
    {i:3, t:'Visão do Justo', m:'Coleção banda das almas', s:'exposicao', d:'Uma visão sobre o despertar e os arrepios que enxergar o invisível causa.'},
    {i:5, t:'Todo menino é um rei', m:'Acrílica sobre tela · 100 × 80 cm', s:'', d:'Inspirado no preto-velho quando criança, menino novo.'},
    {i:1, t:'Esú do interior do nordeste', m:'Acrílica sobre tela · 90 × 90 cm', s:'', d:''},
    {i:4, t:'Ogum em seu cavalo brinca', m:'Acrílica sobre tela', s:'indisponivel', d:''},
    {i:15,t:'Carrega o peso da dor', m:'Tinta e escultura sobre tela · 140 × 60 cm', s:'', d:'Como se portasse medalhas. Feita para a exposição Amazônia Preta.'},
    {i:8, t:'Valor 2,99R$', m:'1 × 1 m', s:'', d:''},
    {i:10,t:'Meu candidatô é macaco de imitação', m:'Acrílica sobre tela · 70 × 70 cm', s:'', d:''},
    {i:11,t:'Poeta de aço', m:'50 × 70 cm', s:'indisponivel', d:'Vivendo de poesia programada.'},
    {i:13,t:'Sou burro e quero comer capim', m:'Pastel oleoso e acrílica fluorescente · 50 × 40 cm', s:'', d:'Mula com cabeça, primo da mula sem cabeça.'},
    {i:14,t:'Fruto da imaginação', m:'Nuvens sobre a tela · 50 × 40 cm', s:'', d:'O céu bagunçado me mostrou como as nuvens podem ser o que quiser.'},
    {i:17,t:'Carta ao capitão', m:'', s:'', d:''},
    {i:12,t:'Cerebelo a vinagrete', m:'', s:'leiloada', d:''},
    {i:18,t:'Incriado', m:'', s:'', d:''},
    {i:9, t:'Deus se faz homem', m:'Coleção de A4', s:'', d:'Homem se faz criança. Criança se faz Deus.'},
    {i:7, t:'', m:'', s:'', d:''},
    {i:16,t:'', m:'', s:'', d:''},
    {i:19,t:'', m:'', s:'', d:''}
  ];
  var ST={disponivel:'Disponível',indisponivel:'Indisponível',leiloada:'Leiloada',exposicao:'Em exposição'};
  O.forEach(function(o,k){o.n='Nº '+pad(k+1);o.nome=o.t;o.a=(o.t||'Obra '+o.n)+', do Subproduto'});

  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'}):null;
  function rv(el){if(!io)return;el.classList.add('rv');io.observe(el)}

  var cat=$('[data-cat]'),sel=$('#f-obra');
  O.forEach(function(o,k){
    var a=document.createElement('article');a.className='ob';
    var f=document.createElement('figure');f.className='it';f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','Ver ficha: '+o.a);
    var im=new Image();im.src='img/q/'+pad(o.i)+'.webp';im.alt=o.a;im.width=720;im.height=900;im.decoding='async';f.appendChild(im);
    if(o.s){var b=document.createElement('span');b.className='st st-'+o.s;b.textContent=ST[o.s];f.appendChild(b)}
    f.addEventListener('click',function(){abre(k)});
    f.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();abre(k)}});
    var c=document.createElement('div');c.className='ficha';
    c.innerHTML='<p class="num"></p><h3></h3><p class="tec"></p>';
    $('.num',c).textContent=o.n;if(o.t)$('h3',c).textContent=o.t;else $('h3',c).remove();
    if(o.m)$('.tec',c).textContent=o.m;else $('.tec',c).remove();
    a.appendChild(f);a.appendChild(c);cat.appendChild(a);rv(a);
    var op=document.createElement('option');op.value=o.n+(o.t?' · '+o.t:'');op.textContent=op.value;sel.appendChild(op);
  });

  /* ---------- lightbox ---------- */
  var lb=$('#lb'),lbi=$('img',lb),cur=0;
  function mostra(){var o=O[cur];lbi.src='img/g/q'+pad(o.i)+'.webp';lbi.alt=o.a;
    $('.lb-t',lb).textContent=[o.n,o.t,o.s?ST[o.s]:''].filter(Boolean).join(' · ');
    $('.lb-d',lb).textContent=[o.m,o.d].filter(Boolean).join(' · ');
    var qb=$('.lb-q',lb);qb.hidden=(o.s=='indisponivel'||o.s=='leiloada');}
  function abre(k){cur=k;mostra();lb.hidden=false;document.body.style.overflow='hidden';$('.lb-x',lb).focus()}
  function fecha(){lb.hidden=true;document.body.style.overflow=''}
  function passo(d){var n=O.length;cur=(cur+d+n)%n;mostra()}
  $('.lb-x',lb).addEventListener('click',fecha);
  $('.lb-p',lb).addEventListener('click',function(){passo(-1)});
  $('.lb-n',lb).addEventListener('click',function(){passo(1)});
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-f'))fecha()});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key=='Escape')fecha();if(e.key=='ArrowLeft')passo(-1);if(e.key=='ArrowRight')passo(1)});
  var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)passo(dx<0?1:-1);x0=null});
  $('.lb-q',lb).addEventListener('click',function(){var o=O[cur];fecha();preenche('Comprar uma obra',o.n+(o.t?' · '+o.t:''))});

  /* ---------- formulário ---------- */
  var form=$('#form'),obraC=$('#f-obra-c');
  function temaMuda(){var t=(form.querySelector('input[name=tema]:checked')||{}).value;obraC.hidden=(t=='Orçamento de tattoo'||t=='Quadro sob encomenda')}
  $$('input[name=tema]',form).forEach(function(r){r.addEventListener('change',temaMuda)});
  function preenche(tema,obra){
    var r=form.querySelector('input[name=tema][value="'+tema+'"]');if(r){r.checked=true;temaMuda()}
    if(obra)sel.value=obra;
    $('#contato').scrollIntoView({behavior:red?'auto':'smooth',block:'start'});
    setTimeout(function(){$('#f-nome').focus({preventScroll:true})},700);
  }
  $('#tt-orc').addEventListener('click',function(e){e.preventDefault();preenche('Orçamento de tattoo')});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var nome=$('#f-nome').value.trim(),er=$('#f-erro');
    if(!nome){er.hidden=false;$('#f-nome').focus();return}
    er.hidden=true;
    var tema=(form.querySelector('input[name=tema]:checked')||{}).value||'',cid=$('#f-cid').value.trim(),msg=$('#f-msg').value.trim();
    var abre={'Comprar uma obra':'tenho interesse numa obra.','Quadro sob encomenda':'quero encomendar um quadro.','Orçamento de tattoo':'quero um orçamento de tattoo.'}[tema]||'vim pelo site.';
    var L=['Olá, Subproduto! Sou *'+nome+'*'+(cid?', de '+cid:'')+' e '+abre,''];
    if(!obraC.hidden&&sel.value)L.push('*Obra:* '+sel.value);
    if(msg)L.push('*Mensagem:* '+msg);
    L.push('','(enviado pelo site)');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n')),'_blank');
  });
  $('#f-nome').addEventListener('input',function(){if(this.value.trim())$('#f-erro').hidden=true});

  /* entrada */
  $$('.sec h2,.sec .lead,.bloco,.passos li,.form,.retrato,blockquote').forEach(rv);
})();
