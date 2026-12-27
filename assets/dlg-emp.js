(()=>{
const ZAP='https://wa.me/5588992159230?text=';
let AREA='tributario';
const R=n=>'R$ '+Math.round(n).toLocaleString('pt-BR');
function motor(cont){
 cont.innerHTML=`<div class="dlg"><div class="dlgTop"><a href="${location.pathname.split('/').pop()||'./'}" class="volta">← Voltar às opções</a><span class="prog" id="prog"></span></div><div class="msgs" id="msgs"></div><div class="resp" id="resp"></div><div id="fim" hidden><div class="fimTit" id="fimTit"><small>Resultado</small><h2></h2><p></p></div><div id="fimOut"></div></div></div>`;
 const F='../assets/samuel-rosto.jpg',msgs=cont.querySelector('#msgs'),resp=cont.querySelector('#resp'),prog=cont.querySelector('#prog');
 const fala=(h,d)=>new Promise(ok=>setTimeout(()=>{const m=document.createElement('div');m.className='m';m.innerHTML=`<div class="fa"><img src="${F}" alt="Dr. Samuel"></div><div class="b dig"><i></i><i></i><i></i></div>`;msgs.appendChild(m);m.scrollIntoView({behavior:'smooth',block:'end'});window.AFsom&&AFsom.digita(1950);setTimeout(()=>{const b=m.querySelector('.b');b.classList.remove('dig');b.innerHTML=h;m.scrollIntoView({behavior:'smooth',block:'end'});ok()},2000)},d||300));
 const eu=t=>{const m=document.createElement('div');m.className='m eu';m.innerHTML=`<div class="b">${t}</div>`;msgs.appendChild(m)};
 const ops=lista=>new Promise(ok=>{resp.innerHTML=lista.map(o=>`<button class="op" type="button">${o}</button>`).join('');resp.querySelectorAll('.op').forEach(b=>b.addEventListener('click',()=>{resp.innerHTML='';eu(b.textContent);ok(b.textContent)}))});
 const num=ph=>new Promise(ok=>{resp.innerHTML=`<div class="txt"><input type="text" inputmode="numeric" placeholder="${ph}"><button class="btn" type="button">Continuar</button></div>`;const i=resp.querySelector('input'),b=resp.querySelector('button');
  i.addEventListener('input',()=>{const d=i.value.replace(/\D/g,'');i.value=d?(+d).toLocaleString('pt-BR'):''});
  const vai=()=>{const v=+i.value.replace(/\D/g,'');if(!v){i.focus();return}resp.innerHTML='';eu(R(v));ok(v)};b.addEventListener('click',vai);i.addEventListener('keydown',e=>{if(e.key==='Enter')vai()});i.focus()});
 const passo=t=>{prog.textContent=t};
 const centra=el=>{const r=el.getBoundingClientRect();const y=scrollY+r.top-Math.max(16,(innerHeight-r.height)/2);window.scrollTo({top:Math.max(0,y),behavior:'smooth'})};
 const festa=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const f=document.createElement('div');f.className='fest';f.setAttribute('aria-hidden','true');const cores=['#d4af5a','#f3e3b5','#ffffff','#b8923e','#2fbf71'];let h='';for(let i=0;i<70;i++){const t=Math.random();let el;if(t<.62)el=`<span class="cf" style="background:${cores[i%cores.length]};`;else if(t<.85)el=`<span class="ds" style="`;else el=`<span class="em" style="`;const tx=t<.62?'':(t<.85?'R$':'💰');h+=`${el}left:${Math.random()*100}%;--x:${(Math.random()*160-80)|0}px;--r:${(Math.random()*720-360)|0}deg;--t:${(5+Math.random()*2.5).toFixed(2)}s;--d:${(Math.random()*1.6).toFixed(2)}s">${tx}</span>`}f.innerHTML=h;document.body.appendChild(f);setTimeout(()=>f.remove(),9500)};
 const fim=({titulo,sub,render,ctx,comemora})=>{const box=cont.querySelector('#fim'),out=cont.querySelector('#fimOut'),tit=cont.querySelector('#fimTit');tit.querySelector('h2').textContent=titulo;tit.querySelector('p').textContent=sub;box.hidden=false;
  window.AFporta(out,true,render,Object.assign({sempre:true,area:AREA},ctx));
  let feito=false;const sync=()=>{const g=!!out.querySelector('.gate');tit.hidden=!g;if(!g&&out.querySelector('.est')&&!feito){feito=true;if(comemora){window.AFsom&&AFsom.festa();festa()}setTimeout(()=>centra(out.querySelector('.est')),350)}};sync();new MutationObserver(sync).observe(out,{childList:true});
  setTimeout(()=>box.scrollIntoView({behavior:'smooth',block:'start'}),150)};
 return {fala,eu,ops,num,passo,fim};
}
const A3=[[180000,.06,0],[360000,.112,9360],[720000,.135,17640],[1800000,.16,35640],[3600000,.21,125640],[4800000,.33,648000]];
const A5=[[180000,.155,0],[360000,.18,4500],[720000,.195,9900],[1800000,.205,17100],[3600000,.23,62100],[4800000,.305,540000]];
const efet=(t,r)=>{for(const [l,a,d] of t)if(r<=l)return (r*a-d)/r;return null};
/* ===== Melhor regime ===== */
async function regime(M){let n=0,tot=5;const Q=()=>{n++;M.passo('Pergunta '+n+' de '+tot);return '<strong>'+n+'.</strong> '};
 await M.fala('Olá! Muitas empresas pagam <strong>mais imposto do que precisam</strong> só porque estão no regime errado.',200);
 await M.fala('Vou comparar o <strong>Simples Nacional</strong>, o <strong>Lucro Presumido</strong> e o <strong>Lucro Real</strong> para a sua empresa de serviços. São poucas perguntas.');
 await M.fala(Q()+'Qual é o <strong>regime</strong> da empresa hoje?');
 const atual=await M.ops(['Simples Nacional','Lucro Presumido','Lucro Real','Não sei']);
 await M.fala(Q()+'Qual foi a <strong>receita bruta</strong> dos últimos 12 meses?');const r=await M.num('Ex.: 1.200.000');
 await M.fala(Q()+'Quanto foi a <strong>folha</strong> dos últimos 12 meses, somando salários, <strong>pró-labore</strong> e encargos?');const f=await M.num('Ex.: 300.000');
 await M.fala(Q()+'Qual é o <strong>ISS</strong> do seu município?');const io=await M.ops(['2%','3%','5%','Não sei']);const iss=io==='Não sei'?.05:parseFloat(io)/100;
 await M.fala(Q()+'Você sabe qual foi o <strong>lucro</strong> da empresa nos últimos 12 meses, antes do imposto de renda?');
 let luc=null,cre=0;
 if(await M.ops(['Sim, sei','Não sei'])==='Sim, sei'){tot=6;await M.fala('Qual foi o <strong>lucro</strong>?');luc=await M.num('Ex.: 150.000');
  await M.fala(Q()+'Quanto a empresa gastou com <strong>aluguel, energia e insumos</strong> nos 12 meses? Esses gastos geram crédito no Lucro Real.');cre=await M.num('Ex.: 100.000')}
 M.passo('Concluído');await M.fala('Pronto! Já fiz as contas.');
 const ir=b=>Math.max(0,b)*.15+Math.max(0,b-240000)*.10,pat=(f/1.28)*.20,issv=r*iss,fr=f/r,an=fr>=.28?'III':'V';
 const S=r<=4800000?r*efet(an==='III'?A3:A5,r):null,base=r*.32,P=ir(base)+base*.09+r*.0365+issv+pat,Rl=luc!==null?ir(luc)+Math.max(0,luc)*.09+Math.max(0,(r-cre)*.0925)+issv+pat:null;
 const L=[['Simples Nacional',S],['Lucro Presumido',P],['Lucro Real',Rl]].filter(x=>x[1]!==null).sort((a,b)=>a[1]-b[1]);
 const mel=L[0][0],at=L.find(x=>x[0]===atual),eco=at&&at[0]!==mel?at[1]-L[0][1]:0,muda=eco>0;
 const titulo=muda?'SUA EMPRESA PODE PAGAR MENOS IMPOSTO!':(at?'SEU REGIME ESTÁ NO CAMINHO CERTO':'DESCOBRIMOS O REGIME MAIS VANTAJOSO');
 const msg=`Olá! Fiz a comparação de regimes no site. Hoje a empresa está no ${atual}. A estimativa apontou o ${mel} como o mais vantajoso${muda?', com economia de '+R(eco)+' por ano':''}. Quero uma análise completa.`;
 setTimeout(()=>M.fim({titulo,sub:'Informe seu nome completo e WhatsApp para ver o resultado.',comemora:muda,
  ctx:{ferramenta:'Melhor regime (Simples x Presumido x Real)',dados:`Regime atual: ${atual} | Receita 12m: ${r} | Folha 12m: ${f} | ISS: ${iss*100}% | Lucro: ${luc===null?'não sabe':luc} | Gastos c/ crédito: ${cre} | Mais vantajoso: ${mel}${muda?' | Economia/ano: '+Math.round(eco):''}`},
  render:()=>`<div class="est"><small>Regime mais vantajoso</small><div class="v"><b>${mel}</b></div>${muda?`<p class="d">Trocando o ${atual} pelo ${mel}, a economia estimada é de <b>${R(eco)} por ano</b>.</p>`:(at?`<p class="d">Pelas contas, o <b>${atual}</b> já é o regime que pesa menos para a sua empresa.</p>`:'')}<ul class="regs">${L.map((x,i)=>`<li class="${i===0?'mel':''}"><span>${x[0]}</span><b>${R(x[1])}/ano</b></li>`).join('')}</ul>${luc===null?'<p class="av">O Lucro Real não entrou na comparação porque o lucro não foi informado.</p>':''}${S===null?'<p class="av">A receita passa de R$ 4,8 milhões, o limite do Simples.</p>':''}${S!==null&&an==='V'?'<p class="av">A folha está abaixo de 28% da receita (Fator R), e por isso o Simples ficou no Anexo V. Chegando a 28%, ele cai para o Anexo III.</p>':''}<p class="av">Estimativa simplificada para empresas de serviços, com INSS patronal no Presumido e no Real. A troca de regime vale a partir de janeiro. O cálculo completo é feito pelo advogado.</p><a class="btn" target="_blank" rel="noopener" href="${ZAP}${encodeURIComponent(msg)}">${typeof ICO!=='undefined'?ICO:''}Falar com o escritório no WhatsApp</a></div>`}),500)}
/* ===== O que minha empresa tem direito ===== */
async function direitos(M){let n=0;const Q=()=>{n++;M.passo('Pergunta '+n);return '<strong>'+n+'.</strong> '};
 await M.fala('Olá! Muitas empresas têm <strong>dinheiro a recuperar</strong> do governo e nem sabem.',200);
 await M.fala('Vou fazer algumas perguntas rápidas para ver o que vale revisar na sua empresa.');
 await M.fala(Q()+'Qual é o <strong>regime</strong> da empresa hoje?');const rg=await M.ops(['Simples Nacional','Lucro Presumido','Lucro Real','Não sei']);
 const ach=[];let icms=false;
 if(rg!=='Simples Nacional'){await M.fala(Q()+'A empresa paga <strong>ICMS ou ISS</strong> e também <strong>PIS e Cofins</strong>?');icms=(await M.ops(['Sim','Não','Não sei']))!=='Não';
  if(icms)ach.push(['Exclusão do ICMS e do ISS da base do PIS e da Cofins','Para empresas fora do Simples, há tese consolidada no STF sobre o ICMS e discussão sobre o ISS. Dá para levantar os valores dos últimos 5 anos.',1])}
 await M.fala(Q()+'Nos últimos 5 anos, a empresa pagou tributo <strong>com erro, em duplicidade</strong> ou sobre receita que não teve?');
 if((await M.ops(['Sim ou acho que sim','Não']))!=='Não')ach.push(['Restituição ou compensação de valores pagos a maior','Tributo pago indevidamente pode ser recuperado em até 5 anos, por pedido administrativo ou ação.',1]);
 let folha=false;if(rg==='Simples Nacional'||rg==='Não sei'){await M.fala(Q()+'A empresa é de <strong>serviços</strong> e tem <strong>folha de salários</strong> relevante?');folha=(await M.ops(['Sim','Não']))==='Sim';
  if(folha)ach.push(['Revisão do Fator R e do anexo do Simples','Com folha relevante, a empresa pode estar no Anexo V quando caberia o III. A revisão alcança meses passados.',1])}
 await M.fala(Q()+'Existe <strong>auto de infração, parcelamento</strong> ou dívida ativa em aberto?');
 if((await M.ops(['Sim','Não']))==='Sim')ach.push(['Defesa administrativa e revisão de parcelamento','Autuações têm prazos curtos de defesa, e parcelamentos podem ser revistos conforme os programas em vigor.',0]);
 if(rg==='Lucro Presumido'||rg==='Lucro Real')ach.push(['Planejamento de regime para o próximo ano','A troca de regime vale a partir de janeiro. Vale comparar com a ferramenta "Melhor opção para minha empresa".',0]);
 M.passo('Concluído');
 if(!ach.length){await M.fala('Pelas suas respostas, <strong>não encontrei uma revisão evidente</strong> agora.');await M.fala('Mas veja qual regime pesa menos para a sua empresa: às vezes a economia está aí! 😉');document.getElementById('resp').innerHTML='<a class="op" href="'+(location.pathname.split('/').pop()||'./')+'" style="text-decoration:none">Ver outras opções</a>';return}
 await M.fala('Pronto! Já tenho o que preciso.');
 const din=ach.some(x=>x[2]);
 const msg='Olá! Fiz o teste "O que minha empresa tem direito?" no site. Regime: '+rg+'. Pontos apontados: '+ach.map(x=>x[0]).join('; ')+'. Quero uma análise.';
 setTimeout(()=>M.fim({titulo:din?'SUA EMPRESA PODE TER DINHEIRO A RECUPERAR!':'ENCONTRAMOS PONTOS PARA REVISAR',sub:'Informe seu nome completo e WhatsApp para ver o resultado.',comemora:din,
  ctx:{ferramenta:'O que minha empresa tem direito? (Tributário)',dados:'Regime: '+rg+' | Achados: '+ach.map(x=>x[0]).join('; ')},
  render:()=>`<div class="est"><small>Pelo que você respondeu, vale analisar</small><ul class="achados">${ach.map(x=>`<li><strong>${x[0]}</strong>${x[1]}</li>`).join('')}</ul><p class="av">Resultado orientativo, sem promessa de resultado. A análise do caso é feita pelo advogado.</p><a class="btn" target="_blank" rel="noopener" href="${ZAP}${encodeURIComponent(msg)}">${typeof ICO!=='undefined'?ICO:''}Falar com o escritório no WhatsApp</a></div>`}),500)}

/* ===== Empresarial: o que minha empresa tem direito ===== */
async function empresarial(M){let n=0;const Q=()=>{n++;M.passo('Pergunta '+n+' de 5');return '<strong>'+n+'.</strong> '};
 await M.fala('Olá! A maioria dos problemas de uma empresa começa em <strong>papéis que ninguém revisou</strong>: contrato social, contratos com clientes e marca.',200);
 await M.fala('Preciso de <strong>5 confirmações</strong> suas para ver o que vale revisar na sua empresa.');
 const ach=[];
 await M.fala(Q()+'A empresa tem <strong>mais de um sócio</strong>?');const soc=(await M.ops(['Sim','Não']))==='Sim';
 await M.fala(Q()+'O <strong>contrato social</strong> foi revisado nos últimos 3 anos?');const cv=(await M.ops(['Sim','Não','Não sei']))!=='Sim';
 if(soc||cv)ach.push([soc?'Acordo de sócios e revisão do contrato social':'Revisão do contrato social',soc?'Regras de decisão, saída e apuração de haveres evitam a maioria das disputas entre sócios.':'Um contrato social desatualizado pode não refletir a atividade, o capital e as regras de hoje.',0]);
 await M.fala(Q()+'Há contratos com clientes ou fornecedores <strong>sem assinatura</strong> ou feitos só por mensagem?');
 if((await M.ops(['Sim','Não']))==='Sim')ach.push(['Padronização de contratos','Modelos próprios de contrato reduzem a inadimplência e a discussão sobre o que foi combinado.',0]);
 await M.fala(Q()+'Existem <strong>valores a receber atrasados</strong> há mais de 90 dias?');
 if((await M.ops(['Sim','Não']))==='Sim')ach.push(['Recuperação de crédito','Notificação, protesto e ação de cobrança: do acordo à execução, para o dinheiro voltar ao caixa.',1]);
 await M.fala(Q()+'A <strong>marca</strong> da empresa está registrada no INPI?');
 if((await M.ops(['Sim','Não','Não sei']))!=='Sim')ach.push(['Registro de marca','Sem registro, outra empresa pode registrar o nome e impedir você de usá-lo.',0]);
 M.passo('Concluído');
 if(!ach.length){await M.fala('Parabéns! Pelas suas respostas, a estrutura da sua empresa <strong>está bem organizada</strong>. 👏');await M.fala('Se surgir uma dúvida sobre contratos, sócios ou cobrança, fale com o escritório.');document.getElementById('resp').innerHTML='<a class="op" href="'+(location.pathname.split('/').pop()||'./')+'" style="text-decoration:none">Ver outras opções</a>';return}
 await M.fala('Pronto! Já tenho o que preciso.');
 const din=ach.some(x=>x[2]);
 const msg='Olá! Fiz o teste "O que minha empresa tem direito?" (Empresarial) no site. Pontos apontados: '+ach.map(x=>x[0]).join('; ')+'. Quero uma análise.';
 setTimeout(()=>M.fim({titulo:din?'SUA EMPRESA PODE RECUPERAR DINHEIRO!':'ENCONTRAMOS PONTOS PARA PROTEGER SUA EMPRESA!',sub:'Informe seu nome completo e WhatsApp para ver o resultado.',comemora:true,
  ctx:{area:'empresarial',ferramenta:'O que minha empresa tem direito? (Empresarial)',dados:'Mais de um sócio: '+(soc?'Sim':'Não')+' | Achados: '+ach.map(x=>x[0]).join('; ')},
  render:()=>`<div class="est"><small>Pelo que você respondeu, vale analisar</small><ul class="achados">${ach.map(x=>`<li><strong>${x[0]}</strong>${x[1]}</li>`).join('')}</ul><p class="av">Resultado orientativo, sem promessa de resultado. A análise do caso é feita pelo advogado.</p><a class="btn" target="_blank" rel="noopener" href="${ZAP}${encodeURIComponent(msg)}">${typeof ICO!=='undefined'?ICO:''}Falar com o escritório no WhatsApp</a></div>`}),500)}

/* ===== Trabalhista: diagnóstico da empresa ===== */
async function trabalhista(M){let n=0;const Q=()=>{n++;M.passo('Pergunta '+n);return '<strong>'+n+'.</strong> '};
 await M.fala('Olá! Vamos fazer o <strong>diagnóstico trabalhista</strong> da sua empresa.',200);
 await M.fala('A maior parte das ações contra empresas nasce de <strong>rotinas simples que faltaram</strong>: hora extra, escala, intervalo e rescisão. São perguntas rápidas, escolha a opção mais próxima.');
 const ach=[],R={};const add=(t,d)=>ach.push([t,d]);
 await M.fala(Q()+'Quantos <strong>funcionários</strong> a empresa tem?');R.func=await M.ops(['1 a 5','6 a 20','21 a 50','Mais de 50']);
 await M.fala(Q()+'Qual é a <strong>escala</strong> da maioria dos funcionários?');R.escala=await M.ops(['5x2 (segunda a sexta)','6x1','12x36','Outra ou varia']);
 if(R.escala==='12x36'){await M.fala('A escala 12x36 está prevista em <strong>acordo escrito</strong> com o funcionário ou na convenção coletiva?');R.e12=await M.ops(['Sim, por escrito','Não ou não sei']);if(R.e12!=='Sim, por escrito')add('Escala 12x36 sem acordo escrito','A 12x36 só vale com acordo individual escrito ou norma coletiva (CLT, art. 59-A). Sem isso, as horas além da 8ª podem virar hora extra.')}
 if(R.escala.startsWith('5x2')){await M.fala('Na 5x2, as horas do <strong>sábado</strong> são compensadas durante a semana?');R.e52=await M.ops(['Sim, com acordo escrito','Sim, sem nada escrito','Não, a jornada é de até 8h por dia']);if(R.e52==='Sim, sem nada escrito')add('Compensação do sábado sem acordo','Estender a jornada de segunda a sexta para folgar no sábado exige acordo de compensação. Sem ele, o que passa de 8h por dia pode ser cobrado como hora extra.')}
 if(R.escala==='6x1'){await M.fala('Na 6x1, a folga semanal cai <strong>no domingo</strong> pelo menos uma vez a cada 3 semanas (comércio) ou a cada 7 semanas (demais atividades)?');R.e61=await M.ops(['Sim','Não ou não sei']);if(R.e61!=='Sim')add('Repouso semanal na escala 6x1','O descanso semanal deve coincidir com o domingo de tempos em tempos, conforme a atividade e a convenção. Falhas aqui geram pagamento em dobro.')}
 if(R.escala==='Outra ou varia')add('Revisão da escala de trabalho','Escalas que variam precisam respeitar o limite de 44h semanais, o descanso de 11h entre jornadas e a convenção coletiva da categoria.');
 await M.fala(Q()+'Como a empresa <strong>controla a jornada</strong>?');R.ponto=await M.ops(['Ponto eletrônico ou aplicativo','Folha de ponto manual','Não há controle']);
 if(R.ponto==='Não há controle'&&R.func!=='1 a 5'&&R.func!=='6 a 20')add('Controle de jornada obrigatório','Empresas com mais de 20 funcionários são obrigadas a registrar o ponto. Sem registro, vale a jornada que o empregado alegar.');
 else if(R.ponto==='Não há controle')add('Risco de hora extra sem prova','Mesmo sem obrigação legal, a falta de registro deixa a empresa sem defesa quando o empregado alega hora extra.');
 else if(R.ponto==='Folha de ponto manual')add('Ponto "britânico"','Folha de ponto com horários sempre iguais costuma ser desconsiderada pela Justiça. Vale conferir como é preenchida.');
 await M.fala(Q()+'Como a <strong>hora extra</strong> é paga hoje?');R.he=await M.ops(['Em folha, com adicional de 50% ou mais','Banco de horas','Paga "por fora"','Não é paga ou não sei']);
 if(R.he==='Banco de horas'){await M.fala('O banco de horas está <strong>formalizado</strong>?');R.bh=await M.ops(['Acordo escrito ou convenção coletiva','Informal']);if(R.bh==='Informal')add('Banco de horas informal','Banco de horas só vale com acordo escrito (compensação em até 6 meses) ou norma coletiva (até 1 ano). Sem isso, as horas viram extra com adicional.')}
 if(R.he==='Paga "por fora"')add('Hora extra paga "por fora"','O valor fora da folha não reflete em FGTS, INSS, férias e 13º, e pode ser cobrado de novo com todos os reflexos.');
 if(R.he==='Não é paga ou não sei')add('Hora extra não paga','Cada hora além da jornada deve ser paga com adicional mínimo de 50%, com reflexos. É o pedido mais comum nas ações trabalhistas.');
 await M.fala(Q()+'Os funcionários têm <strong>intervalo de almoço</strong> de pelo menos 1 hora (jornada acima de 6h)?');R.int=await M.ops(['Sim, 1 hora completa','Menos de 1 hora','Não têm intervalo']);
 if(R.int!=='Sim, 1 hora completa')add('Intervalo de almoço reduzido','O tempo de intervalo suprimido deve ser pago com adicional de 50% (CLT, art. 71). Redução só com norma coletiva.');
 await M.fala(Q()+'Há trabalho em <strong>domingos ou feriados</strong>?');R.dom=await M.ops(['Não','Sim, com folga compensatória ou pago em dobro','Sim, sem compensação']);
 if(R.dom==='Sim, sem compensação')add('Domingos e feriados sem compensação','Trabalho em domingo ou feriado sem folga compensatória deve ser pago em dobro.');
 await M.fala(Q()+'Há funcionários expostos a <strong>ruído, produtos químicos, calor, eletricidade ou inflamáveis</strong>?');R.ins=await M.ops(['Não','Sim, e o adicional é pago','Sim, mas não é pago ou não sei']);
 if(R.ins==='Sim, mas não é pago ou não sei')add('Insalubridade e periculosidade','Exposição a agentes nocivos gera adicional e exige laudo técnico e exames médicos em dia. É um risco alto em fiscalização e em ação.');
 await M.fala(Q()+'As <strong>rescisões</strong> são conferidas por alguém antes do pagamento?');
 if((await M.ops(['Sim','Não']))==='Não')add('Conferência de rescisões','Erro de cálculo e atraso no prazo de 10 dias geram multa e ação. Uma rotina de checagem resolve.');
 await M.fala(Q()+'Existem <strong>prestadores de serviço ou MEI</strong> que trabalham todo dia na empresa?');
 if((await M.ops(['Sim','Não']))==='Sim')add('Risco de reconhecimento de vínculo','Prestador com horário, subordinação e pessoalidade pode ser reconhecido como empregado, com todos os encargos.');
 await M.fala(Q()+'A empresa tem <strong>processos trabalhistas</strong> em andamento?');
 if((await M.ops(['Sim','Não']))==='Sim')add('Defesa e estratégia de acordo','Avaliar o risco e o custo de cada processo define quando defender e quando fazer acordo.');
 M.passo('Concluído');
 if(!ach.length){await M.fala('Parabéns! Pelas suas respostas, a rotina trabalhista da sua empresa <strong>está bem cuidada</strong>. 👏');await M.fala('Se surgir uma dúvida sobre funcionários, escala ou rescisões, fale com o escritório.');document.getElementById('resp').innerHTML='<a class="op" href="'+(location.pathname.split('/').pop()||'./')+'" style="text-decoration:none">Ver outras opções</a>';return}
 await M.fala('Pronto! Seu diagnóstico está pronto.');
 const NM={func:'Funcionários',escala:'Escala',e12:'Acordo 12x36',e52:'Compensação do sábado',e61:'Folga no domingo',ponto:'Ponto',he:'Hora extra',bh:'Banco de horas',int:'Intervalo',dom:'Domingos/feriados',ins:'Insalubridade/periculosidade'};const resumo=Object.entries(R).map(([k,v])=>(NM[k]||k)+': '+v).join(' | ');
 const msg='Olá! Fiz o diagnóstico trabalhista da minha empresa no site. Pontos apontados: '+ach.map(x=>x[0]).join('; ')+'. Quero uma análise.';
 setTimeout(()=>M.fim({titulo:'SEU DIAGNÓSTICO ESTÁ PRONTO!',sub:'Informe seu nome completo e WhatsApp para ver o resultado.',comemora:true,
  ctx:{area:'trabalhista',ferramenta:'Diagnóstico da minha empresa (Trabalhista)',dados:resumo+' | Achados: '+ach.map(x=>x[0]).join('; ')},
  render:()=>`<div class="est"><small>Diagnóstico trabalhista · ${ach.length} ${ach.length>1?'pontos':'ponto'} de atenção</small><ul class="achados">${ach.map(x=>`<li><strong>${x[0]}</strong>${x[1]}</li>`).join('')}</ul><p class="av">Resultado orientativo, sem promessa de resultado. Regras da convenção coletiva da sua categoria podem mudar a análise, que é feita pelo advogado.</p><a class="btn" target="_blank" rel="noopener" href="${ZAP}${encodeURIComponent(msg)}">${typeof ICO!=='undefined'?ICO:''}Falar com o escritório no WhatsApp</a></div>`}),500)}

/* ===== Trabalhista PF: saí da empresa, quanto devo receber? ===== */
async function rescisao(M){let n=0;const Q=()=>{n++;M.passo('Pergunta '+n);return '<strong>'+n+'.</strong> '};
 await M.fala('Olá! Vamos calcular <strong>quanto você deve receber</strong> ao sair da empresa.',200);
 await M.fala('O valor muda bastante conforme o <strong>tipo de saída</strong>. São perguntas rápidas.');
 await M.fala(Q()+'Como foi a sua saída?');
 const T=await M.ops(['Fui demitido sem justa causa','Pedi demissão','Acordo com a empresa','Fui demitido por justa causa','Fim do contrato de experiência','A empresa descumpriu o contrato (rescisão indireta)']);
 const tipo=T.startsWith('Fui demitido sem')?'sjc':T.startsWith('Pedi')?'ped':T.startsWith('Acordo')?'aco':T.includes('justa causa')?'jc':T.startsWith('Fim')?'exp':'ind';
 await M.fala(Q()+'Qual era o seu <strong>último salário</strong> bruto?');const sal=await M.num('Ex.: 2.500');
 await M.fala(Q()+'Quantos <strong>meses</strong> você trabalhou na empresa, ao todo?');const mes=await M.num('Ex.: 30 (2 anos e meio)');
 await M.fala(Q()+'Quantos <strong>dias</strong> você trabalhou no mês da saída?');const dias=Math.min(31,await M.num('Ex.: 15'));
 await M.fala(Q()+'Você tem <strong>férias vencidas</strong>, de um ano completo, que ainda não tirou?');const fv=(await M.ops(['Sim','Não']))==='Sim';
 let avisoInd=false,desconta=false;
 if(tipo==='sjc'||tipo==='ind'){if(tipo==='sjc'){await M.fala(Q()+'O <strong>aviso prévio</strong> foi trabalhado ou a empresa pagou sem você trabalhar?');avisoInd=(await M.ops(['Pago sem trabalhar (indenizado)','Trabalhei o aviso']))!=='Trabalhei o aviso'}else avisoInd=true}
 if(tipo==='aco')avisoInd=true;
 if(tipo==='ped'){await M.fala(Q()+'Você <strong>cumpriu o aviso prévio</strong> de 30 dias?');desconta=(await M.ops(['Sim, cumpri','Não cumpri']))==='Não cumpri'}
 M.passo('Concluído');await M.fala('Pronto! Já fiz as contas.');
 const d=sal/30,avDias=30+3*Math.min(20,Math.floor(mes/12));
 const proj=avisoInd?Math.round(avDias/30):0,mp=Math.min(12,(mes%12)+proj);
 const V=[];const add=(t,v)=>{if(v>0.5)V.push([t,v])};
 add('Saldo de salário ('+dias+' dias)',d*dias);
 if(avisoInd)add(tipo==='aco'?'Aviso prévio indenizado (metade, '+Math.round(avDias/2)+' dias)':'Aviso prévio indenizado ('+avDias+' dias)',tipo==='aco'?d*avDias/2:d*avDias);
 if(tipo!=='jc'){add('13º salário proporcional ('+mp+'/12)',sal*mp/12);add('Férias proporcionais + 1/3 ('+mp+'/12)',sal*mp/12*4/3)}
 if(fv)add('Férias vencidas + 1/3',sal*4/3);
 const bruto=V.reduce((a,x)=>a+x[1],0),desc=desconta?sal:0,tot=Math.max(0,bruto-desc);
 const fgts=sal*.08*mes*13/12,multa=tipo==='sjc'||tipo==='ind'?fgts*.4:tipo==='aco'?fgts*.2:0;
 const saque=tipo==='sjc'||tipo==='ind'||tipo==='exp'?fgts:tipo==='aco'?fgts*.8:0;
 const seguro=tipo==='sjc'||tipo==='ind';
 const nome={sjc:'demissão sem justa causa',ped:'pedido de demissão',aco:'acordo com a empresa',jc:'demissão por justa causa',exp:'fim do contrato de experiência',ind:'rescisão indireta'}[tipo];
 const msg=`Olá! Fiz a simulação "Saí da empresa, quanto devo receber?" no site. Tipo de saída: ${nome}. Salário: ${R(sal)}. Tempo: ${mes} meses. Quero conferir meus valores.`;
 setTimeout(()=>M.fim({titulo:'SEU CÁLCULO ESTÁ PRONTO!',sub:'Informe seu nome completo e WhatsApp para ver quanto você deve receber.',comemora:tot+multa+saque>0,
  ctx:{area:'trabalhista_pf',ferramenta:'Saí da empresa, quanto devo receber?',dados:`Tipo: ${nome} | Salário: ${sal} | Meses: ${mes} | Dias no mês: ${dias} | Férias vencidas: ${fv?'Sim':'Não'} | Aviso indenizado: ${avisoInd?'Sim':'Não'}${tipo==='ped'?' | Cumpriu aviso: '+(desconta?'Não':'Sim'):''} | Total verbas: ${Math.round(tot)} | Multa FGTS: ${Math.round(multa)}`},
  render:()=>`<div class="est"><small>${nome}</small><p class="d" style="margin-top:12px">Você deve receber da empresa cerca de</p><div class="v"><b>${R(tot)}</b></div><ul class="regs">${V.map(x=>`<li><span>${x[0]}</span><b>${R(x[1])}</b></li>`).join('')}${desc?`<li><span>Desconto do aviso não cumprido</span><b>− ${R(desc)}</b></li>`:''}${multa?`<li class="mel"><span>Multa de ${tipo==='aco'?'20':'40'}% do FGTS</span><b>${R(multa)}</b></li>`:''}</ul>${saque?`<p class="d">Você também pode <b>sacar o FGTS</b> depositado${tipo==='aco'?' (até 80%)':''}: cerca de <b>${R(saque)}</b>.</p>`:'<p class="av">Neste tipo de saída, o FGTS fica na conta e não pode ser sacado agora.</p>'}${seguro?'<p class="d">Você pode ter direito ao <b>seguro-desemprego</b>, conforme o tempo de trabalho.</p>':''}${tipo==='jc'?'<p class="av">Na justa causa, a lei garante só o saldo de salário e as férias vencidas. Se a justa causa foi injusta, ela pode ser revertida na Justiça, e aí todos os valores da demissão sem justa causa passam a ser devidos.</p>':''}<p class="av">Valores brutos e aproximados, antes dos descontos de INSS e imposto de renda. O FGTS é estimado a partir do salário atual. Horas extras, adicionais e diferenças não pagas podem aumentar o valor. O prazo para a empresa pagar é de 10 dias após a saída.</p><a class="btn" target="_blank" rel="noopener" href="${ZAP}${encodeURIComponent(msg)}">${typeof ICO!=='undefined'?ICO:''}Conferir meus valores com o advogado</a></div>`}),500)}

/* ===== Trabalhista PF: tenho direito? (direitos que costumam não ser pagos) ===== */
async function direitosPF(M){let n=0;const Q=()=>{n++;M.passo('Pergunta '+n);return '<strong>'+n+'.</strong> '};
 const sair=async h=>{await M.fala(h);M.passo('Concluído');document.getElementById('resp').innerHTML='<a class="op" href="'+(location.pathname.split('/').pop()||'./')+'" style="text-decoration:none">Ver outras opções</a>'};
 await M.fala('Olá! Muita gente trabalha anos <strong>sem receber direitos</strong> que nem sabia que tinha.',200);
 await M.fala('Vou fazer perguntas rápidas sobre o seu trabalho para ver o que você pode ter a receber.');
 const ach=[],R={};const add=(t,d)=>ach.push([t,d]);
 await M.fala(Q()+'Você ainda trabalha na empresa?');R.sit=await M.ops(['Ainda trabalho','Saí há menos de 2 anos','Saí há mais de 2 anos']);
 if(R.sit==='Saí há mais de 2 anos')return sair('Nesse caso, infelizmente o <strong>prazo para cobrar na Justiça já passou</strong>: a ação precisa ser proposta em até 2 anos depois da saída. Se você trabalhou em outro lugar depois, refaça o teste pensando nesse emprego. 😉');
 await M.fala(Q()+'Como você era contratado?');R.cart=await M.ops(['Com carteira assinada','Sem carteira assinada','Como MEI ou PJ']);
 if(R.cart==='Sem carteira assinada')add('Reconhecimento do vínculo de emprego','Quem trabalha com horário, salário e ordens de um patrão é empregado, mesmo sem carteira. Dá para cobrar carteira assinada, FGTS, férias, 13º e INSS do período.');
 if(R.cart==='Como MEI ou PJ')add('Vínculo disfarçado de MEI ou PJ','Se você cumpria horário, recebia ordens e não podia mandar outra pessoa no seu lugar, pode ser empregado de verdade, com todos os direitos da carteira.');
 await M.fala(Q()+'Em que tipo de trabalho você está ou estava?');R.tipo=await M.ops(['Doméstica(o), em casa de família','Limpeza ou faxina em empresa','Saúde (hospital, clínica, posto)','Motorista ou entregador','Comércio, indústria ou escritório','Outro']);
 if(R.tipo.startsWith('Doméstica')){await M.fala('Você recebia <strong>FGTS, férias com 1/3, 13º</strong> e hora extra quando passava de 8 horas por dia?');R.dom=await M.ops(['Sim, tudo','Só uma parte','Não recebia']);
  if(R.dom!=='Sim, tudo')add('Direitos da empregada doméstica','Desde 2015, quem trabalha em casa de família tem direito a FGTS, férias com 1/3, 13º, hora extra acima de 8h por dia, adicional noturno e seguro-desemprego. Os valores não pagos podem ser cobrados.')}
 if(R.tipo.startsWith('Limpeza')){await M.fala('Você limpava <strong>banheiros de uso público ou de muita circulação</strong>, como em shopping, rodoviária, escola, hospital ou empresa com muitas pessoas?');R.ban=await M.ops(['Sim','Não']);
  if(R.ban==='Sim')add('Insalubridade em grau máximo (40%)','A Justiça do Trabalho reconhece que limpar banheiros de uso público ou de grande circulação e recolher o seu lixo dá direito ao adicional de insalubridade em grau máximo, de 40% do salário mínimo por mês (Súmula 448 do TST).')}
 if(R.tipo.startsWith('Saúde')){await M.fala('Você tinha <strong>contato com pacientes</strong> ou com material deles (sangue, secreções, roupas, lixo hospitalar)?');R.sau=await M.ops(['Sim, e recebia insalubridade','Sim, mas não recebia','Não']);
  if(R.sau==='Sim, mas não recebia')add('Insalubridade na área da saúde','Contato com pacientes ou material contaminado dá direito ao adicional de insalubridade, que pode chegar a 40% do salário mínimo em áreas de isolamento.')}
 if(R.tipo.startsWith('Motorista')){await M.fala('Você ficava <strong>esperando carga, descarga ou fiscalização</strong> por horas, além da jornada?');R.mot=await M.ops(['Sim','Não']);
  if(R.mot==='Sim')add('Tempo de espera e jornada do motorista','O motorista empregado tem jornada controlada, e o tempo de espera deve ser pago. Horas além da jornada viram hora extra.')}
 await M.fala(Q()+'Você trabalhava <strong>mais de 8 horas por dia</strong> ou mais de 44 horas por semana?');R.he=await M.ops(['Sim, e não recebia tudo','Sim, e recebia as horas extras','Não']);
 if(R.he==='Sim, e não recebia tudo')add('Horas extras não pagas','Cada hora além da jornada vale pelo menos 50% a mais, com reflexos em férias, 13º e FGTS. É o direito mais cobrado na Justiça do Trabalho.');
 await M.fala(Q()+'Você tinha <strong>1 hora de almoço</strong> completa?');R.int=await M.ops(['Sim','Menos de 1 hora','Não tinha intervalo']);
 if(R.int!=='Sim')add('Intervalo de almoço cortado','O tempo de almoço que a empresa não concedeu deve ser pago com adicional de 50%.');
 await M.fala(Q()+'Você ficava de <strong>sobreaviso</strong>, com o celular ligado, esperando ser chamado fora do horário?');R.sob=await M.ops(['Sim','Não']);
 if(R.sob==='Sim')add('Horas de sobreaviso','Ficar à disposição da empresa fora do horário, esperando chamado pelo celular, dá direito a receber 1/3 da hora normal por todo o tempo de espera (Súmula 428 do TST). Se for chamado, as horas trabalhadas são extras.');
 await M.fala(Q()+'Você trabalhava <strong>à noite</strong>, entre 22h e 5h?');R.not=await M.ops(['Sim, e recebia adicional noturno','Sim, mas não recebia','Não']);
 if(R.not==='Sim, mas não recebia')add('Adicional noturno','Quem trabalha entre 22h e 5h recebe pelo menos 20% a mais, e a hora noturna é contada como 52 minutos e meio.');
 await M.fala(Q()+'Você trabalhava exposto a <strong>barulho alto, produtos químicos, calor, eletricidade ou inflamáveis</strong>?');R.ins=await M.ops(['Sim, e recebia adicional','Sim, mas não recebia','Não']);
 if(R.ins==='Sim, mas não recebia')add('Insalubridade ou periculosidade','Exposição a agentes nocivos dá direito a adicional de insalubridade (10% a 40% do salário mínimo) ou de periculosidade (30% do salário). Também conta para a aposentadoria especial.');
 await M.fala(Q()+'Você fazia <strong>outra função</strong> além da sua, ou ganhava menos que um colega na mesma função?');R.fun=await M.ops(['Sim','Não']);
 if(R.fun==='Sim')add('Desvio de função ou diferença salarial','Quem faz o trabalho de outro cargo, ou a mesma função de um colega que ganha mais, pode cobrar as diferenças de salário.');
 await M.fala(Q()+'Você passou por <strong>humilhação, cobrança abusiva ou constrangimento</strong> no trabalho?');R.ass=await M.ops(['Sim','Não']);
 if(R.ass==='Sim')add('Indenização por dano moral','Humilhação, xingamentos, metas abusivas e constrangimento no trabalho geram direito a indenização.');
 M.passo('Concluído');
 if(!ach.length)return sair('Pelas suas respostas, <strong>não encontrei direitos em atraso</strong>. 👏 Se você saiu da empresa, veja quanto deve receber em "Saí da empresa, quanto devo receber?".');
 await M.fala('Pronto! Já tenho o que preciso.');
 const NM={sit:'Situação',cart:'Contratação',tipo:'Trabalho',dom:'Doméstica: direitos pagos',ban:'Limpeza de banheiros públicos',sau:'Contato com pacientes',mot:'Tempo de espera',he:'Horas extras',int:'Intervalo',sob:'Sobreaviso',not:'Noturno',ins:'Insalubridade/periculosidade',fun:'Desvio de função',ass:'Assédio'};
 const msg='Olá! Fiz o teste "Quais são meus direitos?" (Trabalhista) no site. Pontos apontados: '+ach.map(x=>x[0]).join('; ')+'. Quero saber quanto posso receber.';
 setTimeout(()=>M.fim({titulo:'VOCÊ PODE TER DIREITOS A RECEBER!',sub:'Informe seu nome completo e WhatsApp para ver o resultado.',comemora:true,
  ctx:{area:'trabalhista_pf',ferramenta:'Quais são meus direitos? (Trabalhista)',dados:Object.entries(R).map(([k,v])=>(NM[k]||k)+': '+v).join(' | ')+' | Achados: '+ach.map(x=>x[0]).join('; ')},
  render:()=>`<div class="est"><small>Você pode ter direito a</small><ul class="achados">${ach.map(x=>`<li><strong>${x[0]}</strong>${x[1]}</li>`).join('')}</ul><p class="av">${R.sit==='Saí há menos de 2 anos'?'Atenção ao prazo: a ação deve ser proposta em até 2 anos depois da saída, e alcança os últimos 5 anos de trabalho. ':'Dá para cobrar os últimos 5 anos de trabalho. '}Resultado orientativo, sem promessa de resultado. O valor é calculado pelo advogado.</p><a class="btn" target="_blank" rel="noopener" href="${ZAP}${encodeURIComponent(msg)}">${typeof ICO!=='undefined'?ICO:''}Quero saber quanto posso receber</a></div>`}),500)}

/* ===== Servidor: me aposentei, quais meus direitos? ===== */
const LP_CID=['Viçosa do Ceará','Frecheirinha','Santana do Acaraú','Forquilha','Graça','Pacujá'],ATS_CID=['Mucambo'];
async function aposentado(M){let n=0;const Q=()=>{n++;M.passo('Pergunta '+n);return '<strong>'+n+'.</strong> '};
 const sair=async h=>{await M.fala(h);M.passo('Concluído');document.getElementById('resp').innerHTML='<a class="op" href="'+(location.pathname.split('/').pop()||'./')+'" style="text-decoration:none">Ver outras opções</a>'};
 await M.fala('Olá! Muitos servidores se aposentam e <strong>deixam dinheiro para trás</strong>: licença-prêmio, férias e adicionais que nunca foram pagos.',200);
 await M.fala('Vou fazer perguntas rápidas para ver o que você pode ter a receber.');
 const ach=[],R={};const add=(t,d)=>ach.push([t,d]);
 await M.fala(Q()+'Você já se aposentou?');R.apo=await M.ops(['Sim, há menos de 5 anos','Sim, há mais de 5 anos','Estou perto de me aposentar']);
 await M.fala(Q()+'Como você entrou no serviço público?');R.vin=await M.ops(['Concursado (efetivo)','Temporário ou contratado, sem concurso','Cargo comissionado']);
 await M.fala(Q()+'Para quem você trabalhou?');R.ente=await M.ops(['Prefeitura (município)','Governo do Estado do Ceará','Governo Federal']);
 let cid='';if(R.ente.startsWith('Prefeitura')){await M.fala(Q()+'De qual <strong>município</strong>?');cid=await M.ops(['Viçosa do Ceará','Frecheirinha','Santana do Acaraú','Forquilha','Graça','Pacujá','Mucambo','Sobral','Outro município']);R.cid=cid}
 const outro=cid==='Sobral'||cid==='Outro município'||!R.ente.startsWith('Prefeitura');
 if(R.vin.startsWith('Temporário')){await M.fala(Q()+'Seus contratos foram <strong>renovados</strong> e você trabalhou como temporário por mais de 1 ano?');R.tmp=await M.ops(['Sim','Não']);
  if(R.tmp==='Sim')add('FGTS do período como temporário','Contratos temporários renovados por anos seguidos costumam ser considerados irregulares. Nesse caso, a Justiça reconhece o direito ao depósito do FGTS de todo o período trabalhado.')}
 if(R.vin.startsWith('Concursado')){
  await M.fala(Q()+'Você tirou todas as suas <strong>licenças-prêmio</strong> enquanto trabalhava?');R.lp=await M.ops(['Tirei todas','Não tirei, ou tirei só algumas','Não sei']);
  if(R.lp!=='Tirei todas'){if(LP_CID.includes(cid))add('Licença-prêmio em dinheiro',`Em ${cid}, o servidor concursado tem direito à licença-prêmio. A que não foi tirada pode ser paga em dinheiro na aposentadoria: o Supremo garante a conversão para que o ente não fique com um direito do servidor (Tema 635 do STF).`);
   else if(outro)add('Licença-prêmio: depende da lei do seu ente','Nem todo município ou ente prevê licença-prêmio. Onde a lei prevê, a que não foi tirada pode ser paga em dinheiro na aposentadoria (Tema 635 do STF). É preciso analisar a lei do seu caso.')}
  await M.fala(Q()+'Ficaram <strong>férias sem tirar</strong> quando você se aposentou?');R.fer=await M.ops(['Sim','Não','Não sei']);
  if(R.fer!=='Não')add('Férias não tiradas em dinheiro','Férias que o servidor não tirou até a aposentadoria devem ser pagas em dinheiro, com o terço constitucional (Tema 635 do STF).');
  await M.fala(Q()+'Você recebia <strong>anuênio ou quinquênio</strong> (adicional por tempo de serviço) no contracheque?');R.ats=await M.ops(['Sim, recebia','Não recebia','Não sei']);
  if(R.ats!=='Sim, recebia'){if(ATS_CID.includes(cid))add('Anuênio ou quinquênio não pago',`Em ${cid}, a lei prevê adicional por tempo de serviço para o servidor efetivo. Se não foi pago, dá para cobrar as parcelas atrasadas e a inclusão na aposentadoria.`);
   else add('Adicional por tempo de serviço','Muitas leis municipais preveem anuênio ou quinquênio, e alguns lugares já pagam. Se a lei do seu município prevê e você não recebeu, dá para cobrar os atrasados.')}
 }
 if(R.vin.startsWith('Cargo comissionado'))add('Direitos do comissionado','O comissionado não tem FGTS, mas tem direito a férias com 1/3 e 13º. Se não recebeu, os valores podem ser cobrados.');
 M.passo('Concluído');
 if(!ach.length)return sair('Pelas suas respostas, <strong>não encontrei valores em atraso</strong>. 👏 Se tiver dúvida sobre o seu contracheque ou a sua aposentadoria, fale com o escritório.');
 if(outro)add('Análise da lei do seu '+(R.ente.startsWith('Prefeitura')?'município':'ente'),'Os direitos do servidor mudam de lugar para lugar. Para o seu caso, o Dr. Samuel analisa a lei e o seu contracheque numa conversa.');
 await M.fala('Pronto! Já tenho o que preciso.');
 const NM={apo:'Aposentadoria',vin:'Vínculo',ente:'Ente',cid:'Município',tmp:'Temporário renovado',lp:'Licença-prêmio',fer:'Férias não tiradas',ats:'Anuênio/quinquênio'};
 const msg='Olá! Fiz o teste "Me aposentei, quais meus direitos?" no site. '+(cid?'Município: '+cid+'. ':'')+'Pontos apontados: '+ach.map(x=>x[0]).join('; ')+'. Quero agendar uma análise.';
 setTimeout(()=>M.fim({titulo:'VOCÊ PODE TER VALORES A RECEBER!',sub:'Informe seu nome completo e WhatsApp para ver o resultado.',comemora:true,
  ctx:{area:'servidor',ferramenta:'Me aposentei, quais meus direitos?',dados:Object.entries(R).map(([k,v])=>(NM[k]||k)+': '+v).join(' | ')+' | Achados: '+ach.map(x=>x[0]).join('; ')},
  render:()=>`<div class="est"><small>Você pode ter direito a</small><ul class="achados">${ach.map(x=>`<li><strong>${x[0]}</strong>${x[1]}</li>`).join('')}</ul><p class="av">${R.apo==='Sim, há mais de 5 anos'?'Atenção: em regra, o prazo para cobrar é de 5 anos a partir da aposentadoria. Vale analisar logo se ainda há o que cobrar. ':R.apo==='Sim, há menos de 5 anos'?'O prazo para cobrar é de 5 anos a partir da aposentadoria. ':''}Resultado orientativo, sem promessa de resultado. A análise depende da lei do seu ente e é feita pelo advogado.</p><a class="btn" target="_blank" rel="noopener" href="${ZAP}${encodeURIComponent(msg)}">${typeof ICO!=='undefined'?ICO:''}Agendar análise com o Dr. Samuel</a></div>`}),500)}

/* ===== Servidor: o que eu tenho direito? ===== */
async function servidorDir(M){let n=0;const Q=()=>{n++;M.passo('Pergunta '+n);return '<strong>'+n+'.</strong> '};
 const sair=async h=>{await M.fala(h);M.passo('Concluído');document.getElementById('resp').innerHTML='<a class="op" href="'+(location.pathname.split('/').pop()||'./')+'" style="text-decoration:none">Ver outras opções</a>'};
 await M.fala('Olá! Muitos servidores <strong>deixam de receber</strong> adicionais, progressões e diferenças que a lei garante.',200);
 await M.fala('Vou fazer perguntas rápidas sobre o seu vínculo para ver o que pode caber no seu caso.');
 const ach=[],R={};const add=(t,d)=>ach.push([t,d]);
 await M.fala(Q()+'Para quem você trabalha?');R.ente=await M.ops(['Prefeitura (município)','Governo do Estado','Governo Federal']);
 await M.fala(Q()+'Qual é o seu vínculo?');R.vin=await M.ops(['Concursado (efetivo)','Temporário ou contratado','Cargo comissionado']);
 if(R.vin.startsWith('Temporário')){await M.fala(Q()+'Seus contratos foram <strong>renovados</strong> e você trabalha como temporário há mais de 1 ano?');R.tmp=await M.ops(['Sim','Não']);
  if(R.tmp==='Sim')add('Direitos do contratado temporário','Contratos renovados por anos seguidos costumam ser irregulares. Nesse caso, a Justiça reconhece o direito ao FGTS de todo o período.')}
 if(R.vin.startsWith('Cargo comissionado')){await M.fala(Q()+'Você recebe ou recebeu <strong>férias com 1/3 e 13º</strong>?');R.com=await M.ops(['Sim, recebo','Não recebo, ou fui exonerado sem receber']);
  if(R.com!=='Sim, recebo')add('Férias e 13º do comissionado','O comissionado tem direito a férias com 1/3 e 13º, inclusive proporcionais quando é exonerado.')}
 if(R.vin.startsWith('Concursado')){
  await M.fala(Q()+'Você recebe todos os <strong>adicionais do estatuto</strong>: tempo de serviço (anuênio ou quinquênio), titulação e progressões?');R.adi=await M.ops(['Sim, recebo todos','Não, ou não sei']);
  if(R.adi!=='Sim, recebo todos')add('Adicionais e progressões não pagos','Adicionais e progressões previstos no estatuto podem ser cobrados, com os atrasados dos últimos 5 anos.');
  await M.fala(Q()+'Você trabalha exposto a <strong>agentes nocivos</strong> (hospital, posto de saúde, limpeza, coleta de lixo) sem receber insalubridade?');R.ins=await M.ops(['Sim, sem receber','Recebo insalubridade','Não']);
  if(R.ins==='Sim, sem receber')add('Adicional de insalubridade','Onde a lei do ente prevê, o servidor exposto a agentes nocivos tem direito ao adicional, com os atrasados.');
  await M.fala(Q()+'Você tem <strong>licenças-prêmio</strong> que ainda não tirou?');R.lp=await M.ops(['Sim','Não','Não sei']);
  if(R.lp!=='Não')add('Licença-prêmio','Onde a lei prevê, a licença-prêmio pode ser tirada ou, na aposentadoria, paga em dinheiro (Tema 635 do STF).')}
 await M.fala(Q()+'Você faz uma <strong>função diferente</strong> do cargo em que foi nomeado?');R.des=await M.ops(['Sim','Não']);
 if(R.des==='Sim')add('Desvio de função','Quem faz o trabalho de um cargo mais bem pago tem direito às diferenças de salário do período.');
 await M.fala(Q()+'Você está <strong>perto de se aposentar</strong> ou trabalhou em atividade especial?');R.apo=await M.ops(['Sim','Não']);
 if(R.apo==='Sim')add('Aposentadoria do servidor e abono de permanência','O regime próprio tem regras próprias. Tempo especial pode antecipar a aposentadoria, e quem já pode se aposentar e continua trabalhando pode ter direito ao abono de permanência.');
 await M.fala(Q()+'Você responde a <strong>sindicância ou processo disciplinar (PAD)</strong>?');R.pad=await M.ops(['Sim','Não']);
 if(R.pad==='Sim')add('Defesa em sindicância e PAD','O servidor tem direito à ampla defesa desde a notificação. Falhas no processo podem anular a punição.');
 M.passo('Concluído');
 if(!ach.length)return sair('Pelas suas respostas, <strong>não encontrei direitos em atraso</strong>. 👏 Se já se aposentou, veja "Me aposentei, quais meus direitos?".');
 await M.fala('Pronto! Já tenho o que preciso.');
 const NM={ente:'Ente',vin:'Vínculo',tmp:'Temporário renovado',com:'Comissionado: férias e 13º',adi:'Adicionais do estatuto',ins:'Insalubridade',lp:'Licença-prêmio',des:'Desvio de função',apo:'Aposentadoria',pad:'Sindicância/PAD'};
 const msg='Olá! Fiz o teste "O que eu tenho direito?" (Servidor público) no site. Pontos apontados: '+ach.map(x=>x[0]).join('; ')+'. Quero agendar uma análise.';
 setTimeout(()=>M.fim({titulo:'VOCÊ PODE TER DIREITOS A RECEBER!',sub:'Informe seu nome completo e WhatsApp para ver o resultado.',comemora:R.pad!=='Sim'||ach.length>1,
  ctx:{area:'servidor',ferramenta:'O que eu tenho direito? (Servidor)',dados:Object.entries(R).map(([k,v])=>(NM[k]||k)+': '+v).join(' | ')+' | Achados: '+ach.map(x=>x[0]).join('; ')},
  render:()=>`<div class="est"><small>Pelo que você respondeu, vale analisar</small><ul class="achados">${ach.map(x=>`<li><strong>${x[0]}</strong>${x[1]}</li>`).join('')}</ul><p class="av">Os direitos do servidor dependem da lei do seu município ou ente. Resultado orientativo, sem promessa de resultado. A análise é feita pelo advogado.</p><a class="btn" target="_blank" rel="noopener" href="${ZAP}${encodeURIComponent(msg)}">${typeof ICO!=='undefined'?ICO:''}Agendar análise com o Dr. Samuel</a></div>`}),500)}
const FL={regime,direitos,empresarial,trabalhista,rescisao,direitosPF,aposentado,servidorDir};let ini=false;
window.AFdlgEmp=(k,cont,painel)=>{if(ini||!FL[k]||!window.AFporta)return false;ini=true;painel.classList.add('dlgOn');cont.hidden=false;window.scrollTo({top:painel.getBoundingClientRect().top+scrollY-20,behavior:'instant'});FL[k](motor(cont));return true};
})();
