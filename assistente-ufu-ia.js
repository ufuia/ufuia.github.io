/* Assistente da @ufu_ia — responde sobre cursos, livros, loja, clube e automação.
   Conhecimento embutido, atualizado em 18/12/2026. Sem chave de API, sem servidor:
   roda 100% no navegador. Conversas registradas no Google Forms (ver LOG_FORM). */
(function () {
  'use strict';

  var LOG_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfZJEFiNEXR4jd_Z66TCE_0rg0Cs82c-5YLiTweQOTLs4X5tA/formResponse';
  var ENTRY_PAGINA = '853424989';
  var ENTRY_CONVERSA = '581675749';
  var ENTRY_NOME = '1921021075';

  var SESSION_ID = 'sessao-' + Math.random().toString(36).slice(2, 10);
  var transcript = [];
  var visitorName = '';
  var logSent = false;
  var opened = false;

  var CSS = [
    '#ufu-assistant-btn{position:fixed;right:18px;bottom:18px;z-index:9998;background:#ff2e88;color:#fff;border:none;border-radius:999px;padding:14px 20px;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 6px 24px rgba(255,46,136,.45);display:flex;align-items:center;gap:8px}',
    '#ufu-assistant-btn .ufu-dot{width:9px;height:9px;border-radius:50%;background:#7dff9b;display:inline-block}',
    '#ufu-assistant-panel{position:fixed;right:18px;bottom:86px;z-index:9999;width:min(360px,calc(100vw - 36px));height:min(540px,calc(100vh - 120px));background:#100a10;border:1px solid #3a2438;border-radius:18px;display:none;flex-direction:column;overflow:hidden;font-family:Archivo,system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.6)}',
    '#ufu-assistant-panel.open{display:flex}',
    '.ufu-head{background:#ff2e88;color:#fff;padding:14px 16px;display:flex;align-items:flex-start;justify-content:space-between;gap:10px}',
    '.ufu-head b{font-size:16px;display:block}',
    '.ufu-head span{font-size:12.5px;opacity:.92;display:block;margin-top:2px}',
    '.ufu-close{background:none;border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1;padding:0 2px}',
    '.ufu-body{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#070407}',
    '.ufu-msg{max-width:88%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}',
    '.ufu-msg a{color:#ff5da2;font-weight:700}',
    '.ufu-bot{background:#1d111f;color:#fff;border-bottom-left-radius:4px;align-self:flex-start}',
    '.ufu-user{background:#ff2e88;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}',
    '.ufu-chips{display:flex;flex-wrap:wrap;gap:6px}',
    '.ufu-chip{background:#150d16;border:1px solid #ff2e88;color:#ffb3d1;border-radius:999px;padding:7px 12px;font-size:13px;cursor:pointer;font-family:inherit}',
    '.ufu-typing{color:#9a8d9c;font-size:13px;font-style:italic}',
    '.ufu-input{display:flex;gap:8px;padding:10px;border-top:1px solid #3a2438;background:#100a10}',
    '.ufu-input input{flex:1;background:#070407;border:1px solid #3a2438;border-radius:999px;color:#fff;padding:10px 14px;font-size:14.5px;font-family:inherit;outline:none}',
    '.ufu-input button{background:#ff2e88;border:none;color:#fff;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer;font-family:inherit}'
  ].join('\n');

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  function injectCSS() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  var panel, body, input;

  function buildUI() {
    var btn = el('button', null, '<span class="ufu-dot"></span> Fala com a UFU IA');
    btn.id = 'ufu-assistant-btn';
    btn.setAttribute('aria-label', 'Abrir a assistente da @ufu_ia');
    btn.addEventListener('click', togglePanel);
    document.body.appendChild(btn);

    panel = el('div', null, '');
    panel.id = 'ufu-assistant-panel';
    panel.innerHTML =
      '<div class="ufu-head"><div><b>Assistente da @ufu_ia</b> ' +
      '<span>Respondo sobre cursos, livros, loja, clube e automação.</span></div>' +
      '<button class="ufu-close" aria-label="Fechar">×</button></div>' +
      '<div class="ufu-body"></div>' +
      '<div class="ufu-input"><input type="text" placeholder="Pergunta aí..." aria-label="Sua pergunta">' +
      '<button type="button">Enviar</button></div>';
    document.body.appendChild(panel);

    body = panel.querySelector('.ufu-body');
    input = panel.querySelector('input');
    panel.querySelector('.ufu-close').addEventListener('click', togglePanel);
    panel.querySelector('.ufu-input button').addEventListener('click', sendUserText);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendUserText(); });
  }

  function togglePanel() {
    var open = panel.classList.toggle('open');
    if (open && !opened) {
      opened = true;
      botSay('Oi! Sou a assistente da @ufu_ia. Pergunta o que tu quiser sobre os cursos, os livros, a loja, o clube ou a automação. Ou toca num atalho aqui embaixo.');
      showChips(['Quero automatizar meu Instagram', 'Livros em promoção', 'Camisetas e loja', 'O que é o Muse?', 'Ver o serviço de automação']);
    }
    if (open) input.focus();
  }

  function showChips(labels) {
    var wrap = el('div', 'ufu-chips', '');
    labels.forEach(function (label) {
      var c = el('button', 'ufu-chip', '');
      c.type = 'button';
      c.textContent = label;
      c.addEventListener('click', function () { handleUserText(label); });
      wrap.appendChild(c);
    });
    body.appendChild(wrap);
    scrollDown();
  }

  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addMsg(who, text) {
    var m = el('div', 'ufu-msg ' + (who === 'user' ? 'ufu-user' : 'ufu-bot'), '');
    if (who === 'user') { m.textContent = text; }
    else { m.innerHTML = text; }
    body.appendChild(m);
    scrollDown();
    transcript.push({ who: who, text: text.replace(/<[^>]+>/g, ''), at: new Date().toISOString() });
    return m;
  }

  function botSay(html) { return addMsg('bot', html); }

  function link(text, url) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }

  function sendUserText() {
    var v = input.value.trim();
    if (!v) return;
    input.value = '';
    handleUserText(v);
  }

  function handleUserText(text) {
    addMsg('user', text);
    captureName(text);
    var typing = el('div', 'ufu-typing', 'digitando...');
    body.appendChild(typing);
    scrollDown();
    setTimeout(function () {
      typing.remove();
      botSay(answerFor(text));
    }, 500);
  }

  function captureName(text) {
    if (visitorName) return;
    var m = text.match(/meu nome (?:é|e)\s+([A-Za-zÀ-ÿ]+)/i) || text.match(/sou (?:o|a)\s+([A-Za-zÀ-ÿ]+)/i);
    if (m) visitorName = m[1];
  }

  /* ---------- registro da conversa (Google Forms, uma linha por conversa) ---------- */
  function logConversation() {
    if (logSent) return;
    var userMsgs = transcript.filter(function (t) { return t.who === 'user'; }).length;
    if (!userMsgs) return;
    logSent = true;
    var lines = ['Sessão: ' + SESSION_ID, 'Início: ' + (transcript[0] ? transcript[0].at : '')];
    transcript.forEach(function (t) {
      lines.push((t.who === 'user' ? 'Visitante: ' : 'Assistente: ') + t.text);
    });
    var params = new URLSearchParams();
    params.append('entry.' + ENTRY_PAGINA, location.href);
    params.append('entry.' + ENTRY_CONVERSA, lines.join('\n'));
    if (visitorName) params.append('entry.' + ENTRY_NOME, visitorName);
    var data = params.toString();
    if (navigator.sendBeacon) {
      var blob = new Blob([data], { type: 'application/x-www-form-urlencoded' });
      navigator.sendBeacon(LOG_FORM, blob);
    } else {
      fetch(LOG_FORM, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data }).catch(function () {});
    }
  }

  window.addEventListener('pagehide', logConversation);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') logConversation(); });
  setTimeout(logConversation, 180000);

  /* ---------- base de conhecimento (preços e links conferidos em 18/12/2026) ---------- */
  var PRECO_CURSO = 'R$ 29,90 (de R$ 97), preço promocional direto no checkout, sem cupom';

  var LINKS = {
    curso: 'https://pay.hotmart.com/D108803311F?off=44wu8wde',
    automacaoSemEnrolacao: 'https://pay.hotmart.com/G109036055S?checkoutMode=10',
    desbugando: 'https://pay.hotmart.com/S107908605O',
    mestre: 'https://pay.hotmart.com/J100442977J?off=wi82v0u3',
    guiaVideoIa: 'https://ufuia.github.io/guia-video-ia.html',
    guiaAutomacoes: 'https://ufuia.github.io/guia-gratis.html',
    guia5x2: 'https://ufuia.github.io/guia-escala-5x2.html',
    guiaEstrategia: 'https://ufuia.github.io/estrategia-gratis-concurso-ufu.html',
    professor: 'https://ufuia.github.io/concurso-professor-ufu.html',
    recargaPay: 'https://recargapay.com.br/r/pieemi655-pWV',
    biblia: 'https://pay.hotmart.com/H108806150D',
    inss: 'https://ufuia.github.io/inss-sem-juridiques.html',
    politica: 'https://pay.hotmart.com/M108859260U',
    loja: 'https://ufuia.github.io/camisetas.html',
    clube: 'https://ufuia.github.io/clube.html',
    planos: 'https://ufuia.github.io/automacao.html',
    livros: 'https://ufuia.github.io/#livros',
    home: 'https://ufuia.github.io/',
    insta: 'https://www.instagram.com/ufu_ia'
  };

  var INTENTS = [
    {
      keys: ['automatizar', 'automacao', 'automaçao', 'robo', 'muse', 'respostas automaticas', 'postar sozinho', 'curso'],
      answer: function () {
        return 'O curso ' + link('Instagram no Automático', LINKS.curso) + ' ensina a automatizar o Instagram com o Muse: o robô responde os comentários, posta os carrosséis e compartilha nos stories sozinho. São 156 páginas em 8 módulos, e o preço é ' + PRECO_CURSO + '.<br><br>Se tu não quer montar nada sozinho, tem os ' + link('planos de automação', LINKS.planos) + ' a partir de R$ 497, com o kit pronto e suporte.';
      }
    },
    {
      keys: ['plano', 'planos', 'servico', 'feito pra voce', 'feito pra você', 'montar pra mim', '497', '997', '1997', '1.997', 'kit', 'vaga', 'vagas', 'mensalidade'],
      answer: function () {
        return 'Tem 3 ' + link('planos de automação', LINKS.planos) + ', pagamento único no Pix e sem mensalidade de ferramenta:<br>• Essencial, R$ 497: integração do Muse com o Instagram, respostas automáticas e tom básico<br>• Avançado, R$ 997: definição de tom completa, calendário de 30 dias e 4 carrosséis prontos<br>• Completo, R$ 1.997: 12 carrosséis, 30 dias de suporte e revisão da primeira semana<br><br>Tu monta no teu próprio Muse seguindo o kit, sem dar senha. ' + link('Ver os planos e aplicar', LINKS.planos) + '.';
      }
    },
    {
      keys: ['livro', 'livros', 'ler', 'leitura', 'biblia', 'politica', 'inss', 'desbugando', 'mestre', '1984', 'manifesto', 'capital', 'metamorfose', 'vidas secas', 'revolucao'],
      answer: function () {
        return 'Os livros da página, todos digitais e com garantia de 7 dias:<br>• ' + link('Desbugando a Extrema Direita', LINKS.desbugando) + ' — R$ 14,90<br>• ' + link('Automação sem Enrolação', LINKS.automacaoSemEnrolacao) + ' — R$ 37 (extra opcional Fluxos Extras, R$ 9,90)<br>• ' + link('Mestre dos Vídeos com IA', LINKS.mestre) + ' — de R$ 39,90 por R$ 29,90, cupom UFUIA10 sai R$ 26,91<br>• ' + link('A Bíblia e a Simulação', LINKS.biblia) + ' — R$ 19,90<br>• ' + link('Política sem Juridiquês', LINKS.politica) + ' — R$ 19,90<br>• ' + link('INSS Sem Juridiquês', LINKS.inss) + ' — R$ 19,90 (pré-venda aberta, lançamento oficial em 05/01/2027)<br>• ' + link('Professor Federal sem Enrolação', LINKS.professor) + ' — R$ 79,90 (extra opcional Kit Banca na Mão, R$ 19,90)<br><br>Qual tema tu quer?';
      }
    },
    {
      keys: ['camiseta', 'camisetas', 'caneca', 'ecobag', 'poster', 'pôster', 'loja', 'merch', 'agenda'],
      answer: function () {
        return 'A ' + link('loja da @ufu_ia', LINKS.loja) + ' tem 118 produtos: camisetas, pôsteres, canecas, ecobags, kits e a agenda 2027, com as frases da página. Camiseta sai por R$ 79,22.<br><br>Usa o cupom UFUIA e ganha 20% off até 25/12/2026. Levando 2 camisetas, o KIT10 dá 10% off até 25/12/2026. ' + link('Ver a loja', LINKS.loja) + '.';
      }
    },
    {
      keys: ['guia gratuito', 'guia gratis', 'guia grátis', '5 automacoes', '5 automações', '7 prompts', 'escala 5x2', 'estrategia concurso', 'estratégia concurso'],
      answer: function () {
        return 'Tem 4 guias gratuitos, todos pelo mesmo caminho: preenche o formulário com nome, e-mail e consentimento e o PDF chega automaticamente no teu e-mail em poucos minutos, enviado por ufuiarti@gmail.com, sem ZIP e sem download direto.<br>• ' + link('5 automações no Muse', LINKS.guiaAutomacoes) + '<br>• ' + link('Vídeo com IA, 7 prompts', LINKS.guiaVideoIa) + '<br>• ' + link('Escala 5x2 sem juridiquês', LINKS.guia5x2) + '<br>• ' + link('Estratégia do concurso UFU', LINKS.guiaEstrategia) + '<br><br>Confere a caixa de entrada e o spam. Pra sair da lista, responde SAIR a qualquer e-mail.';
      }
    },
    {
      keys: ['clube', 'cupom', 'cupons', 'desconto', 'promocao', 'promoção'],
      answer: function () {
        return 'O ' + link('Clube ufu_ia', LINKS.clube) + ' lança em 05/01/2027 como membro fundador e tá com lista de espera aberta, sem promessa de benefício inventado antes da data.<br><br>E os cupons ativos agora: UFUIA dá 20% off na loja Uma Penca até 25/12/2026, KIT10 dá 10% off levando 2 camisetas até 25/12/2026, UFUIA10 dá 10% off no Mestre dos Vídeos com IA e o convite do RecargaPay tá na página do clube, com bônus conforme a regra vigente no app, sem valor fixo prometido. ' + link('Entrar na lista de espera', LINKS.clube) + '.';
      }
    },
    {
      keys: ['baixar o muse', 'codigo', 'código', 'token', 'tokens', 'convite', 'ks4bzn', 'bilhao', 'bilhão'],
      answer: function () {
        return 'Baixa o app Muse, cria a conta e digita o código KS4BZN em Ajustes, Resgatar token, nas primeiras 48 horas. Tu ganha 1 bilhão de tokens e a @ufu_ia ganha 1 bilhão também.<br><br>E se tu quiser que o Muse trabalhe pra ti no Instagram, o ' + link('curso Instagram no Automático', LINKS.curso) + ' ensina tudo, por ' + PRECO_CURSO + '.';
      }
    },
    {
      keys: ['caro', 'preco', 'preço', 'valor', 'quanto custa', 'pagamento', 'pix', 'boleto', 'cartao', 'cartão', 'garantia', 'reembolso'],
      answer: function () {
        return 'Os preços da página: Desbugando R$ 14,90, Automação sem Enrolação R$ 37 (extra opcional R$ 9,90), Mestre dos Vídeos com IA de R$ 39,90 por R$ 29,90 com cupom UFUIA10 para seguidor sai R$ 26,91, INSS Sem Juridiquês em pré-venda aberta por R$ 19,90, lançamento oficial em 05/01/2027, Professor Federal sem Enrolação R$ 79,90 (extra opcional R$ 19,90), os outros ebooks R$ 19,90, o curso ' + PRECO_CURSO + ' e os ' + link('planos de automação', LINKS.planos) + ' a partir de R$ 497. Pagamento na Hotmart com Pix, cartão ou boleto, e 7 dias de garantia incondicional nos digitais.<br><br>Se o orçamento tá curto, começa pelo ' + link('Desbugando, R$ 14,90', LINKS.desbugando) + ': é o guia oficial da página pra desmontar fake news no argumento.';
      }
    },
    {
      keys: ['quem e', 'quem é', 'o que e a', 'sobre a pagina', 'sobre a página'],
      answer: function () {
        return 'A @ufu_ia é a página de humor e política no Instagram: sátira com dados, deboche e informação todo dia. O que tu vê aqui é a loja dela: cursos, livros e camisetas.<br><br>Segue lá no ' + link('Instagram @ufu_ia', LINKS.insta) + ' e, se quiser levar algo, o ' + link('Desbugando por R$ 14,90', LINKS.desbugando) + ' é o começo clássico.';
      }
    },
    {
      keys: ['entrega', 'prazo', 'quando chega', 'demora'],
      answer: function () {
        return 'Produto digital chega na hora: pagou na Hotmart, recebe o acesso no e-mail. Produto físico da loja (camiseta, caneca, ecobag) é feito sob encomenda e enviado pela Uma Penca, com o prazo do frete na hora da compra. ' + link('Ver a loja', LINKS.loja) + '.';
      }
    },
    {
      keys: ['humano', 'atendente', 'falar com alguem', 'falar com alguém'],
      answer: function () {
        return 'Eu sou a assistente da página, não sou uma pessoa. Mas anoto tudo que tu falar aqui e a equipe lê depois.<br><br>Se for urgente, chama no ' + link('Instagram @ufu_ia', LINKS.insta) + ' por DM. Senão, pode perguntar aqui que eu respondo na hora.';
      }
    },
    {
      keys: ['lula', 'bolsonaro', 'politica', 'noticia', 'notícia', 'deboche'],
      answer: function () {
        return 'O deboche do dia tá no ' + link('Instagram @ufu_ia', LINKS.insta) + ', com carrossel, vídeo e charge todo dia.<br><br>E se tu quer desmontar fake news no argumento igual a página faz, o ' + link('Desbugando por R$ 14,90', LINKS.desbugando) + ' é o guia oficial.';
      }
    },
    {
      keys: ['obrigado', 'obrigada', 'valeu', 'brigado'],
      answer: function () {
        return 'Por nada! E aproveita: o ' + link('Desbugando tá R$ 14,90', LINKS.desbugando) + ' e a ' + link('loja tá com 20% off', LINKS.loja) + ' no cupom UFUIA até 25/12/2026. Qualquer coisa, tô aqui.';
      }
    },
    {
      keys: ['tchau', 'falou', 'ate mais', 'até mais', 'flw'],
      answer: function () {
        return 'Falou! Segue a ' + link('@ufu_ia no Instagram', LINKS.insta) + ' que amanhã tem mais. E se mudar de ideia, o ' + link('curso tá aqui', LINKS.curso) + '.';
      }
    }
  ];

  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9@ ]/g, ' ');
  }

  function answerFor(text) {
    var t = norm(text);
    if (/^(oi|ola|eae|e ai|bom dia|boa tarde|boa noite|hey|hello)\b/.test(t) || t.trim() === 'oi') {
      return 'Oi! Sou a assistente da @ufu_ia. Pergunta o que tu quiser sobre os cursos, os livros, a loja, o clube ou a automação.';
    }
    var best = null, bestScore = 0;
    INTENTS.forEach(function (it) {
      var score = 0;
      it.keys.forEach(function (k) { if (t.indexOf(norm(k)) !== -1) score++; });
      if (score > bestScore) { bestScore = score; best = it; }
    });
    if (best) return best.answer();
    return 'Não achei isso no meu radar, mas posso te mostrar o que a galera mais procura: o ' + link('curso de automação', LINKS.curso) + ', os ' + link('livros', LINKS.livros) + ', a ' + link('loja', LINKS.loja) + '. Tenta perguntar de outro jeito que eu acho pra ti.';
  }

  /* ---------- init ---------- */
  injectCSS();
  buildUI();
})();
