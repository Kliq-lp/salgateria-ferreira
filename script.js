
const zap = '5519992713065';
let pedido = {};
function fmt(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function render(){
  document.querySelectorAll('.item').forEach(el=>{
    const nome = el.dataset.nome;
    el.querySelector('.qtd').textContent = pedido[nome]?.qtd || 0;
  });
  const itens = Object.values(pedido).filter(i=>i.qtd>0);
  const total = itens.reduce((s,i)=>s+i.qtd*i.preco,0);
  const barra = document.getElementById('barra');
  barra.classList.toggle('show', itens.length>0);
  document.getElementById('resumo').textContent = itens.length ? itens.reduce((s,i)=>s+i.qtd,0)+' item(ns) · '+fmt(total) : '';
  const linhas = itens.map(i=>`• ${i.qtd}x ${i.nome} — ${fmt(i.qtd*i.preco)}`).join('\n');
  const msg = `Olá! Quero fazer uma encomenda:\n${linhas}\nTotal: ${fmt(total)}`;
  document.getElementById('enviar').href = `https://wa.me/${zap}?text=${encodeURIComponent(msg)}`;
}
document.querySelectorAll('.item').forEach(el=>{
  const nome = el.dataset.nome, preco = parseFloat(el.dataset.preco);
  el.querySelector('.mais').onclick = ()=>{ pedido[nome] = {nome, preco, qtd:(pedido[nome]?.qtd||0)+1}; render(); };
  el.querySelector('.menos').onclick = ()=>{ if(pedido[nome]) pedido[nome].qtd = Math.max(0, pedido[nome].qtd-1); render(); };
});
// animação de fundo: partículas flutuantes
const cv = document.getElementById('fundo'), ctx = cv.getContext('2d');
let W,H,parts=[];
function resize(){ W=cv.width=innerWidth; H=cv.height=innerHeight; }
addEventListener('resize',resize); resize();
const cores = ['#F07901','#C1271B','#FFC46B'];
for(let i=0;i<42;i++) parts.push({x:Math.random()*W,y:Math.random()*H,r:2+Math.random()*7,s:.25+Math.random()*.7,drift:Math.random()*Math.PI*2,c:cores[i%cores.length],a:.12+Math.random()*.3});
(function loop(t){
  ctx.clearRect(0,0,W,H);
  parts.forEach(p=>{
    p.y -= p.s; p.x += Math.sin(t/1600+p.drift)*.35;
    if(p.y < -14){ p.y = H+14; p.x = Math.random()*W; }
    ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
})(0);
// reveal ao rolar
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visivel'); }),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
