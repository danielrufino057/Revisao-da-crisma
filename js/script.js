const threePistasQuestions = [
    {
        question: "Qual é o nome da oração em que a Igreja, por meio do sacerdote, implora a força do Espírito Santo para que os dons de pão e vinho se tornem o Corpo e Sangue de Cristo?",
        pistas: [
            "Esta palavra vem do grego e significa \"invocação sobre\".",
            "É o momento que precede imediatamente a narrativa da instituição da Eucaristia (consagração).",
            "Nela, o sacerdote estende as mãos sobre as oferendas, pedindo a vinda do Santificador."
        ],
        options: ["Ofertório", "Epiclese", "Prefácio", "Comunhão"],
        answer: "Epiclese"
    },
    {
        question: "Qual é o sacramento que completa a graça do Batismo, nos enraíza mais profundamente na filiação divina e nos dá uma força especial do Espírito Santo para testemunhar a fé?",
        pistas: [
            "Seu rito essencial é a unção com o óleo do Crisma na fronte do batizado.",
            "O ministro originário deste sacramento é o Bispo, para manifestar o laço do crismado com a dimensão apostólica da Igreja.",
            "Imprime na alma um \"caráter\" ou selo indelével, por isso só pode ser recebido uma vez."
        ],
        options: ["Batismo", "Eucaristia", "Confirmação (ou Crisma)", "Ordem"],
        answer: "Confirmação (ou Crisma)"
    },
    {
        question: "Qual foi a tradução grega do Antigo Testamento, amplamente utilizada pelos Apóstolos e autores do Novo Testamento, que incluía os livros que os católicos chamam de deuterocanônicos?",
        pistas: [
            "Seu nome significa \"setenta\", em referência à tradição de que foi traduzida por cerca de 70 sábios judeus em Alexandria.",
            "Foi a versão da Escritura que ajudou a Igreja primitiva, falante do grego, a compreender as promessas do Antigo Testamento à luz de Cristo.",
            "A sua existência e uso pelos primeiros cristãos é um argumento importante para a inclusão dos sete livros deuterocanônicos no cânon católico."
        ],
        options: ["Vulgata", "Septuaginta", "Peshitta", "Texto Massorético"],
        answer: "Septuaginta"
    },
    {
        question: "Qual mandamento protege a veracidade na comunicação e a reputação do próximo, proibindo a mentira, o falso testemunho, a calúnia e a difamação?",
        pistas: [
            "Este preceito é fundamental para a vida em sociedade, pois a confiança mútua depende da verdade.",
            "Jesus o eleva ao nível do coração, condenando não só a palavra falsa, mas também o julgamento temerário.",
            "Sua transgressão em um tribunal é chamada de perjúrio."
        ],
        options: ["Sétimo Mandamento", "Nono Mandamento", "Oitavo Mandamento", "Décimo Mandamento"],
        answer: "Oitavo Mandamento"
    },
    {
        question: "No Credo, professamos que Jesus \"desceu à mansão dos mortos\". Qual o significado teológico deste evento que ocorreu entre a morte e a ressurreição de Cristo?",
        pistas: [
            "Não se refere ao inferno da condenação, mas ao estado de todos os justos que morreram antes de Cristo e aguardavam o Redentor.",
            "Com este ato, Jesus libertou as almas justas, como os patriarcas e profetas do Antigo Testamento, e abriu-lhes as portas do Céu.",
            "Este evento mostra a extensão total da vitória de Cristo sobre a morte e o pecado, alcançando todas as gerações, passadas, presentes e futuras."
        ],
        options: ["Sua ressurreição", "Sua ascensão ao céu", "A libertação dos justos que estavam no \"Seio de Abraão\" (ou Sheol)", "Sua condenação"],
        answer: "A libertação dos justos que estavam no \"Seio de Abraão\" (ou Sheol)"
    },
    {
        question: "Qual dom do Espírito Santo nos dá a capacidade de julgar retamente as coisas criadas segundo a medida de Deus, percebendo o que favorece e o que prejudica o projeto divino?",
        pistas: [
            "É o dom que nos faz \"saborear\" as coisas de Deus, dando-nos um \"gosto\" pela Sua vontade.",
            "É considerado o primeiro e maior dos sete dons, pois ordena e ilumina todos os outros.",
            "Este dom nos ajuda a ver o mundo e os acontecimentos com os olhos de Deus."
        ],
        options: ["Ciência", "Inteligência", "Sabedoria", "Conselho"],
        answer: "Sabedoria"
    },
    {
        question: "Como chamamos o evento em que Jesus, no Monte Tabor, manifestou sua glória divina a Pedro, Tiago e João, aparecendo com Moisés e Elias?",
        pistas: [
            "Este episódio tinha como objetivo fortalecer a fé dos apóstolos antes da Paixão.",
            "A presença de Moisés (representando a Lei) e Elias (representando os Profetas) indicava que toda a Escritura se cumpria em Jesus.",
            "Neste momento, a voz do Pai se manifestou, dizendo: \"Este é o meu Filho amado, em quem me comprazo; escutai-o!\"."
        ],
        options: ["Ascensão", "Ressurreição", "Transfiguração", "Batismo no Jordão"],
        answer: "Transfiguração"
    },
    {
        question: "Qual é o termo teológico, afirmado no Concílio de Niceia, que significa que o Filho é da \"mesma substância\" ou \"mesma natureza\" que o Pai, afirmando a plena divindade de Jesus?",
        pistas: [
            "Esta palavra grega foi crucial para derrotar a heresia do Arianismo, que afirmava que o Filho era apenas a primeira e mais perfeita criatura de Deus.",
            "A sua inclusão no Credo Niceno-Constantinopolitano é uma das afirmações mais importantes sobre a relação entre o Pai e o Filho.",
            "Significa que o Filho não é \"feito\", mas \"gerado\" do Pai, compartilhando com Ele a mesma essência divina desde toda a eternidade."
        ],
        options: ["União Hipostática", "Consubstancial (em grego, *homoousios*)", "Filioque", "Theotokos"],
        answer: "Consubstancial (em grego, *homoousios*)"
    },
    {
        question: "Qual é o nome do hino antiquíssimo e venerável com o qual a Igreja, reunida no Espírito Santo, glorifica a Deus Pai e ao Cordeiro, e que é omitido durante os tempos do Advento e da Quaresma?",
        pistas: [
            "Suas primeiras palavras foram cantadas pelos anjos no nascimento de Jesus, segundo o Evangelho de Lucas.",
            "Faz parte dos Ritos Iniciais e é rezado ou cantado aos domingos (exceto nos tempos penitenciais), solenidades e festas.",
            "Não é uma aclamação trinitária, mas sim um hino cristológico que exalta a Santíssima Trindade."
        ],
        options: ["Kyrie", "Sanctus", "Glória", "Agnus Dei"],
        answer: "Glória"
    },
    {
        question: "Dentro do sacramento da Penitência, como se chama o ato de reparação pelo dano causado pelo pecado, que o confessor impõe ao penitente?",
        pistas: [
            "Este ato não é um \"preço\" pelo perdão (que é gratuito), mas uma forma de manifestar a sinceridade do arrependimento e de remediar a desordem causada.",
            "Pode consistir em orações, ofertas, obras de misericórdia, serviços ao próximo ou privações voluntárias.",
            "É o último dos atos do penitente, seguindo o exame de consciência, a contrição e a confissão."
        ],
        options: ["Contrição", "Confissão", "Absolvição", "Satisfação (ou Penitência)"],
        answer: "Satisfação (ou Penitência)"
    },
    {
        question: "Como são chamados os três primeiros Evangelhos (Mateus, Marcos e Lucas) devido às suas grandes semelhanças na narrativa, na linguagem e na estrutura, que permitem que sejam lidos em colunas paralelas?",
        pistas: [
            "O termo vem do grego e significa \"ver em conjunto\" ou \"visão conjunta\".",
            "O Evangelho de João se distingue destes por sua perspectiva teológica mais aprofundada e por narrar diferentes episódios da vida de Jesus.",
            "A semelhança entre eles levanta a \"questão sinótica\", que busca explicar a relação literária entre esses três textos."
        ],
        options: ["Evangelhos Apócrifos", "Evangelhos Canônicos", "Evangelhos Sinóticos", "Evangelhos Gnósticos"],
        answer: "Evangelhos Sinóticos"
    },
    {
        question: "Qual pecado, contrário ao primeiro mandamento, consiste em atribuir a uma criatura (uma pessoa, um objeto, um poder) a honra e a adoração que são devidas somente a Deus?",
        pistas: [
            "No Antigo Testamento, era frequentemente associado à adoração de imagens de falsos deuses.",
            "No mundo moderno, pode assumir formas mais sutis, como a busca desenfreada por poder, dinheiro, prazer ou fama, colocando-os no lugar de Deus.",
            "É a transgressão fundamental da qual derivam muitas outras, pois desordena a relação primordial do homem com seu Criador."
        ],
        options: ["Ateísmo", "Superstição", "Idolatria", "Sacrilégio"],
        answer: "Idolatria"
    },
    {
        question: "No Credo, professamos que Jesus \"desceu à mansão dos mortos\". Qual o significado teológico deste evento que ocorreu entre a morte e a ressurreição de Cristo?",
        pistas: [
            "Não se refere ao inferno da condenação, mas ao estado de todos os justos que morreram antes de Cristo e aguardavam o Redentor.",
            "Com este ato, Jesus libertou as almas justas, como os patriarcas e profetas do Antigo Testamento, e abriu-lhes as portas do Céu.",
            "Este evento mostra a extensão total da vitória de Cristo sobre a morte e o pecado, alcançando todas as gerações, passadas, presentes e futuras."
        ],
        options: ["Sua ressurreição", "Sua ascensão ao céu", "A libertação dos justos que estavam no \"Seio de Abraão\" (ou Sheol)", "Sua condenação"],
        answer: "A libertação dos justos que estavam no \"Seio de Abraão\" (ou Sheol)"
    },
    {
        question: "Qual dom do Espírito Santo nos dá a força e a coragem para testemunhar a fé, superar o respeito humano e perseverar firmemente nas provações e dificuldades?",
        pistas: [
            "É o dom que transformou os apóstolos, de homens medrosos escondidos no Cenáculo em pregadores ousados em Pentecostes.",
            "É o dom que sustentou os mártires ao longo da história da Igreja, permitindo-lhes enfrentar a morte por amor a Cristo.",
            "Não significa ausência de medo, mas a capacidade de agir corretamente apesar do medo, confiando no poder de Deus."
        ],
        options: ["Piedade", "Conselho", "Fortaleza", "Temor de Deus"],
        answer: "Fortaleza"
    },
    {
        question: "Qual título, usado frequentemente por Jesus para se referir a si mesmo, é tirado do Livro do profeta Daniel e enfatiza tanto sua humanidade quanto sua autoridade divina para julgar o mundo no fim dos tempos?",
        pistas: [
            "Este título era menos propenso a interpretações políticas e nacionalistas do que o título \"Messias\" na época de Jesus.",
            "Aponta para a sua missão de sofrimento e serviço, como descrito no livro de Isaías sobre o \"Servo Sofredor\".",
            "Em Daniel 7, é descrito alguém com este título que recebe de Deus \"poder, glória e realeza\" eternos."
        ],
        options: ["Filho de Deus", "Cordeiro de Deus", "Filho do Homem", "Rei dos Judeus"],
        answer: "Filho do Homem"
    },
    {
        question: "Qual conceito teológico descreve a relação eterna dentro da Trindade, onde o Pai gera o Filho, e do Pai e do Filho (ou do Pai através do Filho, na tradição oriental) procede o Espírito Santo?",
        pistas: [
            "Este termo distingue as Pessoas divinas não pelo que Elas são (pois todas são um único Deus), mas pela sua relação de origem umas com as outras.",
            "A Igreja Latina expressa a procedência do Espírito Santo com a palavra \"Filioque\" (\"e do Filho\"), um ponto de debate histórico com a Ortodoxia.",
            "São as \"procissões\" divinas que definem as Pessoas: a Geração (do Filho) e a Espiração (do Espírito Santo)."
        ],
        options: ["União Hipostática", "Consubstancialidade", "Relações de Oposição (ou Relações Trinitárias)", "Perichoresis"],
        answer: "Relações de Oposição (ou Relações Trinitárias)"
    },
    {
        question: "Como se chama a parte da Oração Eucarística que é um memorial, na qual a Igreja recorda a Paixão, Ressurreição e Ascensão de Cristo, cumprindo o mandamento \"Fazei isto em memória de mim\"?",
        pistas: [
            "Esta palavra vem do grego e significa \"lembrança\" ou \"memorial\".",
            "Geralmente começa com as palavras \"Celebrando, pois, a memória da morte e ressurreição do vosso Filho...\".",
            "É o momento em que a Igreja não apenas recorda, mas torna presente o sacrifício de Cristo, oferecendo-o ao Pai no Espírito Santo."
        ],
        options: ["Epiclese", "Anamnese", "Doxologia", "Intercessões"],
        answer: "Anamnese"
    },
    {
        question: "Quais são os dois sacramentos que, segundo o Catecismo, estão ordenados ao serviço da comunhão e da missão dos fiéis, conferindo uma graça especial para uma missão particular na Igreja?",
        pistas: [
            "Um confere o poder sagrado para o serviço do povo de Deus como bispo, presbítero ou diácono.",
            "O outro estabelece uma aliança perpétua e exclusiva entre um homem e uma mulher, para a comunhão dos cônjuges e a geração e educação dos filhos.",
            "Ambos são sacramentos que constroem o Povo de Deus, seja na sua estrutura hierárquica, seja na sua célula fundamental, a família."
        ],
        options: ["Batismo e Crisma", "Eucaristia e Penitência", "Ordem e Matrimônio", "Unção dos Enfermos e Batismo"],
        answer: "Ordem e Matrimônio"
    },
    {
        question: "Qual é o nome da tradução da Bíblia para o latim, realizada em grande parte por São Jerônimo no século IV, que se tornou a versão oficial da Igreja Católica por muitos séculos?",
        pistas: [
            "Seu nome significa \"de uso comum\" ou \"popular\", pois foi escrita na linguagem corrente da época.",
            "O Concílio de Trento a declarou como a versão \"autêntica\" para uso em liturgias, pregações e disputas teológicas.",
            "Para traduzir o Antigo Testamento, São Jerônimo se baseou nos textos originais em hebraico, um trabalho monumental para a sua época."
        ],
        options: ["Septuaginta", "Vulgata", "Peshitta", "Nova Vulgata"],
        answer: "Vulgata"
    },
    {
        question: "O sexto mandamento (\"Não pecar contra a castidade\") nos chama a viver uma virtude específica. Qual é o nome desta virtude que consiste na integração bem-sucedida da sexualidade na pessoa, unificando o ser corporal e espiritual do homem?",
        pistas: [
            "Esta virtude implica o domínio de si, um aprendizado para governar as próprias paixões em vez de ser dominado por elas.",
            "Varia sua forma de expressão conforme o estado de vida: na vida consagrada, se vive na continência; no matrimônio, se vive na fidelidade conjugal.",
            "É um dom de Deus, uma graça e um fruto do trabalho espiritual, que nos permite amar com um coração reto e indiviso."
        ],
        options: ["Temperança", "Pureza", "Castidade", "Fidelidade"],
        answer: "Castidade"
    },
    {
        question: "Qual sacramento é a porta de entrada para a vida cristã, nos tornando filhos de Deus e membros da Igreja?",
        pistas: [
            "É o primeiro dos sacramentos da iniciação cristã.",
            "Seu rito essencial envolve a água e a fórmula trinitária.",
            "Apaga o pecado original e todos os pecados pessoais, se houver."
        ],
        options: ["Confirmação", "Eucaristia", "Batismo", "Reconciliação"],
        answer: "Batismo"
    },
    {
        question: "Qual sacramento é o ápice da vida cristã, no qual recebemos o próprio Corpo e Sangue de Cristo, tornando-nos um com Ele?",
        pistas: [
            "É o sacramento que Jesus instituiu na Última Ceia.",
            "É a fonte e o cume de toda a vida cristã.",
            "É o alimento espiritual que nos fortalece na caminhada para a vida eterna."
        ],
        options: ["Batismo", "Confirmação", "Eucaristia", "Unção dos Enfermos"],
        answer: "Eucaristia"
    },
    {
        question: "Qual sacramento confere ao doente grave ou idoso uma graça especial de conforto, paz e coragem, unindo-o mais profundamente à Paixão de Cristo?",
        pistas: [
            "Não é um sacramento apenas para os moribundos, mas para aqueles que estão em perigo de morte por doença ou velhice.",
            "Seu rito essencial é a unção com óleo abençoado e a oração do sacerdote.",
            "Pode perdoar pecados se o doente não puder confessar-se, e restaurar a saúde se for para o bem da alma."
        ],
        options: ["Reconciliação", "Matrimônio", "Unção dos Enfermos", "Ordem"],
        answer: "Unção dos Enfermos"
    },
    {
        question: "Qual sacramento estabelece um vínculo sagrado e indissolúvel entre um homem e uma mulher, ordenado ao bem dos cônjuges e à procriação e educação dos filhos?",
        pistas: [
            "Foi instituído por Cristo e elevado à dignidade de sacramento.",
            "Os próprios cônjuges são os ministros deste sacramento.",
            "Sua validade exige o consentimento livre dos noivos e a ausência de impedimentos."
        ],
        options: ["Ordem", "Matrimônio", "Batismo", "Confirmação"],
        answer: "Matrimônio"
    },
    {
        question: "Qual sacramento confere o poder sagrado para exercer as funções de ensinar, santificar e governar o povo de Deus, em nome e com a autoridade de Cristo?",
        pistas: [
            "Possui três graus: episcopado, presbiterado e diaconato.",
            "É conferido pela imposição das mãos e oração consecratória do Bispo.",
            "Imprime um caráter indelével, por isso só pode ser recebido uma vez em cada grau."
        ],
        options: ["Confirmação", "Eucaristia", "Ordem", "Reconciliação"],
        answer: "Ordem"
    }
];

const lightningRoundQuestions = [
    {
        question: "Como se chama o momento da Missa em que o pão e o vinho se tornam o Corpo e Sangue de Cristo?",
        answer: "Consagração (ou Transubstanciação)"
    },
    {
        question: "Qual é o sacramento que perdoa o pecado original?",
        answer: "Batismo"
    },
    {
        question: "Quantos livros existem na Bíblia Católica?",
        answer: "73"
    },
    {
        question: "Qual é o primeiro mandamento?",
        answer: "Amar a Deus sobre todas as coisas"
    },
    {
        question: "Quantas Pessoas formam a Santíssima Trindade?",
        answer: "Três (Pai, Filho e Espírito Santo)"
    },
    {
        question: "Em qual festa litúrgica celebramos a vinda do Espírito Santo sobre os Apóstolos?",
        answer: "Pentecostes"
    },
    {
        question: "Qual era a profissão de São José, o pai adotivo de Jesus?",
        answer: "Carpinteiro"
    },
    {
        question: "Qual Pessoa da Trindade se encarnou, tornando-se homem?",
        answer: "O Filho (Jesus Cristo)"
    },
    {
        question: "Qual é a primeira parte da Missa?",
        answer: "Ritos Iniciais"
    },
    {
        question: "Quais são os dois sacramentos da cura?",
        answer: "Penitência (Confissão) e Unção dos Enfermos"
    },
    {
        question: "Qual dos quatro Evangelhos foi escrito por último e é considerado o mais teológico?",
        answer: "O Evangelho de São João"
    },
    {
        question: "Qual mandamento nos proíbe de roubar?",
        answer: "O Sétimo Mandamento (\"Não furtar\")"
    },
    {
        question: "No Credo, dizemos que Jesus está sentado à direita de quem?",
        answer: "Deus Pai Todo-Poderoso"
    },
    {
        question: "Cite um dos sete dons do Espírito Santo.",
        answer: "(Qualquer um destes: Sabedoria, Inteligência, Conselho, Fortaleza, Ciência, Piedade, Temor de Deus)"
    },
    {
        question: "Em qual cidade Jesus nasceu?",
        answer: "Belém"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let gamePhase = 'threePistas'; // 'threePistas' or 'lightningRound'
let currentPistaIndex = 0; // New variable to track current pista

const gameContainer = document.getElementById('game-container');

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    gamePhase = 'threePistas';
    currentPistaIndex = 0; // Reset pista index
    displayThreePistasQuestion();
}

function displayThreePistasQuestion() {
    if (currentQuestionIndex < threePistasQuestions.length) {
        const q = threePistasQuestions[currentQuestionIndex];
        gameContainer.innerHTML = `
            <div class="game-section">
                <h2>Rodada ${currentQuestionIndex + 1}</h2>
                <p class="question-text">${q.question}</p>
                <div id="pistas-container"></div>
                <button id="show-pista-button" class="next-button" onclick="showNextPista()">Mostrar Pista 1</button>
                <div class="options-container">
                    ${q.options.map(option => `<button class="option-button" onclick="checkAnswer('${option}', '${q.answer}')">${option}</button>`).join('')}
                </div>
                <p class="feedback" id="feedback-message"></p>
            </div>
            <div class="score-container">Pontuação: <span id="score">${score}</span></div>
        `;
        currentPistaIndex = 0; // Reset for new question
    } else {
        // All three pistas questions answered, move to lightning round
        gamePhase = 'lightningRound';
        currentQuestionIndex = 0;
        displayLightningRoundQuestion();
    }
}

function showNextPista() {
    const q = threePistasQuestions[currentQuestionIndex];
    const pistasContainer = document.getElementById('pistas-container');
    const showPistaButton = document.getElementById('show-pista-button');

    if (currentPistaIndex < q.pistas.length) {
        const newPista = document.createElement('p');
        newPista.className = 'pista';
        newPista.textContent = `Pista ${currentPistaIndex + 1}: ${q.pistas[currentPistaIndex]}`;
        pistasContainer.appendChild(newPista);
        currentPistaIndex++;
        if (currentPistaIndex < q.pistas.length) {
            showPistaButton.textContent = `Mostrar Pista ${currentPistaIndex + 1}`;
        } else {
            showPistaButton.style.display = 'none'; // Hide button after all pistas are shown
        }
    }
}

function checkAnswer(selectedOption, correctAnswer) {
    const feedbackMessage = document.getElementById('feedback-message');
    const optionButtons = document.querySelectorAll('.option-button');
    const showPistaButton = document.getElementById('show-pista-button');

    // Disable show pista button
    if (showPistaButton) {
        showPistaButton.disabled = true;
        showPistaButton.style.opacity = '0.5';
    }

    optionButtons.forEach(button => {
        button.disabled = true; // Disable buttons after selection
        if (button.textContent === correctAnswer) {
            button.style.backgroundColor = '#32cd32'; // Green for correct
        } else if (button.textContent === selectedOption) {
            button.style.backgroundColor = '#dc143c'; // Red for incorrect
        }
    });

    if (selectedOption === correctAnswer) {
        let pointsEarned = 0;
        switch (currentPistaIndex) {
            case 0: // No pistas shown (answered before showing any)
                pointsEarned = 10;
                break;
            case 1: // 1 pista shown
                pointsEarned = 8;
                break;
            case 2: // 2 pistas shown
                pointsEarned = 5;
                break;
            case 3: // 3 pistas shown
                pointsEarned = 3;
                break;
            default:
                pointsEarned = 0; // Should not happen
        }
        feedbackMessage.textContent = `Correto! 🎉 Você ganhou ${pointsEarned} pontos!`;
        feedbackMessage.className = 'feedback correct';
        score += pointsEarned;
    } else {
        feedbackMessage.textContent = `Errado. A resposta correta era: ${correctAnswer}`;
        feedbackMessage.className = 'feedback incorrect';
    }
    document.getElementById('score').textContent = score;

    // Add a next button
    const nextButton = document.createElement('button');
    nextButton.className = 'next-button';
    nextButton.textContent = 'Próxima Rodada';
    nextButton.onclick = () => {
        currentQuestionIndex++;
        displayThreePistasQuestion();
    };
    gameContainer.querySelector('.game-section').appendChild(nextButton);
}

function displayLightningRoundQuestion() {
    if (currentQuestionIndex < lightningRoundQuestions.length) {
        const q = lightningRoundQuestions[currentQuestionIndex];
        gameContainer.innerHTML = `
            <div class="game-section">
                <h2>Rodada Relâmpago: Pergunta ${currentQuestionIndex + 1}</h2>
                <p class="lightning-round-question">${q.question}</p>
                <button class="show-answer-button" onclick="showLightningRoundAnswer('${q.answer}')">Mostrar Resposta</button>
                <p class="lightning-round-answer" id="lightning-answer" style="display:none;"></p>
            </div>
            <div class="score-container">Pontuação: <span id="score">${score}</span></div>
        `;
    } else {
        endGame();
    }
}

function showLightningRoundAnswer(answer) {
    const lightningAnswer = document.getElementById('lightning-answer');
    lightningAnswer.textContent = `Resposta: ${answer}`;
    lightningAnswer.style.display = 'block';

    const showAnswerButton = document.querySelector('.show-answer-button');
    showAnswerButton.disabled = true;

    const nextButton = document.createElement('button');
    nextButton.className = 'next-button';
    nextButton.textContent = 'Próxima Pergunta';
    nextButton.onclick = () => {
        currentQuestionIndex++;
        displayLightningRoundQuestion();
    };
    gameContainer.querySelector('.game-section').appendChild(nextButton);
}

function endGame() {
    gameContainer.innerHTML = `
        <div class="game-section">
            <h2>Fim do Jogo!</h2>
            <p class="question-text">Sua pontuação final é: <span class="score-container">${score}</span></p>
            <button class="start-button" onclick="startGame()">Jogar Novamente</button>
        </div>
    `;
}

// Initial setup: display a start button
gameContainer.innerHTML = `
    <div class="game-section">
        <img src="/home/ubuntu/upload/search_images/kFLbIJ9FxUhu.jpg" alt="Espírito Santo" class="initial-screen-image">
        <h2>Bem-vindo ao Jogo de Revisão da Crisma!</h2>
        <p class="question-text">Prepare-se para testar seus conhecimentos sobre a fé católica com o Jogo das Três Pistas e a Rodada Relâmpago.</p>
        <button class="start-button" onclick="startGame()">Começar Jogo</button>
    </div>
`;


