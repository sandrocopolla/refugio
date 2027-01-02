# Entre Portas

Antes se chamava Refúgio; o endereço continua o mesmo.

App cristão, em português, para quem quer deixar a pornografia. Projeto independente.

Site: https://sandrocopolla.github.io/refugio/

É uma página só (`index.html`), sem etapa de montagem. Funciona sem internet depois da primeira visita (`sw.js`).

## O que já existe
- **Hoje**: trilha de 30 dias. Completa em texto; falta o áudio. Termina em **O próximo passo**, com o convite do evangelho.
- **Perguntas iniciais**, **Como você está hoje?**, **Meu plano** (aparece no Alívio) e **Lembrete diário** (agenda do celular).
- **Trilhas por motivo** (`trilhas.js`): seis trilhas de 30 dias, em texto (desejo e prazer; estresse e cansaço; tristeza, solidão e raiva; tédio; curiosidade e fantasia; insatisfação no casamento). Os motivos vêm das pesquisas citadas na tela *As trilhas*.
- **Trilha do solteiro**: 30 dias, em texto (`solo` em `index.html`).
- **Trilha do casal** (fora dos menus por enquanto): 30 dias a dois, em texto (`casais` em `index.html`).
- **Aviso da hora difícil**: evento semanal na agenda do celular e aviso na tela Hoje.
- **Meu diário**: três perguntas, marcas e resumo da semana, cifrado com senha, só no aparelho.
- **Separado para hoje**: leitura, preparo e oração escolhidos pelas respostas e pela hora difícil (`leitura()`); não guarda nada.
- **Meu Alívio**: recado na própria voz (ou escrito) e Alívio que começa pelo que mais ajuda.
- **Alívio**: respirar, mudar de lugar, ler a Palavra, orar, chamar alguém.
- **Eu caí. E agora?**: o caminho de volta. Nada é zerado nem registrado.
- **Verdade**: 16 textos sobre mente, casamento, família, vida e as pessoas na tela.
- **Meu espaço**: plano, aviso, barreiras, diário, caminhada e o que fica guardado.
- **Mais**: orar, ajuda, pedir ajuda a alguém, privacidade, assinatura.

## O que falta
- Gravar os áudios.
- Pedir à Biblica a permissão para uso comercial da NVI.
- Fazer a revisão pastoral de todos os textos.
- Ler os estudos completos: os números foram conferidos só por resumos de busca.
- Consultar o nome no INPI e nas lojas.
- Definir preço e cobrança; preparar para as lojas.

## Logo
Em `logo/`: ícone (SVG e PNG de 180 a 1024) e logo com o nome, para fundo claro e escuro. Letra: Gabarito Bold, já convertida em desenho.

## Assinatura (`conta.js`)

As telas estão prontas: planos, entrar, pagamento, minha conta e termos. Para ver funcionando de mentira, abra o app com `?teste` no endereço. Sem isso, nada é cobrado e o app inteiro fica aberto.

Falta, antes de vender:

1. CNPJ e conta na empresa de pagamento (cartão e Pix Automático).
2. Servidor: conta com e-mail e senha, link para trocar a senha, aviso de pagamento e cancelamento.
3. Conteúdo pago entregue pelo servidor só a quem assina, e repositório privado. Hoje os textos são públicos.
4. Termos e política de privacidade lidos por um advogado; permissão da Biblica para a NVI.
