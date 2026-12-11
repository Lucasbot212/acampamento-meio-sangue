/* ========================================
1. SELECIONANDO ELEMENTOS DO HTML
======================================== */

const telaInicial = document.getElementById("inicio");
const telaQuiz = document.getElementById("quiz");
const telaResultado = document.getElementById("resultado");

const botaoIniciar = document.getElementById("btn-iniciar");
const botaoReiniciar = document.getElementById("btn-reiniciar");

const elementoProgresso = document.getElementById("progresso");
const barraProgresso = document.getElementById("barra-progresso");
const elementoPergunta = document.getElementById("pergunta");
const elementoAlternativas = document.getElementById("alternativas");

const elementoTituloDeus = document.getElementById("titulo-deus");
const elementoNotaEspecial = document.getElementById("nota-especial");
const elementoEssenciaDeus = document.getElementById("essencia-deus");
const elementoAfinidades = document.getElementById("afinidades-secundarias");
const elementoMbti = document.getElementById("tipo-mbti");

const portaoAcampamento = document.getElementById("portao-acampamento");
const cenaQuiron = document.getElementById("cena-quiron");
const botaoEntrarAcampamento = document.getElementById("btn-entrar-acampamento");
const imgQuiron = document.getElementById("img-quiron");
const falaQuiron = document.getElementById("fala-quiron");
const elementoImagemDeus = document.getElementById("imagem-deus");

let audioAtual = null;

function tocarSom(caminhoAudio, volume = 0.7) {
    if (audioAtual) {
        audioAtual.pause();
        audioAtual.currentTime = 0;
    }
    audioAtual = new Audio(caminhoAudio);
    audioAtual.volume = volume;
    audioAtual.play().catch(function (erro) {
        console.warn("Não foi possível tocar o áudio:", caminhoAudio, erro);
    });
}

/* ========================================
2. PERFIL DOS 20 DEUSES
======================================== */

const perfisDeuses = {
    Zeus: {
        titulo: "Filho(a) de Zeus",
        imagem: "assets/images/imagesolimpianos/Zeus1.jpg",
        som: "assets/musicas/Zeus-vocal.mp3",
        essencia: "Autoridade, ordem e protagonismo. Você nasceu para liderar, assumir o comando nos momentos decisivos e manter o mundo de pé."
    },
    Hera: {
        titulo: "Campeão ou Campeã de Hera",
        imagem: "assets/images/imagesolimpianos/Hera1.jpg",
        som: "assets/musicas/Hera-calmante.mp3",
        essencia: "Família, lealdade, elegância e soberania. Sua palavra é sagrada, e você protege quem escolheu como seu até o fim."
    },
    Poseidon: {
        titulo: "Filho(a) de Poseidon",
        imagem: "assets/images/imagesolimpianos/Poseidon.jpg",
        som: "assets/musicas/Poseidon-musica.mp3",
        essencia: "Emoção intensa, instinto e oportunismo. Imprevisível como o mar, você segue o ritmo da maré e age pelo que sente."
    },
    Deméter: {
        titulo: "Filho(a) de Deméter",
        imagem: "assets/images/imagesolimpianos/Demeter.jpg",
        som: "assets/musicas/Demeter-natureza.mp3",
        essencia: "Cuidado, sustento e paciência. Você é a base que mantém todos vivos, acolhidos e de pé quando a tempestade passa."
    },
    Ares: {
        titulo: "Filho(a) de Ares",
        imagem: "assets/images/imagesolimpianos/Ares.jpg",
        som: "assets/musicas/Ares-espada.mp3",
        essencia: "Ação direta, força e coragem bruta. Você não foge do conflito: vai direto à raiz do problema e resolve na linha de frente."
    },
    Atena: {
        titulo: "Filho(a) de Atena",
        imagem: "assets/images/imagesolimpianos/Atena.jpg",
        som: "assets/musicas/Atena-orquestra.mp3",
        essencia: "Estratégia, frieza e eficiência. Sua mente enxerga três movimentos à frente e encontra a melhor solução mesmo sob pressão."
    },
    Apolo: {
        titulo: "Filho(a) de Apolo",
        imagem: "assets/images/imagesolimpianos/Apolo.jpg",
        som: "assets/musicas/Apolo-lira.mp3",
        essencia: "Verdade, talento e excelência. Você busca a luz da clareza, a perfeição no que cria e o brilho do reconhecimento."
    },
    Ártemis: {
        titulo: "Caçador(a) / Companheiro(a) da Caça de Ártemis",
        imagem: "assets/images/imagesolimpianos/Ártemis.jpg",
        som: "assets/musicas/Artemis-chifrecaca.mp3",
        essencia: "Liberdade, independência e renúncia ao desejo. Seu caminho pertence apenas a você, à lua e àqueles que marcham ao seu lado."
    },
    Hefesto: {
        titulo: "Filho(a) de Hefesto",
        imagem: "assets/images/imagesolimpianos/Hefesto.jpg",
        som: "assets/musicas/Hefesto-fogocrepitando.mp3",
        essencia: "Ofício, trabalho silencioso e resiliência. Enquanto outros falam, você constrói ferramentas e soluções que resistem a tudo."
    },
    Afrodite: {
        titulo: "Filho(a) de Afrodite",
        imagem: "assets/images/imagesolimpianos/Afrodite1.jpg",
        som: "assets/musicas/Afrodite-voice.mp3",
        essencia: "Conexão, beleza e paixão. Você entende os laços invisíveis do coração humano e sabe exatamente o que faz a alma despertar."
    },
    Hermes: {
        titulo: "Filho(a) de Hermes",
        imagem: "assets/images/imagesolimpianos/Hermes.jpg",
        som: "assets/musicas/Hermes-musica.mp3",
        essencia: "Lábia, astúcia e movimento. Sempre um passo à frente, você encontra atalhos, abre portas e transforma qualquer situação a seu favor."
    },
    Dionísio: {
        titulo: "Filho(a) de Dionísio",
        imagem: "assets/images/imagesolimpianos/Dionisio.jpg",
        som: "assets/musicas/Dionisio-musica.mp3",
        essencia: "Celebração, êxtase e liberdade dos sentidos. Você lembra ao mundo que viver é sentir intensamente e quebrar correntes."
    },
    Hades: {
        titulo: "Filho(a) de Hades",
        imagem: "assets/images/imagesolimpianos/Hades1.jpg",
        som: "assets/musicas/Hades-horror.mp3",
        essencia: "Introspecção, rancor justo e o que se guarda. Silencioso e profundo, você observa tudo, nada esquece e valoriza o que realmente dura."
    },
    Íris: {
        titulo: "Filho(a) de Íris",
        imagem: "assets/images/imagesolimpianos/Iris.jpg",
        som: "assets/musicas/Iris-arco.mp3",
        essencia: "Mediação, neutralidade e esperança. Você é a ponte entre mundos opostos, trazendo equilíbrio e diálogo onde há guerra."
    },
    Hipnos: {
        titulo: "Filho(a) de Hipnos",
        imagem: "assets/images/imagesolimpianos/Hipnos.jpg",
        som: "assets/musicas/Hipnos-orquestra.mp3",
        essencia: "Calma, desapego e mundo interior. Imune à pressa do mundo, você encontra paz e clareza onde os outros só veem caos."
    },
    Nêmesis: {
        titulo: "Filho(a) de Nêmesis",
        imagem: "assets/images/imagesolimpianos/Nemesis.jpg",
        som: "assets/musicas/Nemesis-musica.mp3",
        essencia: "Equilíbrio, retribuição e responsabilidade. Você garante que a balança nunca penda injustamente e que cada um colha o que plantou."
    },
    Nike: {
        titulo: "Filho(a) de Nike",
        imagem: "assets/images/imagesolimpianos/Nike.jpg",
        som: "assets/musicas/Nike-vitoria.mp3",
        essencia: "Competição, disciplina e mérito. Para você, a vitória não é sorte: é conquistada com treino, suor e superação."
    },
    Hebe: {
        titulo: "Filho(a) de Hebe",
        imagem: "assets/images/imagesolimpianos/Hebe.jpg",
        som: "assets/musicas/Hebe-som.mp3",
        essencia: "Juventude, leveza e recomeço. Você renova as energias ao seu redor e encara cada dia como uma nova chance de viver o agora."
    },
    Tique: {
        titulo: "Filho(a) de Tique",
        imagem: "assets/images/imagesolimpianos/Tique.jpg",
        som: "assets/musicas/tyche-musica.mp3",
        essencia: "Acaso, improviso e apostas. Você confia na sorte, abraça o inesperado e sabe virar o jogo quando a roda gira."
    },
    Hécate: {
        titulo: "Filho(a) de Hécate",
        imagem: "assets/images/imagesolimpianos/Hecate.jpg",
        som: "assets/musicas/Hecate-voice.mp3",
        essencia: "Mistério, magia, escolhas e encruzilhadas. Você enxerga além dos véus e domina os segredos que permanecem ocultos aos demais."
    }
};

/* ========================================
   BANCO DE PERGUNTAS (40 PERGUNTAS)

   Cada alternativa tem:
   - texto: o que aparece no botão
   - pontos: { Deus: 3, Deus: 2, Deus: 1 }
   - personalidade: letra do MBTI (E/I, S/N, T/F, J/P)
   - marcadores: lista de nomes ("coroa", "amor", "lua")
       coroa -> regra da Hera | amor e lua -> regra da Ártemis

   As letras são contadas por eixo, então a ORDEM das
   perguntas não importa mais: dá para reordenar ou
   adicionar perguntas sem quebrar o cálculo do MBTI.
======================================== */

 const perguntas = [
    // BLOCO 1 — ENERGIA (E/I)
    {
        pergunta: "Uma briga explode no refeitório entre dois chalés. Ninguém te chamou. O que você faz?",
        alternativas: [
            { texto: "Observa em silêncio, descobre quem realmente ganha com essa briga e só intervém quando sua palavra puder decidir o desfecho.", pontos: { Atena: 3, Hécate: 2, Hermes: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Toma o lado de quem você gosta, mesmo sem saber a história toda. Quem é seu, é seu.", pontos: { Poseidon: 3, Tique: 2, Ares: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Entra no meio e encerra aquilo do jeito mais rápido, nem que sobre um soco pra você.", pontos: { Ares: 3, Nêmesis: 2, Poseidon: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Pega sua bandeja e sai. Conflito alheio drena uma energia que você não tem pra gastar.", pontos: { Hipnos: 3, Ártemis: 2, Hades: 1 }, personalidade: "I", marcadores: [] }
        ]
    },
    {
        pergunta: "Depois de um dia inteiro cercado de gente, como você se sente de verdade?",
        alternativas: [
            { texto: "Aceso. Quero transformar isso em música, conversa, qualquer coisa que as pessoas sintam.", pontos: { Apolo: 3, Afrodite: 2, Ártemis: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Precisando de mato, silêncio e distância. Gente demais me faz sentir presa.", pontos: { Ártemis: 3, Hipnos: 2, Apolo: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Depende de quem estava lá. Se houve conexão de verdade, saio cheio; se não, vazio.", pontos: { Afrodite: 3, Dionísio: 2, Hebe: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Com a cabeça cheia do que percebi e ninguém mais notou: olhares, mentiras, segredos.", pontos: { Hécate: 3, Hades: 2, Nêmesis: 1 }, personalidade: "I", marcadores: [] }
        ]
    },
    {
        pergunta: "Você ganhou uma tarde livre, sem missão nenhuma. Qual cenário é mais “você”?",
        alternativas: [
            { texto: "Cuidar de algo que cresce devagar: uma horta, um projeto, alguém que precisa de mim.", pontos: { Deméter: 3, Hera: 2, Hefesto: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Juntar todo mundo numa festa improvisada que ninguém vai esquecer.", pontos: { Dionísio: 3, Hebe: 2, Íris: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Sair sem rumo com os amigos e topar qualquer coisa que aparecer. Juventude é pra ser vivida.", pontos: { Hebe: 3, Apolo: 2, Afrodite: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Planejar em silêncio meu próximo grande passo. Quem lidera pensa antes de aparecer.", pontos: { Zeus: 3, Nike: 2, Hera: 1 }, personalidade: "I", marcadores: [] }
        ]
    },
    {
        pergunta: "Num grupo novo, que papel você acaba ocupando sem perceber?",
        alternativas: [
            { texto: "O de quem conhece todo mundo em dois dias, faz as pontes e sabe de todas as novidades.", pontos: { Hermes: 3, Íris: 2, Atena: 1 }, personalidade: "E", marcadores: [] },
            { texto: "O de quem fica no canto fazendo o trabalho de verdade enquanto os outros falam.", pontos: { Hefesto: 3, Atena: 2, Deméter: 1 }, personalidade: "I", marcadores: [] },
            { texto: "O de quem acalma os ânimos, leva recado entre os lados e evita que tudo desande.", pontos: { Íris: 3, Hermes: 2, Dionísio: 1 }, personalidade: "E", marcadores: [] },
            { texto: "O de quem observa quem merece confiança antes de se comprometer; e, quando se compromete, é para sempre.", pontos: { Hera: 3, Deméter: 2, Zeus: 1 }, personalidade: "I", marcadores: ["coroa"] }
        ]
    },
    {
        pergunta: "Você perde uma competição que queria muito. Nas horas seguintes, você…",
        alternativas: [
            { texto: "Pede revanche na hora, na frente de todo mundo.", pontos: { Nike: 3, Ares: 2, Tique: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Lembra exatamente quem trapaceou ou te prejudicou. Isso não vai ficar assim.", pontos: { Nêmesis: 3, Zeus: 2, Hécate: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Dá de ombros em voz alta: “Hoje não era meu dia.” Amanhã a roda gira.", pontos: { Tique: 3, Poseidon: 2, Nike: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Vai dormir. Literalmente. O mundo parece melhor depois de um bom descanso.", pontos: { Hipnos: 3, Ártemis: 2, Hades: 1 }, personalidade: "I", marcadores: [] }
        ]
    },
    {
        pergunta: "Alguém do seu grupo trai a confiança de todos. Você é o líder. O que faz?",
        alternativas: [
            { texto: "Expõe a traição na frente de todos. Autoridade que não pune vira piada.", pontos: { Zeus: 3, Nike: 2, Hera: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Resolve em particular, mas deixa claro que aquela pessoa nunca mais terá o mesmo lugar. Lealdade é sagrada.", pontos: { Hera: 3, Deméter: 2, Zeus: 1 }, personalidade: "I", marcadores: ["coroa"] },
            { texto: "Não grita, não faz cena: só anota. Um dia a conta chega, e você não esquece.", pontos: { Hades: 3, Hefesto: 2, Hipnos: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Chama a pessoa pra conversar, porque quase toda traição nasce de alguém que se sentiu deixado de lado.", pontos: { Afrodite: 3, Dionísio: 2, Hebe: 1 }, personalidade: "E", marcadores: [] }
        ]
    },
    {
        pergunta: "São três da manhã e você não consegue dormir. O que você faz?",
        alternativas: [
            { texto: "Vai atrás de quem também está acordado. A noite revela as pessoas como elas realmente são.", pontos: { Hécate: 3, Hades: 2, Nêmesis: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Aceita a insônia em paz e deixa a mente flutuar até o sono voltar.", pontos: { Hipnos: 3, Ártemis: 2, Hades: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Anda sozinho pelo acampamento escuro. Gosta de ser a única pessoa acordada no mundo.", pontos: { Hades: 3, Hefesto: 2, Hipnos: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Levanta e vai treinar; se encontrar alguém acordado, desafia.", pontos: { Nike: 3, Ares: 2, Tique: 1 }, personalidade: "E", marcadores: [] }
        ]
    },
    {
        pergunta: "Seu time está perdendo a Captura da Bandeira. Faltam cinco minutos.",
        alternativas: [
            { texto: "Você para, enxerga o padrão do adversário e muda o plano inteiro em segundos.", pontos: { Atena: 3, Hécate: 2, Hermes: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Você confia no instinto: vê uma brecha e se joga, mesmo sem avisar ninguém.", pontos: { Poseidon: 3, Tique: 2, Ares: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Você grita “comigo!” e lidera uma investida direta contra a defesa deles.", pontos: { Ares: 3, Nêmesis: 2, Poseidon: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Você protege quem está ferido e garante que ninguém do time fique para trás.", pontos: { Deméter: 3, Hera: 2, Hefesto: 1 }, personalidade: "I", marcadores: [] }
        ]
    },
    {
        pergunta: "Quando você quer ser notado, como faz?",
        alternativas: [
            { texto: "Com algo que criei sozinho: uma música, um texto, uma arte que fala por mim.", pontos: { Apolo: 3, Afrodite: 2, Ártemis: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Não quero ser notado. Quero ser livre, e quem quiser me acompanhar que corra.", pontos: { Ártemis: 3, Hipnos: 2, Apolo: 1 }, personalidade: "I", marcadores: [] },
            { texto: "Com presença e charme. Sei exatamente como entrar num lugar.", pontos: { Afrodite: 3, Dionísio: 2, Hebe: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Com uma boa história, uma piada na hora certa ou um truque que ninguém esperava.", pontos: { Hermes: 3, Íris: 2, Atena: 1 }, personalidade: "E", marcadores: [] }
        ]
    },
    {
        pergunta: "Numa festa, onde você geralmente está?",
        alternativas: [
            { texto: "Perto da cozinha, cuidando pra que todo mundo coma e esteja bem.", pontos: { Deméter: 3, Hera: 2, Hefesto: 1 }, personalidade: "I", marcadores: [] },
            { texto: "No centro. Eu sou a festa; se ela morreu, é porque fui embora.", pontos: { Dionísio: 3, Hebe: 2, Íris: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Dançando, rindo, fazendo amizade com estranhos e esquecendo que tenho problemas.", pontos: { Hebe: 3, Apolo: 2, Afrodite: 1 }, personalidade: "E", marcadores: [] },
            { texto: "Num canto, observando. Festas mostram quem as pessoas são de verdade.", pontos: { Hécate: 3, Hades: 2, Nêmesis: 1 }, personalidade: "I", marcadores: [] }
        ]
    },

    // BLOCO 2 — PERCEPÇÃO (S/N)
    {
        pergunta: "Você recebe uma profecia enigmática. Qual é sua primeira reação?",
        alternativas: [
            { texto: "Leio palavra por palavra e penso no que cada uma significa na prática: lugar, prazo, pessoas.", pontos: { Hefesto: 3, Atena: 2, Deméter: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Procuro alguém que já viveu algo parecido. Informação boa vem de gente.", pontos: { Hermes: 3, Íris: 2, Atena: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Sinto o tom geral dela e confio que o sentido vai se revelar no caminho.", pontos: { Íris: 3, Hermes: 2, Dionísio: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Não penso demais. O destino escreve o que quiser; eu vou vivendo.", pontos: { Hipnos: 3, Ártemis: 2, Hades: 1 }, personalidade: "N", marcadores: [] }
        ]
    },
    {
        pergunta: "Diante de um problema que ninguém conseguiu resolver, você tende a…",
        alternativas: [
            { texto: "Acreditar no esforço: treino, persistência e repetição vencem qualquer coisa.", pontos: { Nike: 3, Ares: 2, Tique: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Procurar a injustiça escondida. Alguém está levando vantagem indevida nisso.", pontos: { Nêmesis: 3, Zeus: 2, Hécate: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Tentar algo improvável. Às vezes a solução é uma aposta que ninguém teve coragem de fazer.", pontos: { Tique: 3, Poseidon: 2, Nike: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Reunir os fatos, desmontar o problema em partes e confiar só no que dá pra comprovar.", pontos: { Atena: 3, Hécate: 2, Hermes: 1 }, personalidade: "S", marcadores: [] }
        ]
    },
    {
        pergunta: "Quando você pensa no seu futuro, o que aparece primeiro?",
        alternativas: [
            { texto: "Um lugar onde eu mande no meu próprio destino, e talvez no de outros.", pontos: { Zeus: 3, Nike: 2, Hera: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Uma casa, uma família (de sangue ou escolhida) e uma mesa cheia.", pontos: { Hera: 3, Deméter: 2, Zeus: 1 }, personalidade: "S", marcadores: ["coroa"] },
            { texto: "Algo que ninguém pode tirar de mim: o que é meu, conquistado e bem guardado.", pontos: { Hades: 3, Hefesto: 2, Hipnos: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Experiências. Não sei onde vou estar, só quero que seja intenso.", pontos: { Dionísio: 3, Hebe: 2, Íris: 1 }, personalidade: "N", marcadores: [] }
        ]
    },
    {
        pergunta: "Numa obra de arte, o que te prende?",
        alternativas: [
            { texto: "A técnica: a perfeição do traço, a afinação, o esforço por trás.", pontos: { Apolo: 3, Afrodite: 2, Ártemis: 1 }, personalidade: "S", marcadores: [] },
            { texto: "O que ela diz sobre liberdade e natureza, o selvagem que não cabe em moldura.", pontos: { Ártemis: 3, Hipnos: 2, Apolo: 1 }, personalidade: "N", marcadores: [] },
            { texto: "O desejo que ela desperta. Se não me arrepiou, não funcionou.", pontos: { Afrodite: 3, Dionísio: 2, Hebe: 1 }, personalidade: "N", marcadores: ["amor"] },
            { texto: "O detalhe acidental: o borrão sem querer que virou a melhor parte da obra.", pontos: { Tique: 3, Poseidon: 2, Nike: 1 }, personalidade: "S", marcadores: [] }
        ]
    },
    {
        pergunta: "Você entra num templo abandonado. O que chama sua atenção primeiro?",
        alternativas: [
            { texto: "As rotas de fuga, as passagens e onde estaria a vantagem tática.", pontos: { Atena: 3, Hécate: 2, Hermes: 1 }, personalidade: "S", marcadores: [] },
            { texto: "O ambiente: a umidade, o som, a sensação do lugar na pele.", pontos: { Poseidon: 3, Tique: 2, Ares: 1 }, personalidade: "S", marcadores: [] },
            { texto: "O que destruiu esse lugar. Quero achar a causa e enfrentá-la.", pontos: { Ares: 3, Nêmesis: 2, Poseidon: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Os símbolos nas paredes. Há um segredo aqui, e eu vou desvendá-lo.", pontos: { Hécate: 3, Hades: 2, Nêmesis: 1 }, personalidade: "N", marcadores: [] }
        ]
    },
    {
        pergunta: "Que tipo de conhecimento você mais valoriza?",
        alternativas: [
            { texto: "Saber cuidar: ciclos da terra, ofícios, coisas que alimentam gente de verdade.", pontos: { Deméter: 3, Hera: 2, Hefesto: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Saber se libertar: o que a arte, a loucura e o êxtase ensinam e os livros não.", pontos: { Dionísio: 3, Hebe: 2, Íris: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Saber recomeçar: olhar o mundo como se fosse a primeira vez.", pontos: { Hebe: 3, Apolo: 2, Afrodite: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Saber construir: mecanismos e ferramentas que funcionam quando todo o resto falha.", pontos: { Hefesto: 3, Atena: 2, Deméter: 1 }, personalidade: "S", marcadores: [] }
        ]
    },
    {
        pergunta: "Você precisa dar uma notícia difícil a alguém. Como faz?",
        alternativas: [
            { texto: "Encontro um jeito esperto de dizer, com leveza e um pouco de lábia.", pontos: { Hermes: 3, Íris: 2, Atena: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Escrevo, reescrevo, testo. Prefiro a mensagem perfeita, nos mínimos detalhes.", pontos: { Hefesto: 3, Atena: 2, Deméter: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Digo com cuidado e neutralidade, sem tomar partido. Sou só a ponte.", pontos: { Íris: 3, Hermes: 2, Dionísio: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Digo exatamente o que a pessoa merece ouvir, nem mais, nem menos.", pontos: { Nêmesis: 3, Zeus: 2, Hécate: 1 }, personalidade: "N", marcadores: [] }
        ]
    },
    {
        pergunta: "O que é “sorte” para você?",
        alternativas: [
            { texto: "Algo que se constrói. Sorte é preparo encontrando oportunidade.", pontos: { Nike: 3, Ares: 2, Tique: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Uma balança. Quem tem sorte demais um dia paga a conta.", pontos: { Nêmesis: 3, Zeus: 2, Hécate: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Uma força real e caprichosa, e eu costumo estar do lado bom dela.", pontos: { Tique: 3, Poseidon: 2, Nike: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Uma boa noite de sono e uma manhã sem problemas. O resto é exagero.", pontos: { Hipnos: 3, Dionísio: 2, Ártemis: 1 }, personalidade: "S", marcadores: [] }
        ]
    },
    {
        pergunta: "Qual destes mistérios mais te fascina?",
        alternativas: [
            { texto: "O que existe entre os mundos: encruzilhadas, magia, véus.", pontos: { Hécate: 3, Íris: 2, Hefesto: 1 }, personalidade: "N", marcadores: [] },
            { texto: "O que acontece com a mente quando dormimos.", pontos: { Hipnos: 3, Dionísio: 2, Ártemis: 1 }, personalidade: "N", marcadores: [] },
            { texto: "O que a terra guarda: ossos, tesouros, histórias enterradas.", pontos: { Hades: 3, Hefesto: 2, Hipnos: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Nenhum. Prefiro a verdade simples e clara, o que é real e dá pra ver.", pontos: { Apolo: 3, Afrodite: 2, Ártemis: 1 }, personalidade: "S", marcadores: [] }
        ]
    },
    {
        pergunta: "No meio de um combate, onde está o seu foco?",
        alternativas: [
            { texto: "Em antecipar três movimentos à frente.", pontos: { Atena: 3, Nêmesis: 2, Zeus: 1 }, personalidade: "N", marcadores: [] },
            { texto: "Em ler o fluxo: o ritmo, a maré, o momento certo.", pontos: { Poseidon: 3, Tique: 2, Ares: 1 }, personalidade: "N", marcadores: [] },
            { texto: "No corpo, na arma, no golpe. Agora.", pontos: { Ares: 3, Nêmesis: 2, Poseidon: 1 }, personalidade: "S", marcadores: [] },
            { texto: "Em manter o time de pé e animado, mesmo exausto.", pontos: { Hebe: 3, Apolo: 2, Afrodite: 1 }, personalidade: "S", marcadores: [] }
        ]
    },

    // BLOCO 3 — DECISÃO (T/F)
    {
        pergunta: "Alguém que você ama fez algo errado, e a verdade só aparece se você falar. Você…",
        alternativas: [
            { texto: "Fala. A verdade é a verdade, mesmo quando dói.", pontos: { Apolo: 3, Hermes: 2, Afrodite: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Conversa a sós e dá à pessoa a chance de se entregar sozinha. Honra é uma escolha.", pontos: { Ártemis: 3, Hipnos: 2, Apolo: 1 }, personalidade: "F", marcadores: [] },
            { texto: "Protege a pessoa. Quem eu amo vem antes das regras.", pontos: { Afrodite: 3, Hera: 2, Apolo: 1 }, personalidade: "F", marcadores: [] },
            { texto: "Pesa o que é melhor para o grupo e decide como juiz. A palavra final é sua.", pontos: { Zeus: 3, Nike: 2, Hera: 1 }, personalidade: "T", marcadores: [] }
        ]
    },
    {
        pergunta: "Um amigo e uma regra importante entram em choque. Você fica com…",
        alternativas: [
            { texto: "A regra. Sem ordem, tudo desmorona, inclusive as amizades.", pontos: { Zeus: 3, Poseidon: 2, Atena: 1 }, personalidade: "T", marcadores: [] },
            { texto: "O amigo, se ele for parte da minha família. Lealdade a quem é meu é inegociável.", pontos: { Hera: 3, Deméter: 2, Zeus: 1 }, personalidade: "F", marcadores: ["coroa"] },
            { texto: "Nenhum dos dois: fico com a verdade nua, mesmo que isso me isole.", pontos: { Hades: 3, Zeus: 2, Nêmesis: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Tento mediar uma saída em que ninguém precise perder.", pontos: { Íris: 3, Hermes: 2, Dionísio: 1 }, personalidade: "F", marcadores: [] }
        ]
    },
    {
        pergunta: "Ao ver alguém sofrendo, qual é sua reação mais honesta?",
        alternativas: [
            { texto: "Pergunto o que precisa ser feito e faço. Eu cuido com as mãos, não com discursos.", pontos: { Deméter: 3, Hebe: 2, Hera: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Arrasto a pessoa pra fora daquilo: música, dança, uma noite pra esquecer.", pontos: { Dionísio: 3, Tique: 2, Poseidon: 1 }, personalidade: "F", marcadores: [] },
            { texto: "Abraço e lembro que ainda há muita coisa boa pela frente.", pontos: { Hebe: 3, Deméter: 2, Íris: 1 }, personalidade: "F", marcadores: [] },
            { texto: "Quero entender a causa. Tem algo escondido por trás dessa dor, e eu vou descobrir.", pontos: { Hécate: 3, Íris: 2, Hefesto: 1 }, personalidade: "T", marcadores: [] }
        ]
    },
    {
        pergunta: "Para você, justiça é…",
        alternativas: [
            { texto: "Equilíbrio: cada um recebe exatamente o que causou.", pontos: { Nêmesis: 3, Atena: 2, Hades: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Dar uma segunda chance. Todo mundo merece que a sorte vire ao menos uma vez.", pontos: { Tique: 3, Nike: 2, Hermes: 1 }, personalidade: "F", marcadores: [] },
            { texto: "Recompensar quem se esforçou. Quem lutou mais, merece mais.", pontos: { Nike: 3, Ártemis: 2, Ares: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Proteger quem é indefeso e caçar quem ataca os mais fracos.", pontos: { Ártemis: 3, Hécate: 2, Hipnos: 1 }, personalidade: "F", marcadores: [] }
        ]
    },
    {
        pergunta: "Seu projeto está quase pronto, mas um colega errou e vai atrasar tudo. Você…",
        alternativas: [
            { texto: "Refaz a parte dele à noite, em silêncio. Prefiro consertar a explicar.", pontos: { Hefesto: 3, Ares: 2, Hécate: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Acha um atalho criativo, nem tão “certinho”, mas que entrega no prazo.", pontos: { Hermes: 3, Apolo: 2, Tique: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Conversa com ele com calma, sem culpar ninguém. Pessoas antes de prazos.", pontos: { Íris: 3, Hipnos: 2, Hebe: 1 }, personalidade: "F", marcadores: [] },
            { texto: "Refaz junto com ele, ensinando com paciência. Quem cuida, colhe depois.", pontos: { Deméter: 3, Hebe: 2, Hera: 1 }, personalidade: "F", marcadores: [] }
        ]
    },
    {
        pergunta: "Quando você sente raiva de verdade, o que acontece?",
        alternativas: [
            { texto: "Fico gelado. Penso no melhor movimento e espero a hora certa.", pontos: { Atena: 3, Nêmesis: 2, Zeus: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Viro tempestade. Sinto tudo, e todo mundo sente comigo.", pontos: { Poseidon: 3, Hades: 2, Dionísio: 1 }, personalidade: "F", marcadores: [] },
            { texto: "Vou direto em quem causou e resolvo, sem pensar em quem se machuca no caminho.", pontos: { Ares: 3, Hefesto: 2, Nike: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Me desligo. Me afasto e espero a raiva se dissolver sozinha.", pontos: { Hipnos: 3, Dionísio: 2, Ártemis: 1 }, personalidade: "F", marcadores: [] }
        ]
    },
    {
        pergunta: "O que te machuca mais?",
        alternativas: [
            { texto: "Ser considerado medíocre naquilo em que sou bom.", pontos: { Apolo: 3, Hermes: 2, Afrodite: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Perder minha liberdade por causa de outra pessoa.", pontos: { Ártemis: 3, Hécate: 2, Hipnos: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Ser rejeitado por quem eu desejo.", pontos: { Afrodite: 3, Hera: 2, Apolo: 1 }, personalidade: "F", marcadores: ["amor"] },
            { texto: "Ser zombado por algo em mim que eu não escolhi.", pontos: { Hefesto: 3, Ares: 2, Hécate: 1 }, personalidade: "F", marcadores: [] }
        ]
    },
    {
        pergunta: "Numa decisão importante para sua família ou grupo, o que pesa mais?",
        alternativas: [
            { texto: "O que vai sustentar todos a longo prazo: comida na mesa, segurança, estabilidade.", pontos: { Deméter: 3, Hebe: 2, Hera: 1 }, personalidade: "T", marcadores: [] },
            { texto: "A alegria. Se ninguém vai ser feliz com isso, de que adianta?", pontos: { Dionísio: 3, Tique: 2, Poseidon: 1 }, personalidade: "F", marcadores: [] },
            { texto: "A esperança dos mais novos, que ainda têm tudo pela frente.", pontos: { Hebe: 3, Deméter: 2, Íris: 1 }, personalidade: "F", marcadores: [] },
            { texto: "A posição e a honra da família diante dos outros. Nosso nome importa.", pontos: { Hera: 3, Afrodite: 2, Deméter: 1 }, personalidade: "T", marcadores: ["coroa"] }
        ]
    },
    {
        pergunta: "Um inimigo derrotado pede misericórdia. Você…",
        alternativas: [
            { texto: "Concede, mas em público, para que todos vejam quem tem o poder.", pontos: { Zeus: 3, Poseidon: 2, Atena: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Poupa, se ele jurar lealdade. Quem se ajoelha hoje pode ser da família amanhã.", pontos: { Hera: 3, Afrodite: 2, Deméter: 1 }, personalidade: "F", marcadores: ["coroa"] },
            { texto: "Dá a ele exatamente o destino que merece. Nem mais, nem menos.", pontos: { Nêmesis: 3, Atena: 2, Hades: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Deixa ele viver. Você sabe o que é ser desprezado e esquecido.", pontos: { Hades: 3, Zeus: 2, Nêmesis: 1 }, personalidade: "F", marcadores: [] }
        ]
    },
    {
        pergunta: "Você ganhou algo por puro acaso, enquanto alguém que se esforçou mais perdeu. Você…",
        alternativas: [
            { texto: "Recusa. Não conseguiria me olhar no espelho com uma vitória que não é minha.", pontos: { Nike: 3, Ártemis: 2, Ares: 1 }, personalidade: "F", marcadores: [] },
            { texto: "Devolve a quem merece. Equilíbrio antes de tudo.", pontos: { Nêmesis: 3, Atena: 2, Hades: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Aceita sem culpa. A roda gira, e hoje foi a minha vez.", pontos: { Tique: 3, Nike: 2, Hermes: 1 }, personalidade: "T", marcadores: [] },
            { texto: "Aceita, mas divide com quem você gosta. O que importa é o que você sente sobre aquilo.", pontos: { Poseidon: 3, Hades: 2, Dionísio: 1 }, personalidade: "F", marcadores: [] }
        ]
    },

    // BLOCO 4 — ESTILO DE VIDA (J/P)
    {
        pergunta: "Como você encara regras?",
        alternativas: [
            { texto: "São o que mantém o mundo de pé. Eu as faço e as cumpro.", pontos: { Zeus: 3, Poseidon: 2, Atena: 1 }, personalidade: "J", marcadores: [] },
            { texto: "São sugestões criativas. Sempre existe uma brecha.", pontos: { Hermes: 3, Apolo: 2, Tique: 1 }, personalidade: "P", marcadores: [] },
            { texto: "São ferramentas: uso as que funcionam e conserto as que estão quebradas.", pontos: { Hefesto: 3, Ares: 2, Hécate: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Prefiro acordos. Combinar com as pessoas funciona melhor que impor.", pontos: { Íris: 3, Hipnos: 2, Hebe: 1 }, personalidade: "P", marcadores: [] }
        ]
    },
    {
        pergunta: "Você recebe uma missão com três dias de prazo. Como se organiza?",
        alternativas: [
            { texto: "Plano completo no primeiro dia, com rotas e planos B e C.", pontos: { Atena: 3, Nêmesis: 2, Zeus: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Vou sentindo o caminho e decido conforme a maré.", pontos: { Poseidon: 3, Hades: 2, Dionísio: 1 }, personalidade: "P", marcadores: [] },
            { texto: "Treino, preparo as armas e marcho no horário. Disciplina de soldado.", pontos: { Ares: 3, Hefesto: 2, Nike: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Deixo espaço pro acaso. As melhores chances aparecem quando você não tenta controlar tudo.", pontos: { Tique: 3, Nike: 2, Hermes: 1 }, personalidade: "P", marcadores: [] }
        ]
    },
    {
        pergunta: "Qual destas rotinas mais parece com você?",
        alternativas: [
            { texto: "Rituais: horários, símbolos e práticas que só eu entendo.", pontos: { Hécate: 3, Íris: 2, Hefesto: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Rotina nenhuma. Descanso quando o corpo pede, faço quando a vontade chega.", pontos: { Hipnos: 3, Dionísio: 2, Ártemis: 1 }, personalidade: "P", marcadores: [] },
            { texto: "Uma rotina sólida e silenciosa, que ninguém precisa ver.", pontos: { Hades: 3, Zeus: 2, Nêmesis: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Cada dia num lugar diferente, com gente diferente.", pontos: { Hermes: 3, Apolo: 2, Tique: 1 }, personalidade: "P", marcadores: [] }
        ]
    },
    {
        pergunta: "Sobre romance e paixão, o que você sente de verdade?",
        alternativas: [
            { texto: "É uma das coisas mais importantes da vida. Quando amo, me entrego.", pontos: { Afrodite: 3, Hera: 2, Apolo: 1 }, personalidade: "P", marcadores: ["amor"] },
            { texto: "Amor e inspiração andam juntos. Já me apaixonei por quem me fazia criar.", pontos: { Apolo: 3, Hermes: 2, Afrodite: 1 }, personalidade: "P", marcadores: ["amor"] },
            { texto: "Não preciso disso. Prefiro minha liberdade, meus companheiros de jornada e minha missão.", pontos: { Ártemis: 3, Hécate: 2, Hipnos: 1 }, personalidade: "J", marcadores: ["lua"] },
            { texto: "Paixão é distração. Meu foco é vencer.", pontos: { Nike: 3, Ártemis: 2, Ares: 1 }, personalidade: "J", marcadores: [] }
        ]
    },
    {
        pergunta: "Se você tivesse sua própria casa no acampamento, ela seria…",
        alternativas: [
            { texto: "Cheia de plantas, comida e gente sendo cuidada.", pontos: { Deméter: 3, Hebe: 2, Hera: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Barulhenta, aberta, sempre com alguém entrando sem bater.", pontos: { Dionísio: 3, Tique: 2, Poseidon: 1 }, personalidade: "P", marcadores: [] },
            { texto: "Elegante, impecável, com lugar à mesa para quem é leal.", pontos: { Hera: 3, Afrodite: 2, Deméter: 1 }, personalidade: "J", marcadores: ["coroa"] },
            { texto: "Colorida e viva, cheia de fotos e lembranças de bons momentos.", pontos: { Hebe: 3, Deméter: 2, Íris: 1 }, personalidade: "P", marcadores: [] }
        ]
    },
    {
        pergunta: "Um plano deu errado. Qual é sua primeira atitude?",
        alternativas: [
            { texto: "Descobrir exatamente quem errou. Responsabilidade é inegociável.", pontos: { Nêmesis: 3, Atena: 2, Hades: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Rir da situação e improvisar. Às vezes o erro era o caminho.", pontos: { Tique: 3, Nike: 2, Hermes: 1 }, personalidade: "P", marcadores: [] },
            { texto: "Treinar até aquilo nunca mais dar errado.", pontos: { Nike: 3, Ártemis: 2, Ares: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Esquecer o plano e partir pra cima. Na hora, a força resolve.", pontos: { Ares: 3, Hefesto: 2, Nike: 1 }, personalidade: "P", marcadores: [] }
        ]
    },
    {
        pergunta: "Alguém te oferece poder em troca da sua liberdade. Você…",
        alternativas: [
            { texto: "Aceita. Poder é a única liberdade real.", pontos: { Zeus: 3, Poseidon: 2, Atena: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Aceita, se esse poder proteger quem é seu.", pontos: { Hera: 3, Afrodite: 2, Deméter: 1 }, personalidade: "J", marcadores: ["coroa"] },
            { texto: "Recusa. Você já viu o que o poder faz com quem o carrega.", pontos: { Hades: 3, Zeus: 2, Nêmesis: 1 }, personalidade: "P", marcadores: [] },
            { texto: "Recusa e segue livre, levando mensagens e ajudando onde puder.", pontos: { Íris: 3, Hipnos: 2, Hebe: 1 }, personalidade: "P", marcadores: [] }
        ]
    },
    {
        pergunta: "Quando você precisa aprender algo novo, como faz?",
        alternativas: [
            { texto: "Cronograma, resumos, revisão.", pontos: { Atena: 3, Nêmesis: 2, Zeus: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Estudo quando dá vontade, mergulhando fundo no que me emociona.", pontos: { Poseidon: 3, Hades: 2, Dionísio: 1 }, personalidade: "P", marcadores: [] },
            { texto: "Na prática, errando e apanhando.", pontos: { Ares: 3, Hefesto: 2, Nike: 1 }, personalidade: "P", marcadores: [] },
            { texto: "Por camadas e símbolos, ligando coisas que parecem não ter relação.", pontos: { Hécate: 3, Íris: 2, Hefesto: 1 }, personalidade: "J", marcadores: [] }
        ]
    },
    {
        pergunta: "Você se apaixonou por alguém que não deveria. O que faz?",
        alternativas: [
            { texto: "Luto por isso. O coração quer o que quer.", pontos: { Afrodite: 3, Hera: 2, Apolo: 1 }, personalidade: "P", marcadores: ["amor"] },
            { texto: "Transformo em canção, poema, arte. A dor vira beleza.", pontos: { Apolo: 3, Hermes: 2, Afrodite: 1 }, personalidade: "J", marcadores: ["amor"] },
            { texto: "Corto pela raiz. Nenhum desejo vai me desviar do meu caminho.", pontos: { Ártemis: 3, Hécate: 2, Hipnos: 1 }, personalidade: "J", marcadores: ["lua"] },
            { texto: "Vivo o momento sem pensar no amanhã.", pontos: { Dionísio: 3, Tique: 2, Poseidon: 1 }, personalidade: "P", marcadores: ["amor"] }
        ]
    },
    {
        pergunta: "Como você quer ser lembrado?",
        alternativas: [
            { texto: "Como quem criou algo que continua funcionando muito depois de mim.", pontos: { Hefesto: 3, Ares: 2, Hécate: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Como quem fazia todo mundo rir e chegava em todo lugar.", pontos: { Hermes: 3, Apolo: 2, Tique: 1 }, personalidade: "P", marcadores: [] },
            { texto: "Como quem levou paz e esperança entre lados em guerra.", pontos: { Íris: 3, Hipnos: 2, Hebe: 1 }, personalidade: "J", marcadores: [] },
            { texto: "Como quem nunca deixou de aproveitar a vida.", pontos: { Hebe: 3, Deméter: 2, Íris: 1 }, personalidade: "P", marcadores: [] }
        ]
    }
];
/* ========================================
4. CONTROLE DAS RESPOSTAS E ESTADO
======================================== */

let indicePerguntaAtual = 0;

const respostas = [];
const pontuacaoDeuses = {};
const primeirosLugares = {};
const ultimoPrimeiroLugar = {};

const marcadores = {
    coroa: 0,
    amor: 0,
    lua: 0
};

// Embaralha uma cópia das alternativas para não revelar padrões
function embaralharAlternativas(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function calcularPontuacao(alternativa, indicePergunta) {
    for (const deus in alternativa.pontos) {
        if (!pontuacaoDeuses[deus]) {
            pontuacaoDeuses[deus] = 0;
        }
        pontuacaoDeuses[deus] += alternativa.pontos[deus];

        if (alternativa.pontos[deus] === 3) {
            if (!primeirosLugares[deus]) {
                primeirosLugares[deus] = 0;
            }
            primeirosLugares[deus]++;
            ultimoPrimeiroLugar[deus] = indicePergunta;
        }
    }
}

function calcularMarcadores(alternativa) {
    alternativa.marcadores.forEach(function (marcador) {
        if (marcador === "♛") marcadores.coroa++;
        if (marcador === "♥") marcadores.amor++;
        if (marcador === "☾") marcadores.lua++;
    });
}

/* ========================================
5. EXIBIR PERGUNTA
======================================== */

function exibirPergunta(indice) {
    const perguntaAtual = perguntas[indice];
    indicePerguntaAtual = indice;

    elementoProgresso.textContent = `Pergunta ${indice + 1} de ${perguntas.length}`;
    const percentual = ((indice + 1) / perguntas.length) * 100;
    barraProgresso.style.width = `${percentual}%`;

    elementoPergunta.textContent = perguntaAtual.pergunta;
    elementoAlternativas.innerHTML = "";

    const alternativasEmbaralhadas = embaralharAlternativas(perguntaAtual.alternativas);

    alternativasEmbaralhadas.forEach(function (alternativa) {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.classList.add("alternativa");

        botao.addEventListener("click", function () {
            const botoes = elementoAlternativas.querySelectorAll("button");
            botoes.forEach(function (b) {
                b.disabled = true;
            });

            registrarResposta(alternativa);
        });

        elementoAlternativas.appendChild(botao);
    });
}

/* ========================================
6. REGISTRAR RESPOSTA
======================================== */

function registrarResposta(alternativaEscolhida) {
    respostas.push({
        pergunta: indicePerguntaAtual,
        personalidade: alternativaEscolhida.personalidade
    });

    calcularPontuacao(alternativaEscolhida, indicePerguntaAtual);
    calcularMarcadores(alternativaEscolhida);

    indicePerguntaAtual++;

    if (indicePerguntaAtual < perguntas.length) {
        exibirPergunta(indicePerguntaAtual);
    } else {
        mostrarResultado();

    }
}

/* ========================================
7. CÁLCULO FINAL (DEUSES, REGRAS E MBTI)
======================================== */

function calcularMbti() {
    const blocos = [
        { inicio: 0, fim: 10, a: "E", b: "I" },
        { inicio: 10, fim: 20, a: "S", b: "N" },
        { inicio: 20, fim: 30, a: "T", b: "F" },
        { inicio: 30, fim: 40, a: "J", b: "P" }
    ];

    let resultadoMbti = "";

    blocos.forEach(function (bloco) {
        let contA = 0;
        let contB = 0;

        for (let i = bloco.inicio; i < bloco.fim; i++) {
            const letra = respostas[i].personalidade;
            if (letra === bloco.a) contA++;
            if (letra === bloco.b) contB++;
        }

        if (contA > contB) {
            resultadoMbti += bloco.a;
        } else if (contB > contA) {
            resultadoMbti += bloco.b;
        } else {
            // Empate 5 a 5: vale a letra da última pergunta do bloco
            resultadoMbti += respostas[bloco.fim - 1].personalidade;
        }
    });

    return resultadoMbti;
}

function obterRankingDeuses() {
    const todosDeuses = Object.keys(perfisDeuses);

    return todosDeuses.sort(function (deusA, deusB) {
        const pontosA = pontuacaoDeuses[deusA] || 0;
        const pontosB = pontuacaoDeuses[deusB] || 0;

        // 1º critério: maior pontuação total
        if (pontosB !== pontosA) {
            return pontosB - pontosA;
        }

        // 2º critério: mais vezes em +3
        const tresA = primeirosLugares[deusA] || 0;
        const tresB = primeirosLugares[deusB] || 0;
        if (tresB !== tresA) {
            return tresB - tresA;
        }

        // 3º critério: +3 na resposta mais recente
        const recenteA = ultimoPrimeiroLugar[deusA] ?? -1;
        const recenteB = ultimoPrimeiroLugar[deusB] ?? -1;
        return recenteB - recenteA;
    });
}

function verificarElegibilidade(deus) {
    if (deus === "Hera") {
        if (marcadores.coroa >= 4) {
            return { aceito: true, nota: null };
        }
        return {
            aceito: false,
            nota: "“Hera te observou, mas ainda não te considera digno(a) do trono.”"
        };
    }

    if (deus === "Ártemis") {
        if (marcadores.lua >= 1 && marcadores.amor === 0) {
            return { aceito: true, nota: null };
        }
        return {
            aceito: false,
            nota: "“Ártemis te reconheceu, mas seu coração ainda pertence ao amor.”"
        };
    }

    return { aceito: true, nota: null };
}

function mostrarResultado() {
    const ranking = obterRankingDeuses();
    const notasRecusa = [];

    let indiceVencedor = 0;

    // Verifica se o 1º (ou até mesmo o 2º, caso sejam Hera e Ártemis) cumpre as regras especiais
    while (indiceVencedor < ranking.length) {
        const candidato = ranking[indiceVencedor];
        const checagem = verificarElegibilidade(candidato);

        if (checagem.aceito) {
            break;
        } else {
            notasRecusa.push(checagem.nota);
            indiceVencedor++;
        }
    }

    const deusPrincipal = ranking[indiceVencedor];

    // Define o 2º e 3º colocados para afinidades secundárias (excluindo o vencedor)
    const afinidades = ranking
        .filter(function (deus) {
            return deus !== deusPrincipal;
        })
        .slice(0, 2);

    const mbti = calcularMbti();
    const perfil = perfisDeuses[deusPrincipal];

    telaResultado.setAttribute("data-deus", deusPrincipal);

    if (elementoImagemDeus && perfil.imagem) {
        elementoImagemDeus.src = perfil.imagem;
        elementoImagemDeus.alt = perfil.titulo;
    }

    if (perfil.som) {
        tocarSom(perfil.som, 0.75);
    }

    // Atualiza o DOM da tela de resultado
    elementoTituloDeus.textContent = perfil.titulo;
    if (elementoImagemDeus && perfil.imagem) {
        elementoImagemDeus.src = perfil.imagem;
        elementoImagemDeus.alt = perfil.titulo;
    }
    elementoEssenciaDeus.textContent = perfil.essencia;
    elementoAfinidades.textContent = `${afinidades[0]} e ${afinidades[1]}`;
    elementoMbti.textContent = mbti;

    if (notasRecusa.length > 0) {
        elementoNotaEspecial.textContent = notasRecusa.join(" ");
        elementoNotaEspecial.classList.remove("escondido");
    } else {
        elementoNotaEspecial.textContent = "";
        elementoNotaEspecial.classList.add("escondido");
    }

    telaQuiz.classList.add("escondido");
    telaResultado.classList.remove("escondido");
}

/* ========================================
8. INICIAR E REINICIAR O QUIZ
======================================== */

function iniciarChegadaQuiron() {
    portaoAcampamento.classList.add("escondido");
    cenaQuiron.classList.remove("escondido");

    // 1. Toca o galope e inicia com a imagem dele galopando
    imgQuiron.src = "assets/images/imagesolimpianos/Quiron-galopando.jpeg";
    imgQuiron.classList.add("galopando");
    tocarSom("assets/musicas/Quiron-galope.mp3", 0.85);

    const textoBoasVindas = "Bem-vindo ao Acampamento Meio-Sangue! Vejo que conseguiu atravessar a fronteira em segurança. Sou Quíron, Diretor de Atividades. Responda com sinceridade às perguntas a seguir... logo os deuses do Olimpo reclamarão você.";

  // 2. Após 2.2 segundos: para o som do galope, troca a imagem e inicia a fala
    setTimeout(function () {
        if (audioAtual) {
            audioAtual.pause();
            audioAtual.currentTime = 0;
        }

        imgQuiron.classList.remove("galopando");
        imgQuiron.src = "assets/images/imagesolimpianos/Quiron.jpeg";

        let i = 0;
        falaQuiron.textContent = "";

        const intervaloDigitacao = setInterval(function () {
            falaQuiron.textContent += textoBoasVindas.charAt(i);
            i++;
            if (i >= textoBoasVindas.length) {
                clearInterval(intervaloDigitacao);
                botaoIniciar.classList.remove("escondido");
            }
        }, 28);
    }, 2200);
}

function iniciarQuiz() {
    telaInicial.classList.add("escondido");
    telaResultado.classList.add("escondido");
    telaQuiz.classList.remove("escondido");

    exibirPergunta(0);
}

function reiniciarQuiz() {
    indicePerguntaAtual = 0;
    respostas.length = 0;

    for (const deus in pontuacaoDeuses) {
        delete pontuacaoDeuses[deus];
    }

    for (const deus in primeirosLugares) {
        delete primeirosLugares[deus];
    }

    for (const deus in ultimoPrimeiroLugar) {
        delete ultimoPrimeiroLugar[deus];
    }

    if (audioAtual) {
        audioAtual.pause();
        audioAtual.currentTime = 0;
    }
    telaResultado.removeAttribute("data-deus");

    marcadores.coroa = 0;
    marcadores.amor = 0;
    marcadores.lua = 0;

    barraProgresso.style.width = "2.5%";
    elementoNotaEspecial.classList.add("escondido");

    telaResultado.classList.add("escondido");
    telaQuiz.classList.add("escondido");
    telaInicial.classList.remove("escondido");
}

/* ========================================
9. EVENTOS DOS BOTÕES
======================================== */

botaoIniciar.addEventListener("click", iniciarQuiz);
botaoReiniciar.addEventListener("click", reiniciarQuiz);
if (botaoEntrarAcampamento) {
    botaoEntrarAcampamento.addEventListener("click", iniciarChegadaQuiron);
}
botaoIniciar.addEventListener("click", iniciarQuiz);
botaoReiniciar.addEventListener("click", reiniciarQuiz);

// =========================================
// 10. GERADOR DE CARD E COMPARTILHAMENTO
// =========================================

const botaoBaixarCard = document.getElementById("btn-baixar-card");
const botaoCompartilharCard = document.getElementById("btn-compartilhar-card");

const paletasCard = {
    Zeus:     { principal: "#60A5FA", escuro: "#0F1D3A", fundo: "#091224" },
    Hera:     { principal: "#FBBF24", escuro: "#2A1B3D", fundo: "#140D21" },
    Poseidon: { principal: "#2DD4BF", escuro: "#0B2E38", fundo: "#061A21" },
    Deméter:  { principal: "#4ADE80", escuro: "#132E1F", fundo: "#091A11" },
    Ares:     { principal: "#F87171", escuro: "#381216", fundo: "#1F090C" },
    Atena:    { principal: "#CBD5E1", escuro: "#1E293B", fundo: "#0F172A" },
    Apolo:    { principal: "#FDE047", escuro: "#36280E", fundo: "#1F1607" },
    Ártemis:  { principal: "#E2E8F0", escuro: "#16213E", fundo: "#0B1120" },
    Hefesto:  { principal: "#FB923C", escuro: "#33180E", fundo: "#1C0C07" },
    Afrodite: { principal: "#F472B6", escuro: "#361529", fundo: "#1F0B17" },
    Hermes:   { principal: "#38BDF8", escuro: "#11283E", fundo: "#081624" },
    Dionísio: { principal: "#C084FC", escuro: "#29123B", fundo: "#160921" },
    Hades:    { principal: "#A78BFA", escuro: "#16132E", fundo: "#090814" },
    Íris:     { principal: "#67E8F9", escuro: "#132B3A", fundo: "#091721" },
    Hipnos:   { principal: "#818CF8", escuro: "#15193B", fundo: "#0A0C21" },
    Nêmesis:  { principal: "#94A3B8", escuro: "#181B24", fundo: "#0C0E14" },
    Nike:     { principal: "#FACC15", escuro: "#30250E", fundo: "#1A1407" },
    Hebe:     { principal: "#FDA4AF", escuro: "#331721", fundo: "#1C0B11" },
    Tique:    { principal: "#34D399", escuro: "#0F2E26", fundo: "#071A15" },
    Hécate:   { principal: "#E879F9", escuro: "#290F36", fundo: "#16071F" }
};

function quebrarTextoCanvas(ctx, texto, x, y, larguraMaxima, alturaLinha) {
    const palavras = texto.split(" ");
    let linha = "";
    let posY = y;

    for (let n = 0; n < palavras.length; n++) {
        const testeLinha = linha + palavras[n] + " ";
        const largura = ctx.measureText(testeLinha).width;
        if (largura > larguraMaxima && n > 0) {
            ctx.fillText(linha.trim(), x, posY);
            linha = palavras[n] + " ";
            posY += alturaLinha;
        } else {
            linha = testeLinha;
        }
    }
    ctx.fillText(linha.trim(), x, posY);
    return posY;
}

function carregarImagem(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}

async function gerarCardImagem() {
    const deusNome = telaResultado.getAttribute("data-deus") || "Zeus";
    const perfil = perfisDeuses[deusNome];
    const paleta = paletasCard[deusNome] || paletasCard.Zeus;
    const tituloTexto = document.getElementById("titulo-deus").textContent;
    const essenciaTexto = perfil ? perfil.essencia : "";
    const mbtiEl = document.getElementById("mbti-resultado");
    const mbtiTexto = mbtiEl ? mbtiEl.textContent : "";

    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");

    // 1. Fundo em gradiente temático
    const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, paleta.fundo);
    grad.addColorStop(0.5, paleta.escuro);
    grad.addColorStop(1, paleta.fundo);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    // 2. Moldura ornamental dupla
    ctx.strokeStyle = paleta.principal;
    ctx.lineWidth = 6;
    ctx.strokeRect(48, 48, 984, 1254);

    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.45;
    ctx.strokeRect(66, 66, 948, 1218);
    ctx.globalAlpha = 1;

    // 3. Cabeçalho do Acampamento
    ctx.textAlign = "center";
    ctx.fillStyle = "#D9B76E";
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText("ACAMPAMENTO MEIO-SANGUE", 540, 145);

    ctx.fillStyle = "rgba(244, 239, 230, 0.75)";
    ctx.font = "22px Georgia, serif";
    ctx.fillText("REIVINDICAÇÃO DIVINA OFICIAL", 540, 185);

    // 4. Retrato circular do Deus com aura luminosa
    const centroX = 540;
    const centroY = 420;
    const raio = 175;

    ctx.save();
    ctx.shadowColor = paleta.principal;
    ctx.shadowBlur = 45;
    ctx.beginPath();
    ctx.arc(centroX, centroY, raio + 10, 0, Math.PI * 2);
    ctx.fillStyle = paleta.principal;
    ctx.fill();
    ctx.restore();

    const imgDeus = perfil ? await carregarImagem(perfil.imagem) : null;
    ctx.save();
    ctx.beginPath();
    ctx.arc(centroX, centroY, raio, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (imgDeus) {
        // Recorte centralizado proporcional (cover)
        const escala = Math.max((raio * 2) / imgDeus.width, (raio * 2) / imgDeus.height);
        const w = imgDeus.width * escala;
        const h = imgDeus.height * escala;
        ctx.drawImage(imgDeus, centroX - w / 2, centroY - h / 2, w, h);
    } else {
        ctx.fillStyle = paleta.escuro;
        ctx.fillRect(centroX - raio, centroY - raio, raio * 2, raio * 2);
    }
    ctx.restore();

    // 5. Título do Chalé / Divindade
    ctx.fillStyle = paleta.principal;
    ctx.font = "bold 52px Georgia, serif";
    const yAposTitulo = quebrarTextoCanvas(ctx, tituloTexto, 540, 685, 880, 62);

    // 6. Badge de MBTI (se existir)
    let yAtual = yAposTitulo + 48;
    if (mbtiTexto) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
        ctx.fillRect(290, yAtual - 34, 500, 48);
        ctx.fillStyle = "#F4EFE6";
        ctx.font = "bold 24px sans-serif";
        ctx.fillText(mbtiTexto, 540, yAtual - 2);
        yAtual += 65;
    }

    // 7. Caixa da Essência Divina
    ctx.fillStyle = "rgba(10, 18, 33, 0.65)";
    ctx.fillRect(110, yAtual, 860, 260);
    ctx.strokeStyle = paleta.principal;
    ctx.lineWidth = 2;
    ctx.strokeRect(110, yAtual, 860, 260);

    ctx.fillStyle = paleta.principal;
    ctx.font = "bold 24px Georgia, serif";
    ctx.fillText("ESSÊNCIA DO SEMIDEUS", 540, yAtual + 48);

    ctx.fillStyle = "#F4EFE6";
    ctx.font = "28px Georgia, serif";
    quebrarTextoCanvas(ctx, essenciaTexto, 540, yAtual + 100, 780, 42);

    // 8. Rodapé com convite
    ctx.fillStyle = "#D9B76E";
    ctx.font = "bold 24px Georgia, serif";
    ctx.fillText("Qual chalé reivindicará você?", 540, 1215);

    ctx.fillStyle = "rgba(244, 239, 230, 0.65)";
    ctx.font = "20px sans-serif";
    ctx.fillText("Descubra sua origem divina · Acampamento Meio-Sangue", 540, 1252);

    return {
        canvas,
        deusNome,
        tituloTexto
    };
}

if (botaoBaixarCard) {
    botaoBaixarCard.addEventListener("click", async function () {
        const textoOriginal = botaoBaixarCard.textContent;
        botaoBaixarCard.textContent = "Gerando card...";
        botaoBaixarCard.disabled = true;

        try {
            const { canvas, deusNome } = await gerarCardImagem();
            const link = document.createElement("a");
            link.download = `acampamento-meio-sangue-${deusNome.toLowerCase()}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        } finally {
            botaoBaixarCard.textContent = textoOriginal;
            botaoBaixarCard.disabled = false;
        }
    });
}

if (botaoCompartilharCard) {
    botaoCompartilharCard.addEventListener("click", async function () {
        const textoOriginal = botaoCompartilharCard.textContent;
        botaoCompartilharCard.textContent = "Preparando...";
        botaoCompartilharCard.disabled = true;

        try {
            const { canvas, deusNome, tituloTexto } = await gerarCardImagem();
            const linkDoSite = window.location.href;
            const mensagem = `⚡ Acabei de ser reivindicado(a) no Acampamento Meio-Sangue: ${tituloTexto}!\n\nDescubra qual chalé do Olimpo reivindicará você: ${linkDoSite}`;

            const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
            const arquivo = new File([blob], `chale-${deusNome.toLowerCase()}.png`, { type: "image/png" });

            // Copia o texto + link automaticamente para a área de transferência antes de abrir a janela
            if (navigator.clipboard) {
                await navigator.clipboard.writeText(mensagem).catch(() => {});
            }

            if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
                await navigator.share({
                    title: "Acampamento Meio-Sangue",
                    text: mensagem,
                    url: linkDoSite,
                    files: [arquivo]
                });
            } else {
                const link = document.createElement("a");
                link.download = `acampamento-meio-sangue-${deusNome.toLowerCase()}.png`;
                link.href = canvas.toDataURL("image/png");
                link.click();

                alert("Card baixado e link com mensagem copiados! Agora é só colar (Ctrl+V) e anexar a imagem.");
            }
        } catch (erro) {
            if (erro.name !== "AbortError") {
                console.warn("Erro ao compartilhar:", erro);
            }
        } finally {
            botaoCompartilharCard.textContent = textoOriginal;
            botaoCompartilharCard.disabled = false;
        }
    });
}