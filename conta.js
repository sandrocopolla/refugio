// Conta e assinatura do Entre Portas.
// ABERTA = 0: nada é cobrado, ninguém entra em conta e todo o app fica aberto.
// Com ?teste no endereço, as telas funcionam de mentira: nada é enviado, cobrado nem gravado.
// Para abrir de verdade, faltam o servidor (login com e-mail e senha), a empresa de pagamento e a proteção
// do conteúdo pago no servidor. Esta porta, no aparelho, é só a parte visível. Ver README.
const ABERTA=0,TESTE=/[?&]teste\b/.test(location.search);
const PLANOS={
anual:{n:'Anual',v:'R$ 119,90',u:'por ano',d:'Cerca de R$ 9,99 por mês, cobrado uma vez por ano.',r:x=>x.setFullYear(x.getFullYear()+1)},
mensal:{n:'Mensal',v:'R$ 14,90',u:'por mês',d:'Cobrado todo mês. Cancele quando quiser.',r:x=>{const d=x.getDate();x.setDate(1);x.setMonth(x.getMonth()+1);x.setDate(Math.min(d,new Date(x.getFullYear(),x.getMonth()+1,0).getDate()))}}};
// Sempre livre: Alívio, queda, ajuda, 7 primeiros dias, capas das trilhas e os dias que falam de buscar ajuda.
const PAGO=/^(dia-(?:[89]|[12]\d|30)|solteiro-\d+|tr-(?!(?:fuga-8|estresse-8|mente-7)$)[a-z]+-\d+|v-\w+|leitura|diario|meu-alivio)$/;

// Sem entrar na conta: só o que serve a quem está em crise, a própria entrada e os textos legais.
const SEMCONTA=/^(alivio|caiu|ajuda|conjuge|criar|entrar|senha|senha-enviada|plano|termos|privacidade|cremos|continuar)$/;

function iniciaConta({pag,P,L,$,rota,temMeu,sexo}){
// vive só na memória: some ao fechar ou recarregar
let c={email:'',dentro:0,plano:'',meio:'pix',renova:null,cancelada:0,escolha:'anual'};
const assina=()=>c.dentro&&c.plano;
const livre=h=>!(ABERTA||TESTE)||(!c.dentro?SEMCONTA.test(h):!PAGO.test(h)||!!assina()||temMeu(h));
const data=d=>d.toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'});
const faixa=()=>TESTE?`<p class="teste" role="note"><b>Modo de teste.</b> Nada é enviado nem cobrado. Não use uma senha sua de verdade.</p>`:'';
const fechada=()=>P(['As assinaturas ainda não abriram. Por enquanto, o app inteiro está aberto para você.'])+`<a class="b" href="#hoje">Ir para Hoje</a>`;
const vai=h=>{if(location.hash==='#'+h)rota();else location.hash=h};
const bt=(a,t,k='')=>`<button ${k?`class="${k}"`:''} data-conta="${a}">${t}</button>`;
const so=f=>()=>faixa()+(TESTE?f():fechada());

const cartao=(k,ativo)=>{const p=PLANOS[k];return`<label class="pl"><input type="radio" name="plano" value="${k}" ${ativo?'checked':''}><span><b>${p.n}</b><strong>${p.v} <small>${p.u}</small></strong><small>${p.d}</small></span></label>`};
const quadro=k=>{const p=PLANOS[k];return`<div class="pl"><span><b>${p.n}</b><strong>${p.v} <small>${p.u}</small></strong><small>${p.d}</small></span></div>`};
const direitos=`<h2>Antes de assinar</h2><ul><li>A assinatura se renova sozinha até você cancelar.</li><li>Você cancela na sua conta, em dois toques, e usa até o fim do período pago.</li><li>Nos 7 primeiros dias, pode desistir e receber tudo de volta.</li></ul><p><a href="#termos">Termos da assinatura</a></p>`;

const ja=()=>P([`Você já entrou com ${esc(c.email)}.`])+`<div class="stack"><a class="b" href="#hoje">Ir para Hoje</a><a class="b b2" href="#conta">Ver a minha conta</a></div>`;
const campoE=()=>`<label class="f">Seu e-mail<input id="cE" type="email" autocomplete="username" inputmode="email" autocapitalize="none" spellcheck="false" maxlength="200" value="${esc(c.email)}" aria-describedby="cM"></label>`;
const campoS=(ac,t,d='')=>`<label class="f">${t}${d?`<span class="s">${d}</span>`:''}<input id="cS" type="password" autocomplete="${ac}" maxlength="100" aria-describedby="cM"></label><label class="c ver"><input type="checkbox" data-ver><span>Mostrar a senha</span></label>`;

const TELAS={
plano:{v:'mais',t:'Assinatura',h:()=>faixa()+P(['Quem está em crise nunca encontra uma porta trancada.'])+
(TESTE?(assina()?`<div class="box"><p>Você já assina o plano ${PLANOS[c.plano].n.toLowerCase()}.</p><a class="b" href="#conta">Ver a minha conta</a></div>`:`<form id="fPlano"><fieldset class="pls"><legend>Escolha o seu plano</legend>${cartao('anual',c.escolha==='anual')}${cartao('mensal',c.escolha==='mensal')}</fieldset><button>Continuar</button></form>${c.dentro?'':'<p><a href="#entrar">Já tenho conta</a></p>'}`)
:`<h2>Valores</h2><div class="pls">${quadro('anual')}${quadro('mensal')}</div><div class="box"><p>As assinaturas ainda não abriram. Por enquanto, o app inteiro está aberto e nada é cobrado.</p></div>`)+
`<h2>Sempre grátis</h2><ul><li>Botão Alívio</li><li>“Eu caí. E agora?”</li><li>Ajuda e contatos</li><li>Os 7 primeiros dias</li><li>Para quem descobriu</li></ul><h2>Com a assinatura</h2><ul><li>A trilha principal completa, 30 dias</li><li>A trilha do solteiro, 30 dias</li><li>Seis trilhas de 30 dias, conforme o motivo</li><li>Toda a biblioteca Verdade</li><li>Separado para hoje: a leitura certa para o seu dia</li><li>Meu diário, com o resumo da semana</li><li>Meu Alívio: o seu recado e a ordem do que ajuda você</li></ul>`+direitos},

criar:{v:'hoje',t:'Criar conta',h:so(()=>c.dentro?ja():
`<form id="fCriar" novalidate>${campoE()}${campoS('new-password','Crie uma senha','Pelo menos 8 letras ou números. Não use a do seu e-mail')}
<fieldset class="pls dois"><legend>Você é homem ou mulher?</legend>${[['h','Homem'],['m','Mulher']].map(([k,t])=>`<label class="pl"><input type="radio" name="sexo" value="${k}" ${sexo()===k?'checked':''}><span><b>${t}</b></span></label>`).join('')}</fieldset>
<p class="s">A voz guia seguirá esta escolha, e você pode trocar depois. Ela fica neste aparelho, não na conta.</p>
<label class="c"><input type="checkbox" id="c18"><span>Tenho 18 anos ou mais e li os <a href="#termos">termos</a> e <a href="#privacidade">o que fica guardado</a></span></label>
<p id="cM" role="alert"></p><button>Criar conta</button></form><p><a href="#entrar">Já tenho conta</a></p>`+P(['Se outra pessoa lê os seus e-mails, use um endereço só seu. As nossas mensagens chegam em nome de Entre Portas e não falam do assunto do app.']))},

entrar:{v:'hoje',t:'Entrar',h:so(()=>c.dentro?ja():
`<form id="fEmail" novalidate>${campoE()}${campoS('current-password','Sua senha')}<p id="cM" role="alert"></p><button>Entrar</button></form><p><a href="#senha">Esqueci a senha</a></p><p><a href="#criar">Criar uma conta</a></p>`)},

senha:{v:'entrar',t:'Esqueci a senha',h:so(()=>P(['Escreva o e-mail da sua conta. Você recebe um link para criar outra senha.'])+`<form id="fSenha" novalidate>${campoE()}<p id="cM" role="alert"></p><button>Receber o link</button></form>`+P(['A senha do diário é outra. Ela não pode ser recuperada, porque só existe neste aparelho.']))},

'senha-enviada':{v:'entrar',t:'Veja o seu e-mail',h:so(()=>P(['Se houver uma conta com esse e-mail, o link chega em alguns minutos. Procure também na caixa de spam.'])+`<a class="b" href="#entrar">Voltar para Entrar</a>`)},

pagar:{v:'plano',t:'Pagamento',h:so(()=>{if(assina())return`<a class="b" href="#conta">Ver a minha conta</a>`;const p=PLANOS[c.escolha],d=new Date;p.r(d);
return`<div class="box"><h3>Plano ${p.n.toLowerCase()}</h3><p class="preco">${p.v} <small>${p.u}</small></p><p>Hoje: ${p.v}. Próxima cobrança em ${data(d)}, até você cancelar.</p><p><a href="#plano">Trocar de plano</a></p></div>
<form id="fPagar"><fieldset class="pls"><legend>Como você quer pagar?</legend><label class="pl"><input type="radio" name="meio" value="pix" ${c.meio==='pix'?'checked':''}><span><b>Pix Automático</b><small>Você autoriza uma vez no app do seu banco.</small></span></label><label class="pl"><input type="radio" name="meio" value="cartao" ${c.meio==='cartao'?'checked':''}><span><b>Cartão de crédito</b><small>A cobrança renova no mesmo cartão.</small></span></label></fieldset><button>Simular o pagamento de ${p.v}</button></form>`+
P(['O pagamento será feito na página da empresa de pagamento. O Entre Portas não vê nem guarda o número do seu cartão.','Na fatura ou no extrato, o nome não deve falar do assunto do app.'])})},

conta:{v:'mais',t:'Minha conta',h:so(()=>{if(!c.dentro)return P(['Entre para ver a sua assinatura.'])+`<div class="stack"><a class="b" href="#entrar">Entrar</a><a class="b b2" href="#plano">Conhecer a assinatura</a></div>`;
const p=PLANOS[c.plano];
return(p?`<div class="box"><h3>${c.cancelada?'Assinatura cancelada':'Assinatura ativa'}</h3><p>Plano ${p.n.toLowerCase()}, ${p.v} ${p.u}</p><p>${c.cancelada?`Não haverá nova cobrança. Você usa tudo até ${data(c.renova)}.`:`Próxima cobrança em ${data(c.renova)}, por ${c.meio==='pix'?'Pix Automático':'cartão de crédito'}.`}</p></div>
<h2>A sua área</h2>${L([['trilhas','As trilhas','Escolha pelo motivo que mais leva você à tela'],['verdade','Verdade','Toda a biblioteca'],['diario','Meu diário','Só seu, com senha'],['meu-alivio','Meu Alívio','Prepare o que você precisa ouvir']])}`
:`<div class="box"><p>Você ainda não tem uma assinatura.</p><a class="b" href="#plano">Ver os planos</a></div>`)+
`<h2>A sua voz guia</h2><p><a href="#voz-guia">Escolher voz masculina ou feminina</a></p><h2>Os seus dados</h2><p>E-mail: <b>${esc(c.email)}</b></p><p>A conta guarda só o e-mail e a situação da assinatura. O seu diário, as suas respostas e os seus dias ficam neste aparelho.</p>
<div class="stack">${p?(c.cancelada?bt('volta','Manter a assinatura'):bt('cancela','Cancelar a assinatura','b2')+bt('devolve','Desistir e receber de volta','b2')):''}${bt('sai','Sair da conta','b2')}${bt('apaga','Excluir a minha conta','b2')}</div><p id="cM" role="status"></p><p><a href="#termos">Termos da assinatura</a></p>`})},

termos:{v:'plano',t:'Termos da assinatura',h:()=>faixa()+P(['Este é um rascunho. A versão final será publicada antes da primeira cobrança.'])+
`<h2>Valores</h2><p>Plano mensal: ${PLANOS.mensal.v} por mês. Plano anual: ${PLANOS.anual.v} por ano, em uma cobrança só.</p>
<h2>Renovação</h2><p>A assinatura se renova sozinha no fim de cada período, pelo mesmo valor. Se o preço mudar, avisaremos antes, e você poderá cancelar sem pagar o novo valor.</p>
<h2>Cancelamento</h2><p>Você cancela na sua conta, a qualquer momento, sem explicar o motivo. O acesso continua até o fim do período já pago.</p>
<h2>Desistência</h2><p>Nos 7 primeiros dias depois de assinar, você pode desistir e receber de volta tudo o que pagou, como garante o Código de Defesa do Consumidor.</p>
<h2>Se a assinatura acabar</h2><p>O Alívio, a Ajuda e tudo o que é grátis continuam abertos. O que você escreveu no diário continua seu: você ainda pode abrir, ler e apagar.</p>
<h2>O que o app é</h2><p>O Entre Portas oferece apoio espiritual e informação para maiores de 18 anos. Ele não faz diagnóstico, não substitui tratamento e não promete resultado nem prazo.</p>`}};

const entrada=()=>`<div class="top"><h1>Que bom que você veio</h1></div>${faixa()}`+P(['Um passo por dia, perto de Deus. Entre para continuar o seu caminho.'])+
`<div class="stack"><a class="b" href="#criar">Criar conta</a><a class="b b2" href="#entrar">Já tenho conta</a></div><h2>Se está difícil agora</h2>`+socorro()+`<p class="s" style="margin-top:22px">Estas páginas abrem sem conta. O que você escreve ou marca no app não vai para a conta. <a href="#privacidade">O que fica guardado</a></p>`;
const socorro=()=>L([['alivio','Alívio','Sempre aberto e grátis'],['caiu','Eu caí. E agora?','Você pode voltar agora'],['ajuda','Ajuda','Telefones e onde buscar cuidado']]);
const porta=h=>!c.dentro?entrada():`<div class="top"><a href="#${/^v-/.test(h)?'verdade':/^tr-/.test(h)?h.replace(/-\d+$/,''):/^dia-/.test(h)?'trilha':/^solteiro-/.test(h)?'solteiros':'hoje'}">Voltar</a><h1>Esta parte é da assinatura</h1></div>${faixa()}`+
P(['As trilhas completas, a biblioteca, o diário e o Meu Alívio fazem parte da assinatura.'])+`<div class="stack"><a class="b" href="#plano">Ver a assinatura</a></div><h2>Se está difícil agora</h2>`+
socorro();

document.addEventListener('submit',e=>{const f=e.target;if(!/^f(Plano|Email|Criar|Senha|Pagar)$/.test(f.id))return;e.preventDefault();if(!TESTE)return;
if(f.id==='fPlano'){c.escolha=f.elements.plano.value;c.compra=1;vai(c.dentro?'pagar':'criar')}
else if(f.id!=='fPagar'){const v=$('cE').value.trim(),s=$('cS')&&$('cS').value,novo=f.id==='fCriar',erro=(t,x)=>{$('cM').textContent=t;if(x)x.focus()};
if(!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v))return erro('Confira o e-mail. Ele precisa ter um formato como nome@exemplo.com.',$('cE'));
if(f.id==='fSenha'){c.email=v;vai('senha-enviada');return}
if(novo&&s.length<8)return erro('A senha precisa ter pelo menos 8 letras ou números.',$('cS'));
if(!s)return erro('Escreva a sua senha.',$('cS'));
if(novo){const x=f.elements.sexo.value;if(!x)return erro('Marque se você é homem ou mulher.',f.elements.sexo[0]);if(!$('c18').checked)return erro('Para continuar, confirme a idade e a leitura dos termos.',$('c18'));sexo(x)}
c.email=v;c.dentro=1;vai(c.compra&&!c.plano?'pagar':'hoje')}
else{c.meio=f.elements.meio.value;c.plano=c.escolha;c.cancelada=0;c.compra=0;const d=new Date;PLANOS[c.plano].r(d);c.renova=d;vai('conta')}});
document.addEventListener('input',e=>{if(e.target.id==='cE'&&!c.dentro)c.email=e.target.value.trim()});
document.addEventListener('change',e=>{if('ver' in e.target.dataset&&$('cS'))$('cS').type=e.target.checked?'text':'password'});
document.addEventListener('click',e=>{const b=e.target.closest('[data-conta]');if(!b||!TESTE)return;const a=b.dataset.conta,
certeza=t=>{if(b.dataset.ok)return 1;b.dataset.ok=1;b.textContent=t;return 0},
diz=t=>{rota();if($('cM'))$('cM').textContent=t};
if(a==='cancela'){if(certeza('Toque de novo para cancelar')){c.cancelada=1;diz('Assinatura cancelada. Não haverá nova cobrança.')}}
else if(a==='volta'){c.cancelada=0;diz('A sua assinatura continua ativa.')}
else if(a==='devolve'){if(certeza('Toque de novo: encerra agora e devolve o valor')){c.plano='';c.renova=null;diz('Assinatura encerrada. O valor pago seria devolvido.')}}
else if(a==='sai'){c.dentro=0;c.compra=0;vai('hoje')}
else if(a==='apaga'){if(c.plano&&!c.cancelada){$('cM').textContent='Antes, cancele a assinatura, para não haver nova cobrança.';return}if(certeza('Toque de novo para excluir a conta')){c={email:'',dentro:0,plano:'',meio:'pix',renova:null,cancelada:0,escolha:'anual'};vai('hoje')}}});
Object.assign(pag,TELAS);
return{livre,porta,ligada:ABERTA||TESTE};
}
const esc=s=>String(s).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
