// ===== NOËL CAFÉ: a rolagem monta o chocolate quente =====
(function () {
  var historia = document.getElementById('historia');
  var video = document.getElementById('videoCafe');
  var tinta = document.getElementById('tinta');
  var neve = document.getElementById('neve');
  if (!historia || !video) return;
  var textos = document.querySelectorAll('.texto');
  var pontos = document.querySelectorAll('#pontos span');
  var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  if (reduzido) { video.controls = true; return; }
  video.pause();
  fetch(video.getAttribute('src')).then(function (r) { return r.blob(); }).then(function (b) {
    video.src = URL.createObjectURL(b);
    video.pause();
  }).catch(function () {});

  // fundos dos atos: verde escuro -> creme -> vermelho profundo
  var tintas = [
    'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(18,72,46,.95), transparent 75%)',
    'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(238,228,196,.8), transparent 75%)',
    'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(120,74,18,.95), transparent 75%)'
  ];

  var alvo = 0, atual = 0;
  function medir() {
    var r = historia.getBoundingClientRect();
    alvo = clamp(-r.top / (historia.offsetHeight - window.innerHeight));
  }
  window.addEventListener('scroll', medir, { passive: true });
  window.addEventListener('resize', medir);
  medir(); atual = alvo;

  var atoAtual = -1, ultimoTempo = -1;
  function desenhar(p) {
    if (video.duration && isFinite(video.duration)) {
      var tempo = p * (video.duration - 0.05);
      if (Math.abs(tempo - ultimoTempo) > 0.02) {
        try { video.currentTime = tempo; } catch (e) {}
        ultimoTempo = tempo;
      }
    }
    var pos = p * (textos.length - 1);
    var atoPerto = Math.round(pos);
    if (atoPerto !== atoAtual) {
      atoAtual = atoPerto;
      tinta.style.background = tintas[atoPerto];
      pontos.forEach(function (pt, k) { pt.classList.toggle('ativo', k === atoPerto); });
    }
    neve.style.opacity = 0.2 + p * 0.75;
    textos.forEach(function (el, k) {
      var d = pos - k;
      var op = clamp(1 - Math.abs(d) * 1.9);
      el.style.opacity = op;
      el.style.transform = 'translateY(' + (d * -34) + 'px)';
      el.style.pointerEvents = (k === textos.length - 1 && op > 0.7) ? 'auto' : 'none';
    });
  }
  (function loop() {
    atual += (alvo - atual) * 0.09;
    if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
    desenhar(atual);
    requestAnimationFrame(loop);
  })();

  // neve caindo
  var ctx = neve.getContext('2d'), flocos = [];
  function dimensionar() {
    neve.width = neve.offsetWidth; neve.height = neve.offsetHeight;
  }
  dimensionar();
  window.addEventListener('resize', dimensionar);
  for (var i = 0; i < 130; i++) {
    flocos.push({
      x: Math.random(), y: Math.random(),
      r: 0.8 + Math.random() * 2.4,
      v: 0.0006 + Math.random() * 0.0016,
      balanco: Math.random() * Math.PI * 2
    });
  }
  (function nevar() {
    ctx.clearRect(0, 0, neve.width, neve.height);
    ctx.fillStyle = 'rgba(255,250,240,.9)';
    flocos.forEach(function (f) {
      f.y += f.v; f.balanco += 0.008;
      if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
      var x = (f.x + Math.sin(f.balanco) * 0.008) * neve.width;
      ctx.beginPath();
      ctx.arc(x, f.y * neve.height, f.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(nevar);
  })();
})();

// ===== Cardápio da estação =====
(function () {
  var itens = [
    { nome: 'Cento de Salgados Fritos', desc: 'Coxinha, risole, bolinha de queijo e mais.', preco: 85 },
    { nome: 'Cento de Salgados Assados', desc: 'Esfiha, empada e enroladinho artesanal.', preco: 95 },
    { nome: 'Doces de Natal', desc: 'Encomendas de fim de ano, consulte o cardápio.', preco: 60 },
    { nome: 'Kit Festa', desc: 'Salgados + doces para sua celebração.', preco: 180 }
  ];
  var lista = document.getElementById('lista');
  itens.forEach(function (s) {
    var linha = document.createElement('article');
    linha.className = 'item';
    linha.innerHTML = '<h3>' + s.nome + '</h3><p>' + s.desc + '</p>' +
      '<span class="preco">R$ ' + s.preco + '</span>' +
      '<a href="https://wa.me/5519992713065?text=' +
      encodeURIComponent('Olá! Quero pedir: ' + s.nome + ' (R$ ' + s.preco + ').') +
      '" target="_blank" rel="noopener">pedir →</a>';
    lista.appendChild(linha);
  });
})();
