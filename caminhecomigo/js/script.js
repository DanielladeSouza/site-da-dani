/* ---------------------------------------------------
   Caminhe comigo · árvore decisória e aplicação Holistics
--------------------------------------------------- */
(function () {
  'use strict';

  var WEB3FORMS_KEY = '4db4f0ec-3ddb-4381-99e5-87080de88580';

  var LINKS = {
    maestria: 'https://form.respondi.app/gvXaOFST',
    consultoria: 'https://wa.me/5562981904847?text=Oi%2C%20Dani%21%20Vim%20pelo%20seu%20link%20da%20bio%20e%20quero%20entender%20como%20funciona%20a%20Consultoria%20e%20se%20%C3%A9%20para%20mim.%20Pode%20me%20explicar%3F',
    conhecendo: 'https://wa.me/5562981904847?text=Oi%2C%20Dani%21%20Vim%20pelo%20seu%20link%20da%20bio%20e%20quero%20conhecer%20melhor%20o%20seu%20trabalho.',
    avisar: 'https://wa.me/5562981904847?text=Oi%2C%20Dani%21%20Acabei%20de%20enviar%20minha%20aplica%C3%A7%C3%A3o%20para%20a%20Holistics.',
    instagram: 'https://www.instagram.com/danielladesouzat/'
  };

  var HOLISTICS_SMALL = 'A Holistics não faz captação de imagens e vídeos nem gestão de tráfego pago.';

  /* ---------- Perguntas ---------- */
  var QUESTIONS = {
    p1: {
      step: 1,
      intro: 'Que bom ter você aqui.',
      title: 'Me conta: como você chega até mim?',
      options: [
        { title: 'Sou profissional holística', note: 'terapeuta, psicóloga, mentora, ou uso ferramentas holísticas no meu trabalho', go: 'p2' },
        { title: 'Tenho uma marca ou espaço', note: 'retiro, casa, marca de bem-estar', go: 'holisticsMarca' },
        { title: 'Ainda estou conhecendo o seu trabalho', go: 'conhecendo' }
      ]
    },
    p2: {
      step: 2,
      title: 'Em que momento do seu negócio você está?',
      options: [
        { title: 'Estou construindo a base e quero fazer isso com acompanhamento', go: 'maestriaBase' },
        { title: 'Meu negócio já roda, mas preciso reorganizar um ponto específico (oferta, preço ou comunicação)', go: 'consultoria' },
        { title: 'Quero reorganizar o todo, implementar e crescer com acompanhamento contínuo', go: 'maestriaImpl' },
        { title: 'Quero alguém que faça a minha comunicação, com a minha voz', go: 'holisticsProf' },
        { title: 'Ainda não é o momento de investir', go: 'naoAgora' }
      ]
    }
  };

  /* ---------- Resultados ---------- */
  var RESULTS = {
    maestriaBase: {
      label: 'Mentorias · construímos juntas',
      title: 'MAESTRIA de Negócios',
      text: 'Você não precisa construir a base sozinha. Na MAESTRIA, a gente caminha pelos pilares do seu negócio holístico: da essência ao plano, da comunicação às vendas. Um encontro em grupo por semana, um encontro individual comigo todo mês, e uma roda de mulheres vivendo o mesmo caminho. Você começa pelo que o seu momento pede, no seu ritmo.',
      actions: [{ label: 'Quero aplicar para a MAESTRIA', href: LINKS.maestria, primary: true }]
    },
    maestriaImpl: {
      label: 'Mentorias · construímos juntas',
      title: 'MAESTRIA de Negócios',
      text: 'Você já tem o saber, e talvez já tenha estrutura. O que falta é sustentar o movimento sem carregar tudo sozinha. Na MAESTRIA, o planejamento sai do papel mês a mês, com um encontro em grupo por semana, um individual comigo por mês e alguém para pensar junto cada decisão. Seis meses para crescer com ritmo, respeitando os seus ciclos.',
      actions: [{ label: 'Quero aplicar para a MAESTRIA', href: LINKS.maestria, primary: true }]
    },
    consultoria: {
      label: 'A ponte entre as duas',
      title: 'Consultoria',
      text: 'Às vezes o negócio não precisa de um processo inteiro. Precisa de direção num ponto: a oferta, o preço, a comunicação. A Consultoria é isso: individual, pontual, para destravar o que está parado e seguir com clareza. Ela abre em breve, e estou reunindo quem quer saber primeiro.',
      actions: [{ label: 'Quero entrar na lista pelo WhatsApp', href: LINKS.consultoria, primary: true }]
    },
    holisticsProf: {
      label: 'Holistics · criamos por você',
      title: 'Holistics',
      text: 'Você sabe o valor do que entrega. Agora quer que ele chegue ao mundo com constância, sem depender de você todos os dias. Na Holistics, criamos a sua comunicação com a sua voz: estratégia, narrativa, conteúdo e design, com a minha direção. Trabalhamos com poucas clientes por vez, e hoje temos apenas 1 vaga aberta.',
      actions: [{ label: 'Quero aplicar para a Holistics', open: 'aplicacao', primary: true }],
      photo: { src: '/caminhecomigo/assets/dani-holistics.jpg', alt: 'Daniella de Souza, fundadora da Holistics' },
      small: HOLISTICS_SMALL
    },
    holisticsMarca: {
      label: 'Holistics · criamos por você',
      title: 'Holistics',
      text: 'Um retiro, uma casa, uma marca de bem-estar também têm essência própria, e ela precisa aparecer no que vocês comunicam. Na Holistics, cuidamos da estratégia e do conteúdo da sua marca, com narrativa e constância, para que as pessoas certas cheguem até vocês. Ritmo boutique: hoje temos apenas 1 vaga aberta.',
      actions: [{ label: 'Quero aplicar para a Holistics', open: 'aplicacao', primary: true }],
      photo: { src: '/caminhecomigo/assets/dani-holistics.jpg', alt: 'Daniella de Souza, fundadora da Holistics' },
      small: HOLISTICS_SMALL
    },
    conhecendo: {
      label: 'Fica por perto',
      title: 'Que bom que você chegou.',
      text: 'Fica por perto: no Instagram eu falo sobre estrutura de negócios, estrutura emocional e comunicação para quem vive do universo holístico. E se quiser conversar, meu WhatsApp está aberto.',
      actions: [
        { label: 'Me acompanhe no Instagram', href: LINKS.instagram, primary: true },
        { label: 'Conversar pelo WhatsApp', href: LINKS.conhecendo }
      ],
      noFoot: true
    },
    naoAgora: {
      label: 'No seu tempo',
      title: 'Ainda não é o momento.',
      text: 'Tudo tem o seu tempo, e respeitar o próprio momento também é estratégia. Enquanto isso, caminha comigo pelo Instagram: tem muito conteúdo lá para você ir organizando o seu negócio holístico desde já. Quando fizer sentido, eu estou aqui.',
      actions: [{ label: 'Me acompanhe no Instagram', href: LINKS.instagram, primary: true }],
      noFoot: true
    }
  };

  /* ---------- Elementos ---------- */
  var flow = document.getElementById('flow');
  var body = document.getElementById('flow-body');
  var backBtn = flow.querySelector('[data-back]');
  var progress = flow.querySelector('.flow__progress');
  var dots = progress.querySelectorAll('span');
  var privacy = document.getElementById('privacy');

  var history = [];
  var lastTrigger = null;

  var ARROW = '<svg class="btn__arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function setProgress(n) {
    if (!n) { progress.classList.add('is-hidden'); return; }
    progress.classList.remove('is-hidden');
    for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('is-on', i < n);
  }

  function setPhoto(photo) {
    flow.classList.toggle('flow--photo', !!photo);
    if (photo) flow.style.setProperty('--flow-photo', 'url("' + photo.src + '")');
    else flow.style.removeProperty('--flow-photo');
  }

  function paint(html) {
    body.innerHTML = '<div class="step">' + html + '</div>';
    flow.scrollTop = 0;
    body.focus({ preventScroll: true });
  }

  /* ---------- Telas ---------- */
  function renderQuestion(id) {
    var q = QUESTIONS[id];
    var html = '<p class="eyebrow step__eyebrow">Pergunta ' + q.step + ' de 2</p>' +
      (q.intro ? '<p class="step__intro">' + esc(q.intro) + '</p>' : '') +
      '<h2 class="step__title" id="flow-heading">' + esc(q.title) + '</h2><ul class="options">';
    q.options.forEach(function (o) {
      html += '<li><button type="button" class="option" data-go="' + o.go + '">' +
        '<span class="option__title">' + esc(o.title) + '</span>' +
        (o.note ? '<span class="option__note">' + esc(o.note) + '</span>' : '') +
        '</button></li>';
    });
    html += '</ul>';
    setProgress(q.step);
    setPhoto(null);
    paint(html);
  }

  function renderResult(id) {
    var r = RESULTS[id];
    setPhoto(r.photo);
    var html = '<p class="eyebrow result__label">' + esc(r.label) + '</p>' +
      '<h2 class="result__title" id="flow-heading">' + esc(r.title) + '</h2>' +
      '<p class="result__text">' + esc(r.text) + '</p><div class="result__actions">';
    r.actions.forEach(function (a) {
      var cls = 'btn ' + (a.primary ? 'btn--primary' : 'btn--ghost');
      if (a.open) {
        html += '<button type="button" class="' + cls + '" data-go="' + a.open + '"><span>' + esc(a.label) + '</span>' + ARROW + '</button>';
      } else {
        html += '<a class="' + cls + '" href="' + a.href + '" target="_blank" rel="noopener noreferrer"><span>' + esc(a.label) + '</span>' + ARROW + '</a>';
      }
    });
    html += '</div>';
    if (r.small) html += '<p class="result__small">' + esc(r.small) + '</p>';
    html += '<div class="result__foot">';
    if (!r.noFoot) {
      html += '<p style="margin:0">Ainda não é o momento? <a href="' + LINKS.instagram + '" target="_blank" rel="noopener noreferrer">Me acompanhe no Instagram</a></p>';
    }
    html += '<button type="button" class="text-btn" data-restart>Refazer</button></div>';
    setProgress(3);
    paint(html);
  }

  function choice(name, value, label) {
    return '<label class="choice"><input type="radio" name="' + name + '" value="' + esc(value) + '" required><span>' + esc(label || value) + '</span></label>';
  }

  function renderApply() {
    var html =
      '<p class="eyebrow step__eyebrow">Aplicação</p>' +
      '<h2 class="apply__logo" id="flow-heading">Holistics</h2>' +
      '<p class="apply__sub">Conteúdos &amp; Narrativas</p>' +
      '<div class="notice notice--green"><strong>Hoje temos apenas 1 vaga aberta.</strong><br>A Holistics trabalha com poucas clientes por vez, para cuidar de cada voz com atenção. Por isso, eu mesma leio cada aplicação com calma.</div>' +
      '<div class="notice notice--line"><strong>Antes de aplicar:</strong> a Holistics cuida da estratégia, da narrativa e do conteúdo da sua comunicação. Não fazemos captação de imagens e vídeos nem gestão de tráfego pago.</div>' +
      '<form class="form" id="apply-form" novalidate>' +
        '<input type="checkbox" name="botcheck" class="botcheck" tabindex="-1" autocomplete="off">' +

        '<fieldset class="field"><legend class="field__q">1. Para eu te conhecer</legend>' +
          '<label class="field__label" for="f-nome">Nome</label>' +
          '<input class="input" id="f-nome" name="nome" type="text" autocomplete="name" required>' +
          '<label class="field__label" for="f-whats">WhatsApp</label>' +
          '<span class="field__hint">com DDD, ou com o código do país se você estiver fora do Brasil</span>' +
          '<input class="input" id="f-whats" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" required>' +
          '<label class="field__label" for="f-email">E-mail</label>' +
          '<input class="input" id="f-email" name="email" type="email" autocomplete="email" required>' +
        '</fieldset>' +

        '<div class="field"><label class="field__q" for="f-onde">2. Onde posso conhecer o seu trabalho?</label>' +
          '<input class="input" id="f-onde" name="onde_conhecer" type="text" placeholder="@ do Instagram, site ou outra rede social" required></div>' +

        '<fieldset class="field"><legend class="field__q">3. Você é:</legend>' +
          choice('tipo', 'Profissional', 'Profissional (terapeuta, psicóloga, mentora, profissional do bem-estar ou de outra área que usa ferramentas holísticas)') +
          choice('tipo', 'Marca ou espaço', 'Marca ou espaço (retiro, casa, marca de bem-estar)') +
        '</fieldset>' +

        '<fieldset class="field"><legend class="field__q">4. Como está a sua comunicação hoje?</legend>' +
          choice('comunicacao', 'Eu mesma faço, com constância') +
          choice('comunicacao', 'Eu mesma faço, quando dá') +
          choice('comunicacao', 'Tenho alguém fazendo, mas não está funcionando') +
          choice('comunicacao', 'Ainda quase não comunico') +
        '</fieldset>' +

        '<fieldset class="field"><legend class="field__q">5. Quando você gostaria de começar?</legend>' +
          choice('inicio', 'Agora, já estou pronta') +
          choice('inicio', 'Nos próximos 2 meses') +
          choice('inicio', 'Em até 6 meses') +
          choice('inicio', 'Ainda estou conhecendo') +
        '</fieldset>' +

        '<fieldset class="field"><legend class="field__q">6. Qual faixa de investimento mensal faz sentido para você hoje?</legend>' +
          choice('investimento', 'Até R$ 1.500') +
          choice('investimento', 'Entre R$ 1.500 e R$ 2.500') +
          choice('investimento', 'Entre R$ 2.500 e R$ 4.000') +
          choice('investimento', 'Acima de R$ 4.000') +
          choice('investimento', 'Prefiro conversar sobre isso') +
        '</fieldset>' +

        '<p class="form__error" id="apply-error" role="alert" hidden></p>' +
        '<button type="submit" class="btn btn--primary"><span>Enviar minha aplicação</span>' + ARROW + '</button>' +
        '<p class="form__privacy">Seus dados são usados só para eu entrar em contato sobre a Holistics.</p>' +
      '</form>';
    setProgress(0);
    setPhoto(null);
    paint(html);
    document.getElementById('apply-form').addEventListener('submit', submitApply);
  }

  function renderSuccess() {
    var html =
      '<p class="eyebrow result__label">Aplicação · Holistics</p>' +
      '<h2 class="result__title" id="flow-heading">Recebi a sua aplicação. 💚</h2>' +
      '<p class="result__text">Eu mesma leio cada uma com cuidado e te respondo pelo WhatsApp em até 2 dias úteis. Se quiser, já me avisa por lá que enviou.</p>' +
      '<div class="result__actions"><a class="btn btn--primary" href="' + LINKS.avisar + '" target="_blank" rel="noopener noreferrer"><span>Avisar no WhatsApp</span>' + ARROW + '</a></div>';
    history = [];
    backBtn.hidden = true;
    setProgress(0);
    setPhoto(null);
    paint(html);
  }

  /* ---------- Envio ---------- */
  function submitApply(e) {
    e.preventDefault();
    var form = e.target;
    var error = document.getElementById('apply-error');
    error.hidden = true;

    if (!form.checkValidity()) {
      var first = form.querySelector('input:invalid');
      error.textContent = 'Falta responder uma pergunta. Confere com calma e envia de novo.';
      error.hidden = false;
      if (first) {
        first.focus();
        first.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      return;
    }

    var data = new FormData(form);
    if (data.get('botcheck')) return;

    var nome = String(data.get('nome')).trim();
    var tipo = data.get('tipo') === 'Marca ou espaço' ? 'marca' : 'profissional';

    var payload = {
      access_key: WEB3FORMS_KEY,
      subject: 'Nova aplicação Holistics: ' + nome + ' · ' + tipo,
      from_name: 'Link da bio · Aplicação Holistics',
      botcheck: '',
      'Nome': nome,
      'WhatsApp': String(data.get('whatsapp')).trim(),
      'E-mail': String(data.get('email')).trim(),
      'Onde conhecer o trabalho': String(data.get('onde_conhecer')).trim(),
      'Você é': data.get('tipo'),
      'Comunicação hoje': data.get('comunicacao'),
      'Quando quer começar': data.get('inicio'),
      'Faixa de investimento mensal': data.get('investimento')
    };
    payload.email = payload['E-mail'];

    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Enviando...';

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.success) { renderSuccess(); }
        else { throw new Error('falhou'); }
      })
      .catch(function () {
        btn.disabled = false;
        btn.querySelector('span').textContent = 'Enviar minha aplicação';
        error.innerHTML = 'Não consegui enviar agora. Tenta de novo em instantes ou me chama no <a href="' + LINKS.avisar.split('?')[0] + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';
        error.hidden = false;
      });
  }

  /* ---------- Navegação ---------- */
  function show(id, push) {
    if (QUESTIONS[id]) renderQuestion(id);
    else if (RESULTS[id]) renderResult(id);
    else if (id === 'aplicacao') renderApply();
    backBtn.hidden = history.length < 2;
  }

  function go(id) {
    history.push(id);
    show(id);
  }

  function back() {
    if (history.length < 2) return;
    history.pop();
    show(history[history.length - 1]);
  }

  function open(start, trigger) {
    lastTrigger = trigger || document.activeElement;
    history = [];
    flow.hidden = false;
    document.body.classList.add('is-locked');
    go(start);
  }

  function close() {
    flow.hidden = true;
    setPhoto(null);
    document.body.classList.remove('is-locked');
    body.innerHTML = '';
    history = [];
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open]');
    if (opener) {
      open(opener.getAttribute('data-open') === 'aplicacao' ? 'aplicacao' : 'p1', opener);
      return;
    }
    var next = e.target.closest('[data-go]');
    if (next && flow.contains(next)) { go(next.getAttribute('data-go')); return; }
    if (e.target.closest('[data-back]')) { back(); return; }
    if (e.target.closest('[data-restart]')) { history = []; go('p1'); return; }
    if (e.target.closest('[data-close]')) { close(); return; }

    if (e.target.closest('[data-open-privacy]')) {
      privacy.hidden = false;
      privacy.querySelector('[data-close-privacy]').focus();
      return;
    }
    if (e.target.closest('[data-close-privacy]') || e.target === privacy) {
      privacy.hidden = true;
      var link = document.querySelector('[data-open-privacy]');
      if (link) link.focus();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!privacy.hidden) { privacy.hidden = true; return; }
    if (!flow.hidden) close();
  });

  /* Abrir direto por link: /caminhecomigo#arvore ou #aplicacao-holistics */
  if (location.hash === '#arvore') open('p1');
  if (location.hash === '#aplicacao-holistics') open('aplicacao');

  /* ---------- Revelar ao rolar ---------- */
  var reveals = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }
})();
