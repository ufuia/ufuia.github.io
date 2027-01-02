const UFU_INDEX=[
{t:'Ofertas selecionadas Shopee',c:'Shopee',u:'ofertas-selecionadas-shopee.html',k:'shopee ofertas produtos foto preco cozinha refresco ventilador panela air fryer cafeteira clube'},
{t:'Camisetas',c:'Loja',u:'camisetas.html#camisetas',k:'camiseta camisetas roupa estampa loja uma penca'},
{t:'Camisetas da Posse do Lula',c:'Loja · Posse',u:'camisetas.html#camisetas-posse',k:'posse lula camiseta camisetas ufuia desconto brasilia fazer o l clone picanha'},
{t:'Canecas',c:'Loja',u:'camisetas.html#caneca',k:'caneca canecas cafe loja'},
{t:'Kits',c:'Loja',u:'camisetas.html#kits',k:'kit kits loja presente'},
{t:'Ecobags',c:'Loja',u:'camisetas.html#ecobag',k:'ecobag ecobags bolsa loja'},
{t:'Caravana Popular da Posse',c:'Caravana',u:'caravana-posse.html',k:'caravana posse brasilia uberlandia onibus viagem lula reserva'},
{t:'Clube ufu_ia · cupons',c:'Clube',u:'clube.html',k:'clube cupom cupons desconto membro fundador lista espera'},
{t:'Instagram no Automático com o Muse',c:'Cursos',u:'instagram-no-automatico.html',k:'curso instagram automatico com o muse automacao rede social comentarios carrosseis rotina revisao humana'},
{t:'Mestre dos Vídeos com IA',c:'Cursos',u:'mestre-videos-ia.html',k:'curso video videos ia inteligencia artificial reels'},
{t:'Podcast Sem Aparecer com IA',c:'Cursos',u:'podcast-sem-aparecer-com-ia.html',k:'podcast sem aparecer ia voz spotify youtube audio programa criar podcast'},
{t:'Automação sem Enrolação',c:'Cursos',u:'automacao-sem-enrolacao.html',k:'curso automacao muse fluxos produtividade'},
{t:'Feito Pra Você',c:'Cursos · Serviço',u:'automacao.html',k:'servico feito pra voce automacao consultoria planos'},
{t:'UFU IA Studio',c:'Clube · Ferramenta',u:'studio.html',k:'studio ferramenta ia gemini gerar conteudo'},
{t:'Podcast Cérebro no Concurso',c:'Concursos',u:'https://open.spotify.com/show/625BwJUkc2MDTjVi2DVXNp',k:'podcast spotify concurso episodio diario'},
{t:'Concursos pelo Brasil',c:'Concursos',u:'concursos.html',k:'concursos brasil edital aberto cargo remuneracao estado municipio filtrar'},
{t:'Professor Federal UFU',c:'Concursos',u:'concurso-professor-ufu.html',k:'concurso ufu concurso professor federal ufu edital progep universidade'},
{t:'Receita Federal',c:'Concursos',u:'receita-federal.html',k:'receita federal concurso auditor analista tributario fgv edital prova'}, 
  {t:'ANPD 2026 Direito Cargo 2',c:'Concursos',u:'concurso-anpd-2026-direito.html',k:'anpd concurso direito cargo 2 cebraspe protecao dados material'},
{t:'Guia grátis Receita Federal',c:'Concursos · Grátis',u:'guia-rfb.html',k:'receita federal guia gratis concurso estrategia rfb'},
{t:'Simulado Receita Federal',c:'Concursos',u:'simulado-rfb.html',k:'receita federal simulado questoes concurso prova rfb'},
{t:'Edital Receita Federal 2026',c:'Concursos',u:'edital-receita-federal-2026.html',k:'receita federal edital 2026 vagas inscricao concurso'},
{t:'Estratégia grátis Professor UFU',c:'Concursos · Grátis',u:'estrategia-gratis-concurso-ufu.html',k:'concurso ufu estrategia gratis professor federal guia'},
{t:'A Bíblia e a Simulação',c:'Livros',u:'biblia-e-simulacao.html',k:'livro biblia simulacao filosofia religiao'},
{t:'Desbugando a Extrema Direita',c:'Livros',u:'desbugando-extrema-direita.html',k:'livro desbugando extrema direita bolsonarismo politica'},
{t:'Política sem Juridiquês',c:'Livros',u:'politica-sem-juridiques.html',k:'livro politica sem juridiques constituicao direitos'},
{t:'INSS Sem Juridiquês',c:'Livros',u:'inss-sem-juridiques.html',k:'inss aposentadoria beneficio previdencia bpc livro sem juridiques'},
{t:'Guia grátis',c:'Grátis',u:'guia-gratis.html',k:'guia gratis gratuito automacoes muse baixar'},
{t:'Guia grátis de vídeo com IA',c:'Grátis',u:'guia-video-ia.html',k:'guia gratis video ia prompts gratuito'},
{t:'Guia escala 5x2',c:'Grátis',u:'guia-escala-5x2.html',k:'guia gratis escala 5x2 trabalho folga'},
{t:'Afiliados',c:'Afiliados',u:'afiliados.html',k:'afiliado afiliados comissao vender hotmart parceiro'},
{t:'Sobre a @ufu_ia',c:'Sobre',u:'sobre.html',k:'sobre quem somos ufu ia pagina satira politica personagem ia adm corinthiano comunidade cerebro'},
{t:'Fluência em Dados e IA na Receita',c:'Concursos',u:'fluencia-dados-ia-receita-federal.html',k:'receita federal fluencia dados ia inteligencia artificial fabric sql python llm concurso'},
{t:'Reforma Tributária na prova da Receita',c:'Concursos',u:'reforma-tributaria-prova-receita-federal.html',k:'receita federal reforma tributaria cbs imposto seletivo concurso prova'},
{t:'Privacidade',c:'Página',u:'privacidade.html',k:'privacidade dados lgpd sair lista email consentimento'},
{t:'Ação Conjunta (encerrada)',c:'Registro',u:'acao-conjunta.html',k:'acao conjunta encerrada registro milicia digital janones'},
{t:'Início',c:'Página',u:'index.html',k:'inicio home loja produtos cursos livros concursos'}];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const escHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function ufuSearch(q){q=norm(q.trim());if(!q)return[];const words=q.split(/\s+/);
return UFU_INDEX.map(x=>{const t=norm(x.t),c=norm(x.c),k=norm(x.k);let s=0;
if(t===q)s+=100;if(t.startsWith(q))s+=60;if(t.includes(q))s+=45;if(k.includes(q))s+=35;if(c.includes(q))s+=15;
words.forEach(w=>{if(t.includes(w))s+=12;if(k.includes(w))s+=8;if(c.includes(w))s+=4});
return{x,s}}).filter(r=>r.s>0).sort((a,b)=>b.s-a.s).slice(0,7).map(r=>r.x)}
let ufuSearchSeq=0;
function makeSearch(home){
const uid='ufu-search-'+(++ufuSearchSeq);
const form=document.createElement('form');form.className='ufusearch'+(home?' ufusearch-home':'');form.setAttribute('role','search');
form.innerHTML='<input type="search" autocomplete="off" role="combobox" aria-label="Buscar no site" aria-expanded="false" aria-controls="'+uid+'-list" aria-autocomplete="list" placeholder="Buscar camiseta, curso, concurso, livro..."><button type="submit" aria-label="Buscar">→</button><div class="ufusuggest" id="'+uid+'-list" role="listbox" aria-label="Sugestões de busca"></div>';
const input=form.querySelector('input'),box=form.querySelector('.ufusuggest');let items=[],active=-1;
function close(){box.classList.remove('open');input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')}
function render(){items=ufuSearch(input.value);active=items.length?0:-1;
box.innerHTML=items.length?items.map((x,i)=>'<a href="'+escHtml(x.u)+'" id="'+uid+'-opt-'+i+'" role="option" aria-selected="'+(i===0)+'" class="'+(i===0?'active':'')+'"><small>'+escHtml(x.c)+'</small>'+escHtml(x.t)+'</a>').join(''):(input.value.trim()?'<div class="none" role="status">Nada achado. Tenta camiseta, Receita, INSS ou cupom.</div>':'');
const open=!!input.value.trim();box.classList.toggle('open',open);input.setAttribute('aria-expanded',String(open));
if(active>=0)input.setAttribute('aria-activedescendant',uid+'-opt-'+active);else input.removeAttribute('aria-activedescendant')}
input.addEventListener('input',render);input.addEventListener('focus',render);
input.addEventListener('keydown',e=>{
if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!items.length){render();return}active=(active+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;[...box.querySelectorAll('a')].forEach((a,i)=>{a.classList.toggle('active',i===active);a.setAttribute('aria-selected',String(i===active))});input.setAttribute('aria-activedescendant',uid+'-opt-'+active)}
else if(e.key==='Escape'){close();input.focus()}
else if((e.key==='Home'||e.key==='End')&&items.length){e.preventDefault();active=e.key==='Home'?0:items.length-1;[...box.querySelectorAll('a')].forEach((a,i)=>{a.classList.toggle('active',i===active);a.setAttribute('aria-selected',String(i===active))});input.setAttribute('aria-activedescendant',uid+'-opt-'+active)}
});
form.addEventListener('submit',e=>{e.preventDefault();const r=ufuSearch(input.value);if(r.length)location.href=(items[active]||r[0]).u;else render()});
document.addEventListener('click',e=>{if(!form.contains(e.target))close()});
form.addEventListener('focusout',e=>{if(!form.contains(e.relatedTarget))close()});
return form}
function closeDrops(except){document.querySelectorAll('.ufumenu .drop.open').forEach(d=>{if(d!==except){d.classList.remove('open');const b=d.querySelector(':scope > button');if(b)b.setAttribute('aria-expanded','false')}})}
document.addEventListener('DOMContentLoaded',()=>{
const bar=document.querySelector('.ufumenu-in');
if(bar&&!bar.querySelector('.ufusearch')){const burger=bar.querySelector('.burger');bar.insertBefore(makeSearch(false),burger)}
const hero=document.querySelector('.hero .hero-ctas, .hero .ponte');
if(hero&&!document.querySelector('.ufusearch-home'))hero.before(makeSearch(true));
document.querySelectorAll('.ufumenu .drop').forEach((d,i)=>{const b=d.querySelector(':scope > button'),m=d.querySelector('.submenu');if(b&&m){if(!m.id)m.id='ufu-submenu-'+(i+1);b.setAttribute('aria-controls',m.id);b.setAttribute('aria-expanded','false')}});
const nav=document.querySelector('.ufumenu nav'),burger=document.querySelector('.ufumenu .burger');
if(nav&&burger){if(!nav.id)nav.id='ufu-nav';burger.setAttribute('aria-controls',nav.id);burger.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
const b=e.target.closest('.ufumenu .burger');
if(b){const n=b.parentElement.querySelector('nav');const open=n.classList.toggle('open');b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');return}
const d=e.target.closest('.ufumenu .drop > button');
if(d){const drop=d.parentElement;const open=!drop.classList.contains('open');closeDrops(drop);drop.classList.toggle('open',open);d.setAttribute('aria-expanded',String(open));return}
if(!e.target.closest('.ufumenu .drop'))closeDrops(null);
});
document.addEventListener('keydown',e=>{
if(e.key!=='Escape')return;
const openDrop=document.querySelector('.ufumenu .drop.open');
if(openDrop){closeDrops(null);const b=openDrop.querySelector(':scope > button');if(b)b.focus();return}
if(nav&&nav.classList.contains('open')){nav.classList.remove('open');if(burger){burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu');burger.focus()}}
});
document.querySelectorAll('.ufumenu .drop').forEach(d=>{d.addEventListener('focusout',e=>{if(!d.contains(e.relatedTarget)){d.classList.remove('open');const b=d.querySelector(':scope > button');if(b)b.setAttribute('aria-expanded','false')}})});
});

document.addEventListener('DOMContentLoaded',()=>{
const nav=document.querySelector('.ufumenu nav');
if(nav&&!nav.querySelector('.ufu-shopee-link')){
const a=document.createElement('a');a.href='ofertas-selecionadas-shopee.html';a.className='ufu-shopee-link';a.textContent='🛒 Ofertas selecionadas Shopee';
const first=nav.firstElementChild;nav.insertBefore(a,first?first.nextSibling:null);
}
});
