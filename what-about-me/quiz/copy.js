// The labels in each row follow the same order as the four profiles.
const quizCopy = {
  "en": {
    "lang": "en",
    "home": "",
    "book": "What About Me?",
    "title": "Will AI take your job?",
    "top": "Will AI take",
    "low": "your job?",
    "kicker": "5 questions · 1 minute",
    "start": "Start the quiz",
    "body": "Think about your last day at work. Which parts could AI handle, and where would someone still need you?",
    "privacy": "No sign-up. Your answers stay on this device.",
    "label": "Language",
    "back": "Back",
    "step": "Question",
    "result": "Your workday",
    "retry": "Try again",
    "tip": "A small experiment",
    "six": "About those six hours",
    "share": "Share the quiz",
    "copy": "Copy link",
    "done": "Quiz link copied",
    "only": "Only the quiz link is shared. Your answers stay private.",
    "disclosure": "This looks at the tasks you picked. It can’t predict whether you’ll lose your job.",
    "fallback": "Turn on JavaScript to take the quiz.",
    "buy": "Buy on Amazon.com",
    "sample": "Read a free sample",
    "by": "An illustrated book by Bruno Bottazzini",
    "pitch": "My team planned for a year of work. With AI, we finished in two months. What happens to the people when the work is done that quickly? That question led me to write this book.",
    "method": "How it works",
    "logic": "Each of the first four answers points to a kind of work. The most frequent one leads your result. If two or more tie, the task you find hardest to hand over breaks the tie when possible. Your last answer shapes the advice about time.",
    "booklink": "The book",
    "questions": [
      [
        "What took up most of your last workday?",
        "Writing, sorting information or working with numbers.",
        "Talking to people, teaching or caring for someone.",
        "Making, fixing or moving things with my hands.",
        "Working out what to do about an unusual problem."
      ],
      [
        "Imagine a new coworker taking over for a day. What would help them most?",
        "A good template and last week’s files.",
        "Introductions to the people who count on me.",
        "Watching me do the work in person.",
        "A few examples of the tough calls I’ve made."
      ],
      [
        "When something goes wrong, what do you usually notice first?",
        "A number, date or detail doesn’t match.",
        "Someone says they’re fine, but sounds worried.",
        "Something feels, looks or sounds off up close.",
        "The usual rule doesn’t fit this case."
      ],
      [
        "Which part would be hardest to hand over?",
        "Keeping track of lots of little details.",
        "Getting someone to tell me what they really need.",
        "Adjusting what I’m doing as conditions change on site.",
        "Deciding what’s worth the risk."
      ],
      [
        "AI helps you finish eight hours of work in two. Would you tell your boss?",
        "Yes. I’d ask to finish early.",
        "Yes. I’d take on something new.",
        "Only if I knew nobody’s job was at risk.",
        "I’d keep it to myself for now."
      ]
    ],
    "profiles": [
      [
        "AI can draft it. Can it spot the mistake?",
        "You often work with information that follows a pattern. AI could draft a routine report, but a convincing sentence can still hide a wrong number.",
        "Try a made-up weekly report. Plant one wrong total, then see how much time you spend checking the draft."
      ],
      [
        "A conversation still needs you.",
        "You notice what people leave unsaid. AI could prepare a list of questions, but you decide when to put it aside and listen.",
        "Write down three questions for a fictional client. Ask AI for three more. Which one would you actually say out loud?"
      ],
      [
        "Being there matters.",
        "Your work depends on what you can see, hear or feel on the spot. A tool could prepare a checklist. You still have to spot the change that makes you stop.",
        "Describe a familiar task in five steps. Circle the first one that needs hands, eyes or ears on site."
      ],
      [
        "The tricky calls land on your desk.",
        "Your work involves exceptions. AI can line up options, but it may miss the reason a sensible rule would backfire today.",
        "Invent a case where your usual rule fails. Ask for two ways to handle it and look for the missing fact that would change your mind."
      ]
    ],
    "mixed": [
      "You switch hats all day.",
      "Your answers span different kinds of work. A tool that helps with one step might save no time at all on the next.",
      "Split yesterday’s biggest task into three steps. Pick one to try on a fictional example and one you’d want to check yourself."
    ],
    "ends": [
      "If the same work takes two hours, would your boss still expect you to stay until five? Think about which results would make a shorter day possible.",
      "Before you fill all six hours, choose one thing you wish you had time to learn. Who gets to decide how that time is spent?",
      "You’re thinking about the team. What would a fair way to share the time look like if everyone finished earlier?",
      "What would make it easier to speak up? A shorter week, a bonus or a promise that the workload won’t double?"
    ]
  },
  "it": {
    "lang": "it",
    "home": "it/",
    "book": "What About Me?",
    "title": "L’IA ti ruberà il lavoro?",
    "top": "L’IA ti ruberà",
    "low": "il lavoro?",
    "kicker": "5 domande · 1 minuto",
    "start": "Inizia il quiz",
    "body": "Ripensa alla tua ultima giornata di lavoro. Cosa potrebbe fare l’intelligenza artificiale e dove serviresti ancora tu?",
    "privacy": "Nessun account. Le risposte restano qui.",
    "label": "Lingua",
    "back": "Indietro",
    "step": "Domanda",
    "result": "La tua giornata",
    "retry": "Rifai il quiz",
    "tip": "Una prova pratica",
    "six": "E quelle sei ore?",
    "share": "Condividi il quiz",
    "copy": "Copia link",
    "done": "Link del quiz copiato",
    "only": "Condividi solo il link del quiz. Le tue risposte restano private.",
    "disclosure": "Il quiz riguarda le attività che hai scelto. Non può prevedere se perderai il lavoro.",
    "fallback": "Attiva JavaScript per fare il quiz.",
    "buy": "Amazon.it · in inglese",
    "sample": "Leggi l’anteprima in inglese",
    "by": "Un libro illustrato di Bruno Bottazzini, in inglese",
    "pitch": "Avevamo previsto un anno di lavoro. Con l’IA il mio team ha finito in due mesi. Cosa succede alle persone quando il lavoro finisce così presto? Da qui è nato il libro.",
    "method": "Come funziona",
    "logic": "Le prime quattro risposte indicano che tipo di attività svolgi. Prevale quella più frequente. A parità di risposte, se possibile, conta quella che trovi più difficile delegare. L’ultima domanda serve a personalizzare la riflessione sul tempo.",
    "booklink": "Il libro",
    "questions": [
      [
        "Cosa ti ha preso più tempo nell’ultima giornata di lavoro?",
        "Scrivere, riordinare informazioni o fare calcoli.",
        "Parlare con le persone, insegnare o prendermi cura di qualcuno.",
        "Costruire, riparare o spostare oggetti con le mani.",
        "Capire come risolvere un problema insolito."
      ],
      [
        "Una persona nuova ti sostituisce per un giorno. Cosa le sarebbe più utile?",
        "Un modello da seguire e i file della scorsa settimana.",
        "Conoscere le persone che contano su di me.",
        "Vedermi al lavoro di persona.",
        "Qualche esempio di decisioni difficili che ho preso."
      ],
      [
        "Quando qualcosa va storto, cosa noti per prima cosa?",
        "Un numero, una data o un dettaglio che non torna.",
        "Qualcuno dice che va tutto bene, ma ha la voce tesa.",
        "Da vicino avverto un rumore, un movimento o un odore insolito.",
        "La solita regola stavolta non funziona."
      ],
      [
        "Quale parte del tuo lavoro faresti più fatica a delegare?",
        "Tenere d’occhio tanti piccoli dettagli.",
        "Capire cosa serve davvero a una persona.",
        "Adattare i gesti a quello che succede sul posto.",
        "Decidere quali rischi vale la pena correre."
      ],
      [
        "Con l’IA finisci in due ore il lavoro di otto. Lo diresti al tuo capo?",
        "Sì, chiederei di uscire prima.",
        "Sì, mi dedicherei a qualcosa di nuovo.",
        "Solo sapendo che nessuno rischia il posto.",
        "Per ora lo terrei per me."
      ]
    ],
    "profiles": [
      [
        "L’IA scrive la bozza. Chi nota l’errore?",
        "Lavori spesso con informazioni che seguono uno schema. L’IA potrebbe preparare un rapporto di routine, ma una frase convincente può nascondere una cifra sbagliata.",
        "Inventa un breve resoconto settimanale con un totale sbagliato. Fai preparare una bozza all’IA e misura quanto tempo ti serve per verificarla."
      ],
      [
        "In una conversazione servi ancora tu.",
        "Ti accorgi di quello che le persone non dicono. L’IA può preparare un elenco di domande. Sei tu a capire quando metterlo da parte e ascoltare.",
        "Scrivi tre domande per un cliente immaginario. Chiedine altre tre all’IA. Quale faresti davvero a voce?"
      ],
      [
        "Conta quello che noti sul posto.",
        "Nel tuo lavoro contano anche i rumori, il tatto e i dettagli che vedi da vicino. L’IA può preparare una lista di controlli. Sei tu a capire quando fermarti.",
        "Descrivi un’attività abituale in cinque passaggi. Cerchia il primo per cui servono mani, occhi o orecchie sul posto."
      ],
      [
        "Le decisioni difficili arrivano a te.",
        "Nel tuo lavoro le eccezioni contano. L’IA può elencare le opzioni, ma rischia di ignorare il motivo per cui oggi la regola di sempre sarebbe un errore.",
        "Inventa un caso in cui la solita regola non funziona. Chiedi due soluzioni all’IA e cerca il dettaglio che ti farebbe cambiare idea."
      ]
    ],
    "mixed": [
      "Cambi ruolo più volte al giorno.",
      "Le tue risposte toccano attività diverse. Uno strumento che ti aiuta in un passaggio potrebbe farti perdere tempo in quello successivo.",
      "Dividi in tre parti il compito più impegnativo di ieri. Scegline una da provare con dati inventati e una da verificare di persona."
    ],
    "ends": [
      "Se il lavoro è finito, il tuo capo si aspetterebbe comunque di vederti fino a sera? Cosa potreste concordare per farti uscire prima?",
      "Prima di riempire quelle ore, pensa a una cosa che hai sempre voluto imparare. Chi decide come usare il tempo guadagnato?",
      "Stai pensando anche ai colleghi. Se tutti finissero prima, quale sarebbe un modo equo di dividersi il tempo risparmiato?",
      "Cosa ti aiuterebbe a parlarne? Una settimana più corta, un premio o la garanzia che il carico di lavoro non raddoppi?"
    ]
  },
  "pt-BR": {
    "lang": "pt-BR",
    "home": "pt-br/",
    "book": "E eu?",
    "title": "A IA vai tirar seu emprego?",
    "top": "A IA vai tirar",
    "low": "seu emprego?",
    "kicker": "5 perguntas · 1 minuto",
    "start": "Começar o quiz",
    "body": "Pense no seu último dia de trabalho. O que a inteligência artificial poderia fazer e em que momentos você ainda faria falta?",
    "privacy": "Sem cadastro. Suas respostas ficam aqui.",
    "label": "Idioma",
    "back": "Voltar",
    "step": "Pergunta",
    "result": "Seu dia de trabalho",
    "retry": "Refazer o quiz",
    "tip": "Uma experiência simples",
    "six": "E aquelas seis horas?",
    "share": "Compartilhar o quiz",
    "copy": "Copiar link",
    "done": "Link do quiz copiado",
    "only": "Você compartilha só o link do quiz. Suas respostas ficam com você.",
    "disclosure": "O quiz trata das tarefas que você escolheu. Ele não prevê se você vai perder o emprego.",
    "fallback": "Ative o JavaScript para fazer o quiz.",
    "buy": "Ver na Amazon Brasil",
    "sample": "Leia uma amostra grátis",
    "by": "Um livro ilustrado de Bruno Bottazzini",
    "pitch": "Minha equipe tinha previsto um ano de trabalho. Com a IA, terminamos em dois meses. O que acontece com as pessoas quando o trabalho acaba tão cedo? Foi daí que nasceu este livro.",
    "method": "Como funciona",
    "logic": "Cada uma das quatro primeiras respostas indica um tipo de tarefa. Vale o mais frequente. Em caso de empate, a tarefa que você acha mais difícil delegar serve de desempate quando possível. A última resposta personaliza a reflexão sobre o tempo.",
    "booklink": "O livro",
    "questions": [
      [
        "O que ocupou a maior parte do seu último dia de trabalho?",
        "Escrever, organizar informações ou fazer contas.",
        "Conversar, ensinar ou cuidar de alguém.",
        "Montar, consertar ou mover coisas com as mãos.",
        "Descobrir como resolver um problema fora do comum."
      ],
      [
        "Uma pessoa nova vai cobrir seu turno. O que mais ajudaria?",
        "Um bom modelo e os arquivos da semana passada.",
        "Conhecer as pessoas que contam comigo.",
        "Me ver trabalhando de perto.",
        "Alguns exemplos de decisões difíceis que já tomei."
      ],
      [
        "Quando algo dá errado, o que você costuma perceber primeiro?",
        "Um número, uma data ou um detalhe que não bate.",
        "A pessoa diz que está tudo bem, mas a voz entrega a preocupação.",
        "De perto, noto um barulho, um cheiro ou um movimento estranho.",
        "A regra de sempre não serve para esse caso."
      ],
      [
        "Que parte do seu trabalho seria mais difícil passar para outra pessoa?",
        "Acompanhar muitos detalhes ao mesmo tempo.",
        "Descobrir o que alguém realmente precisa.",
        "Ajustar meus movimentos ao que acontece no local.",
        "Decidir que riscos vale a pena correr."
      ],
      [
        "Com a IA, você faz em duas horas o trabalho de oito. Contaria ao seu chefe?",
        "Sim. Pediria para sair mais cedo.",
        "Sim. Assumiria algo novo.",
        "Só se soubesse que ninguém correria o risco de perder o emprego.",
        "Por enquanto, guardaria isso para mim."
      ]
    ],
    "profiles": [
      [
        "A IA faz o rascunho. Quem percebe o erro?",
        "Você lida com informações que seguem um padrão. A IA poderia preparar um relatório de rotina, mas uma frase convincente pode esconder um número errado.",
        "Invente um resumo da semana com um total errado. Peça à IA um rascunho e veja quanto tempo leva para conferir o texto."
      ],
      [
        "Uma boa conversa ainda depende de você.",
        "Você percebe o que as pessoas não dizem. A IA pode preparar uma lista de perguntas. Você decide quando deixar a lista de lado e ouvir.",
        "Escreva três perguntas para um cliente fictício. Peça mais três à IA. Qual delas você faria em voz alta?"
      ],
      [
        "Estar lá faz diferença.",
        "Seu trabalho depende do que você vê, ouve ou sente de perto. Uma ferramenta pode preparar uma lista de verificações. É você que percebe quando é hora de parar.",
        "Descreva uma tarefa comum em cinco etapas. Marque a primeira que exige mãos, olhos ou ouvidos no local."
      ],
      [
        "As decisões difíceis chegam até você.",
        "No seu trabalho, as exceções importam. A IA pode listar opções, mas talvez não perceba por que seguir a regra de sempre seria um erro hoje.",
        "Invente um caso em que a regra de sempre falha. Peça à IA duas soluções e procure a informação que faria você mudar de ideia."
      ]
    ],
    "mixed": [
      "Você troca de função o dia todo.",
      "Suas respostas passam por tarefas bem diferentes. A mesma ferramenta que ajuda em uma etapa pode atrapalhar na seguinte.",
      "Divida em três etapas a tarefa mais difícil de ontem. Escolha uma para testar com dados fictícios e outra para conferir pessoalmente."
    ],
    "ends": [
      "Se o resultado fosse o mesmo, seu chefe ainda esperaria que você ficasse até o fim do expediente? O que tornaria possível sair mais cedo?",
      "Antes de ocupar as seis horas, pense em algo que sempre quis aprender. Quem decide o que fazer com esse tempo?",
      "Você também está pensando nos colegas. Se todo mundo terminasse mais cedo, qual seria uma forma justa de dividir esse tempo?",
      "O que faria você falar? Uma semana mais curta, um bônus ou a garantia de que o volume de trabalho não vai dobrar?"
    ]
  }
};
