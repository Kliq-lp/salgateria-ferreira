
const zap='5519992713065';let pedido={};
const fmt=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function render(){document.querySelectorAll('.item').forEach(el=>{el.querySelector('.qtd').textContent=pedido[el.dataset.nome]?.qtd||0});
const itens=Object.values(pedido).filter(i=>i.qtd>0),total=itens.reduce((s,i)=>s+i.qtd*i.preco,0);
document.getElementById('barra').classList.toggle('show',itens.length>0);
document.getElementById('resumo').textContent=itens.length?itens.reduce((s,i)=>s+i.qtd,0)+' item(ns) · '+fmt(total):'';
const msg='Olá! Quero fazer uma encomenda:\n'+itens.map(i=>`• ${i.qtd}x ${i.nome} — ${fmt(i.qtd*i.preco)}`).join('\n')+'\nTotal: '+fmt(total);
document.getElementById('enviar').href=`https://wa.me/${zap}?text=${encodeURIComponent(msg)}`;}
document.querySelectorAll('.item').forEach(el=>{const nome=el.dataset.nome,preco=parseFloat(el.dataset.preco);
el.querySelector('.mais').onclick=()=>{pedido[nome]={nome,preco,qtd:(pedido[nome]?.qtd||0)+1};render()};
el.querySelector('.menos').onclick=()=>{if(pedido[nome])pedido[nome].qtd=Math.max(0,pedido[nome].qtd-1);render()};});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visivel')}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
