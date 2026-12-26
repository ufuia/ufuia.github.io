const UFU_INDEX=[
{t:'Camisetas',c:'Loja',u:'camisetas.html#camisetas',k:'camiseta camisetas roupa estampa loja uma penca'},
{t:'Camisetas da Posse do Lula',c:'Loja · Posse',u:'camisetas.html#camisetas-posse',k:'posse lula camiseta camisetas ufuia desconto brasilia fazer o l clone picanha'},
{t:'Canecas',c:'Loja',u:'camisetas.html#caneca',k:'caneca canecas cafe loja'},
{t:'Kits',c:'Loja',u:'camisetas.html#kits',k:'kit kits loja presente'},
{t:'Ecobags',c:'Loja',u:'camisetas.html#ecobag',k:'ecobag ecobags bolsa loja'},
{t:'Caravana Popular da Posse',c:'Caravana',u:'caravana-posse.html',k:'caravana posse brasilia uberlandia onibus viagem lula reserva'},
{t:'Clube ufu_ia · cupons',c:'Clube',u:'clube.html',k:'clube cupom cupons desconto membro fundador lista espera'},
{t:'Instagram no Automático',c:'Cursos',u:'instagram-no-automatico.html',k:'curso instagram automatico automacao rede social crescer seguidores'},
{t:'Mestre dos Vídeos com IA',c:'Cursos',u:'mestre-videos-ia.html',k:'curso video videos ia inteligencia artificial reels'},
{t:'Automação sem Enrolação',c:'Cursos',u:'automacao-sem-enrolacao.html',k:'curso automacao muse fluxos produtividade'},
{t:'Feito Pra Você',c:'Cursos · Serviço',u:'automacao.html',k:'servico feito pra voce automacao consultoria planos'},
{t:'UFU IA Studio',c:'Clube · Ferramenta',u:'studio.html',k:'studio ferramenta ia gemini gerar conteudo'},
{t:'Concursos pelo Brasil',c:'Concursos',u:'concursos.html',k:'concursos brasil edital aberto cargo remuneracao estado municipio filtrar'},
{t:'Professor Federal UFU',c:'Concursos',u:'concurso-professor-ufu.html',k:'concurso ufu concurso professor federal ufu edital progep universidade'},
{t:'Receita Federal',c:'Concursos',u:'receita-federal.html',k:'receita federal concurso auditor analista tributario fgv edital prova'},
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
function ufuSearch(q){q=norm(q.trim());if(!q)return[];const words=q.split(/\s+/);
return UFU_INDEX.map(x=>{const t=norm(x.t),c=norm(x.c),k=norm(x.k);let s=0;
if(t===q)s+=100;if(t.startsWith(q))s+=60;if(t.includes(q))s+=45;if(k.includes(q))s+=35;if(c.includes(q))s+=15;
words.forEach(w=>{if(t.includes(w))s+=12;if(k.includes(w))s+=8;if(c.includes(w))s+=4});
return{x,s}}).filter(r=>r.s>0).sort((a,b)=>b.s-a.s).slice(0,7).map(r=>r.x)}
function makeSearch(home){
const form=document.createElement('form');form.className='ufusearch'+(home?' ufusearch-home':'');form.setAttribute('role','search');
form.innerHTML='<input type="search" autocomplete="off" aria-label="Buscar no site" placeholder="Buscar camiseta, curso, concurso, livro..."><button type="submit" aria-label="Buscar">→</button><div class="ufusuggest" role="listbox"></div>';
const input=form.querySelector('input'),box=form.querySelector('.ufusuggest');let items=[],active=-1;
function render(){items=ufuSearch(input.value);active=items.length?0:-1;
box.innerHTML=items.length?items.map((x,i)=>`<a href="${x.u}" class="${i===0?'active':''}"><small>${x.c}</small>${x.t}</a>`).join(''):(input.value.trim()?'<div class="none">Nada achado. Tenta camiseta, Receita, INSS ou cupom.</div>':'');
box.classList.toggle('open',!!input.value.trim())}
input.addEventListener('input',render);input.addEventListener('focus',render);
input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!items.length)return;active=(active+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;[...box.querySelectorAll('a')].forEach((a,i)=>a.classList.toggle('active',i===active))}if(e.key==='Escape')box.classList.remove('open')});
form.addEventListener('submit',e=>{e.preventDefault();const r=ufuSearch(input.value);if(r.length)location.href=(items[active]||r[0]).u;else render()});
document.addEventListener('click',e=>{if(!form.contains(e.target))box.classList.remove('open')});
return form}
document.addEventListener('DOMContentLoaded',()=>{
const bar=document.querySelector('.ufumenu-in');
if(bar&&!bar.querySelector('.ufusearch')){const burger=bar.querySelector('.burger');bar.insertBefore(makeSearch(false),burger)}
const hero=document.querySelector('.hero .hero-ctas, .hero .ponte');
if(hero&&!document.querySelector('.ufusearch-home'))hero.before(makeSearch(true));
document.addEventListener('click',e=>{const b=e.target.closest('.ufumenu .burger');if(b){b.parentElement.querySelector('nav').classList.toggle('open')}const d=e.target.closest('.ufumenu .drop>button');if(d){d.parentElement.classList.toggle('open')}});
});
