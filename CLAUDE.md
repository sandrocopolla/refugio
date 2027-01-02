# Regras do projeto Entre Portas

App pago, sem nenhuma conexão com outros projetos do autor.

## Conteúdo
- Base: a Escritura, na linha reformada. Bíblia na NVI, edição atual (a de bible.com, versão 129), conferida lá antes de citar. Não misturar com a edição antiga.
- A solução está em Cristo. Não prometer cura, prazo, fim da tentação nem restauração do casamento.
- Referências (ajudam a explicar a Escritura, nunca ficam acima dela): João Calvino, Tim Keller, Augustus Nicodemus, Hernandes Dias Lopes, Henri Nouwen, John Piper, Charles Spurgeon, C. S. Lewis, Martinho Lutero, Agostinho, Karl Barth, D. A. Carson, Wayne Grudem (*Teologia Sistemática*), Jonathan Edwards, Herman Bavinck, R. C. Sproul, Martyn Lloyd-Jones, John Owen, Richard Baxter, Abraham Kuyper, João Crisóstomo.
- Onde divergem, vale a linha reformada. Nouwen, Lewis, Baxter e Crisóstomo: pelo cuidado pastoral. Barth: com critério.
- Pontos a guardar: pecado é contra Deus, não só um mau hábito; o desejo de cobiça já é pecado; a luta é pelo Espírito, em quem está unido a Cristo, nunca para ser aceito; promessas da aliança só a quem está em Cristo; quem perdoa é Deus; Palavra, Ceia e oração na igreja.
- Graça e arrependimento juntos: nunca humilhar, nunca tratar o pecado como pequeno.
- Não atribuir frase a um autor sem conferir a fonte.
- Nada de diagnóstico nem orientação médica. Quando preciso, dizer: "procure ajuda profissional, de um psicólogo, terapeuta ou psiquiatra, e também um pastor para orientar você".
- Pesquisas: sempre com a fonte e com o que o estudo não prova. Associação não é causa.
- Nada gráfico ou sensual, em texto ou imagem.
- O cônjuge ferido nunca é culpado. Violência: proteger-se primeiro.

## Produto (propostas ainda por confirmar com o autor)
- Só para maiores de 18 anos.
- Sempre grátis: Alívio, "Eu caí", Ajuda, "Para quem descobriu" e os 7 primeiros dias.
- Sem contagem regressiva nem pressão para assinar.
- Assinatura (`conta.js`): R$ 14,90 por mês ou R$ 119,90 por ano. Login com e-mail e senha para abrir o app; Alívio, "Eu caí", Ajuda e "Para quem descobriu" abrem sem conta. A conta guarda só o e-mail e a situação da assinatura; nunca respostas, dias, diário, uso nem se a pessoa é homem ou mulher. E-mail, fatura e extrato só dizem "Entre Portas", nunca o assunto.
- Nunca trancar: Alívio, "Eu caí", Ajuda, "Para quem descobriu", os 7 primeiros dias, `tr-fuga-8`, `tr-estresse-8` e `tr-mente-7` (dias de buscar ajuda) e o diário de quem já escreveu nele.
- Homem ou mulher (`S.q.sexo`) escolhe a voz guia (`voz1()`), que a pessoa pode trocar (`S.q.voz`). Fica só no aparelho. Os áudios precisam das duas vozes.
- Cancelar deve ser tão fácil quanto assinar. Não ligar `ABERTA` sem servidor, pagamento e proteção do conteúdo.

## Privacidade
- Nunca registrar nem enviar quedas ou o uso do Alívio.
- Meu Alívio (desligado por padrão): guarda só a ordem do que ajuda (`S.l`), sem data nem contagem. O recado de voz (IndexedDB `nsc3`) só é gravado quando a pessoa toca em guardar, nunca toca sozinho e "Apagar tudo" o apaga.
- Passos, respostas iniciais e Meu plano só ficam no aparelho, e só se a pessoa permitir. "Como você está hoje" nunca é guardado.
- Diário (`nsc2`): só gravado cifrado com a senha da pessoa (PBKDF2 + AES-GCM); a senha nunca é guardada. Nunca gravar o texto aberto, nem rascunho. O resumo da semana é calculado com o diário aberto, sem números, sem contar quedas e sem levar nada para fora dele.
- As perguntas iniciais orientam: nunca dar nota nem diagnóstico.
- Lembretes na agenda com título neutro, sem link nem nome do app.
- No celular aparece apenas "Entre Portas".
- O app se chamava Refúgio até janeiro de 2027. Endereço, repositório, nomes de arquivo e de cópia (`refugio-`) continuam, para não quebrar o link nem o que está guardado no aparelho. "refúgio", em minúscula, nos versículos fica como está.

## Ao mudar o app
- Aumentar `V` em `sw.js`, que precisa continuar começando com `refugio-`.

## Foco
- O Entre Portas existe para ajudar quem luta contra a pornografia a se libertar. Não criar trilha para o cônjuge ferido: para ele há só a página "Para quem descobriu".
- É para homens e mulheres: os textos falam aos dois. O adultério é tratado a partir de Mateus 5.27-28; nunca dizer que toda pessoa que vê pornografia vai trair.
- O passo do dia abre com algo prático: tempo, título e três ações (`PR` e `PS`), sem versículo. A leitura e o texto bíblico ficam em "Entenda este passo". Ações concretas, seguras e possíveis no mesmo dia.
- Na tela Hoje o caminho fica no escuro, e acende só cada dia concluído (`rio()`), sem linha de sequência.
- `img/noite.jpg`: gerada por IA para o Entre Portas e retocada; sem vela, cruz, pessoas ou texto.
- Trilhas por motivo (`trilhas.js`): desejo, estresse, fuga (tristeza, solidão, raiva), tédio, mente (curiosidade e fantasia) e casado, 30 dias cada. O motivo explica, não desculpa. A trilha do casado fala da parte de quem lê, nunca culpa o cônjuge nem pressiona por intimidade. O progresso (`S.m`) só é gravado se a pessoa permitir.
- Visual: o app é escuro (a noite) e só as trilhas são claras (`.luz`, o amanhecer, Provérbios 4.18). A luz é Cristo, não o esforço; o céu clareia pelo número do dia, nunca pelo desempenho da pessoa.
- O app é individual: fala só com quem luta e está tentando parar. Procurar um pastor ou irmão é convite, nunca condição nem cobrança.
- A trilha do casal está fora dos menus (decisão do autor); o texto ficou em `casais`. Não religar sem ele pedir.
- Trilha do solteiro: nunca prometer casamento, nem tratar a vida de solteiro como espera ou sobra.
- Trilha do casal: os dois já sabem e querem; um pastor por perto; nunca em caso de violência; nunca pressionar o cônjuge ferido a perdoar, confiar ou ter intimidade.
- Pesquisas: preferir as mais recentes e sempre dizer o que o estudo não prova.
