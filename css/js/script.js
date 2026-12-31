
"use strict";

console.log("Site e_EBD carregado com sucesso!");

// CONFIGURAÇÃO DO WHATSAPP
// Substitua pelo número comercial real.
// Formato: 55 + DDD + número, sem espaços.


const numeroWhatsApp = "5594992026460";


const linkWhatsApp = document.getElementById(
    "link-whatsapp"
);

if (linkWhatsApp && numeroWhatsApp) {

    const mensagem = encodeURIComponent(
        "Olá! Gostaria de conhecer o aplicativo e_EBD."
    );

    linkWhatsApp.href =
        `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

    linkWhatsApp.target = "_blank";
    linkWhatsApp.rel = "noopener noreferrer";

} else if (linkWhatsApp) {

    linkWhatsApp.addEventListener("click", function(event) {
        event.preventDefault();
        alert("O WhatsApp comercial será configurado em breve.");
    });

}

/* WHATSAPP DO CABEÇALHO */

const whatsappCabecalho = document.getElementById(
    "whatsapp-cabecalho"
);


if (whatsappCabecalho && numeroWhatsApp) {

    const mensagemTopo = encodeURIComponent(
        "Olá! Conheci o site e_EBD e gostaria " +
        "de saber mais sobre o aplicativo."
    );

    whatsappCabecalho.href =
        `https://wa.me/${numeroWhatsApp}?text=${mensagemTopo}`;

    whatsappCabecalho.target = "_blank";
    whatsappCabecalho.rel = "noopener noreferrer";

} else if (whatsappCabecalho) {

    whatsappCabecalho.addEventListener("click", function(event) {
        event.preventDefault();
        alert("O WhatsApp comercial será configurado em breve.");
    });

}

const videosEBD = {
    superintendente: "",
    professor: ""
};

// Localizar os players da página.

const playersEBD = document.querySelectorAll(
    "iframe[data-video]"
);

playersEBD.forEach(function(player) {

    const tipoVideo = player.dataset.video;

    const videoId = videosEBD[tipoVideo];

    if (videoId) {

        player.src =
            "https://www.youtube-nocookie.com/embed/" +
            encodeURIComponent(videoId);

    }

});

const botaoMenuMobile = document.getElementById("botao-menu-mobile");
const menuPrincipal = document.getElementById("menu-principal");

if (botaoMenuMobile && menuPrincipal) {

    // Abrir e fechar o menu
    botaoMenuMobile.addEventListener("click", function () {

        const menuAberto = menuPrincipal.classList.toggle("menu-aberto");

        botaoMenuMobile.setAttribute(
            "aria-expanded",
            String(menuAberto)
        );

        botaoMenuMobile.setAttribute(
            "aria-label",
            menuAberto
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
        );

        botaoMenuMobile.textContent = menuAberto ? "✕" : "☰";

    });

    // Fechar o menu ao selecionar um link
    const linksMenu = menuPrincipal.querySelectorAll("a");

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {

            menuPrincipal.classList.remove("menu-aberto");

            botaoMenuMobile.setAttribute("aria-expanded", "false");
            botaoMenuMobile.setAttribute(
                "aria-label",
                "Abrir menu de navegação"
            );

            botaoMenuMobile.textContent = "☰";

        });

    });

}
/* ========================================
   CARROSSEL DE IMAGENS DO e_EBD
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const carrossel = document.querySelector(".carrossel-galeria");

    if (!carrossel) return;

    const faixa = carrossel.querySelector(".carrossel-faixa");

    const janela = carrossel.querySelector(".carrossel-janela");

    const itens = carrossel.querySelectorAll(".carrossel-item");

    const anterior = document.getElementById("carrossel-anterior");

    const proximo = document.getElementById("carrossel-proximo");

    const contador = document.getElementById("carrossel-contador");

    const indicadores = document.getElementById("carrossel-indicadores");

    let indiceAtual = 0;

    const total = itens.length;

    if (total === 0) return;


    /* ATUALIZAR CARROSSEL */

    function atualizarCarrossel() {

        faixa.style.transform =
            `translateX(-${indiceAtual * 100}%)`;

        contador.textContent =
            `${indiceAtual + 1} / ${total}`;

        indicadores.querySelectorAll("button").forEach((botao, indice) => {

            botao.classList.toggle("ativo", indice === indiceAtual);

            botao.setAttribute("aria-current", indice === indiceAtual);

        });

    }


    /* PRÓXIMA IMAGEM */

    function proximaImagem() {

        indiceAtual = (indiceAtual + 1) % total;

        atualizarCarrossel();

    }


    /* IMAGEM ANTERIOR */

    function imagemAnterior() {

        indiceAtual = (indiceAtual - 1 + total) % total;

        atualizarCarrossel();

    }


    /* EVENTOS DE CLIQUE */

    proximo.addEventListener("click", proximaImagem);

    anterior.addEventListener("click", imagemAnterior);


    /* CRIAR INDICADORES DE PÁGINA */

    itens.forEach((item, indice) => {

        const botao = document.createElement("button");

        botao.type = "button";

        botao.setAttribute("aria-label", `Visualizar tela ${indice + 1}`);

        botao.addEventListener("click", function () {

            indiceAtual = indice;

            atualizarCarrossel();

        });

        indicadores.appendChild(botao);

    });


    /* DESLIZAMENTO COM O DEDO E MOUSE */

let inicioX = 0;
let inicioY = 0;
let deslizando = false;

janela.addEventListener("pointerdown", function (evento) {

    if (!evento.isPrimary || evento.button !== 0) return;

    inicioX = evento.clientX;
    inicioY = evento.clientY;

    deslizando = true;

    janela.setPointerCapture(evento.pointerId);

});

janela.addEventListener("pointerup", function (evento) {

    if (!deslizando || !evento.isPrimary) return;

    deslizando = false;

    const distanciaX = inicioX - evento.clientX;
    const distanciaY = inicioY - evento.clientY;

    if (Math.abs(distanciaX) > Math.abs(distanciaY)) {

        if (distanciaX > 30) {

            proximaImagem();

        } else if (distanciaX < -30) {

            imagemAnterior();

        }

    }

});

janela.addEventListener("pointercancel", function () {

    deslizando = false;

});

janela.addEventListener("dragstart", function (evento) {

    evento.preventDefault();

});

    atualizarCarrossel();

});
/* ========================================
   DEMONSTRAÇÃO INTERATIVA DO e-EBD
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const demo = document.getElementById("demonstracao");

    if (!demo) return;


    /* ALUNOS E CAMPOS DO DIÁRIO */

    const alunos = demo.querySelectorAll(
        '.demo-alunos input[type="checkbox"]'
    );

    const visitantes = document.getElementById("demo-visitantes");
    const biblias = document.getElementById("demo-biblias");
    const revistas = document.getElementById("demo-revistas");
    const ofertas = document.getElementById("demo-ofertas");


    /* INDICADORES */

    const presentes = document.getElementById("demo-presentes");
    const ausentes = document.getElementById("demo-ausentes");
    const assistencia = document.getElementById("demo-assistencia");
    const frequencia = document.getElementById("demo-frequencia");
    const progresso = document.getElementById("demo-progresso");

    const valorOfertas = document.getElementById(
        "demo-valor-ofertas"
    );


    /* BOTÕES E MENSAGENS */

    const finalizar = document.getElementById("demo-finalizar");
    const feedback = document.getElementById("demo-feedback");

    const rankingLista = document.getElementById(
        "demo-ranking-lista"
    );


    /* HISTÓRICO FICTÍCIO DE NOVE AULAS ANTERIORES */

    const historicoAlunos = [

        { nome: "Maria da Silva", presencas: 8 },

        { nome: "João Santos", presencas: 7 },

        { nome: "Ana Oliveira", presencas: 6 },

        { nome: "José Carlos", presencas: 6 },

        { nome: "Ruth Almeida", presencas: 5 }

    ];

    const totalAulas = 10;


    /* FORMATAR VALORES MONETÁRIOS */

    function formatarMoeda(valor) {

        return valor.toLocaleString("pt-BR", {

            style: "currency",

            currency: "BRL"

        });

    }


    /* OBTER VALORES NUMÉRICOS VÁLIDOS */

    function obterNumero(campo, inteiro = true) {

        const numero = Math.max(
            0,
            Number(campo.value) || 0
        );

        return inteiro ? Math.floor(numero) : numero;

    }


    /* RELATÓRIO FINAL GERADO DINAMICAMENTE */

    const relatorio = document.createElement("div");

    relatorio.id = "demo-relatorio-final";

    relatorio.className = "demo-relatorio-final";

    relatorio.hidden = true;

    feedback.insertAdjacentElement("afterend", relatorio);


    /* CONTROLE DE EVENTOS NO GOOGLE ANALYTICS */

    let demoIniciada = false;
    let demoConcluida = false;

    function registrarEvento(nome) {

        if (typeof window.gtag === "function") {

            window.gtag("event", nome);

        }

    }


    /* ========================================
       CALCULAR TODOS OS INDICADORES
    ======================================== */

    function atualizarDiario() {

        const totalMatriculados = alunos.length;

        const totalPresentes = Array.from(alunos)
            .filter(aluno => aluno.checked)
            .length;

        const totalAusentes =
            totalMatriculados - totalPresentes;

        const totalVisitantes = obterNumero(visitantes);

        const totalBiblias = obterNumero(biblias);

        const totalRevistas = obterNumero(revistas);

        const totalOfertas = obterNumero(ofertas, false);

        const totalAssistencia =
            totalPresentes + totalVisitantes;

        const percentualFrequencia = totalMatriculados > 0
            ? (totalPresentes / totalMatriculados) * 100
            : 0;


        /* ATUALIZAR INDICADORES NA TELA */

        presentes.textContent = totalPresentes;

        ausentes.textContent = totalAusentes;

        assistencia.textContent = totalAssistencia;

        frequencia.textContent =
            percentualFrequencia.toFixed(0) + "%";

        progresso.max = totalMatriculados || 1;

        progresso.value = totalPresentes;

        valorOfertas.textContent =
            formatarMoeda(totalOfertas);


        /* ATUALIZAR CLASSIFICAÇÃO */

        atualizarRanking();


        /* RETORNAR RELATÓRIO CONSOLIDADO */

        return {

            matriculados: totalMatriculados,

            presentes: totalPresentes,

            ausentes: totalAusentes,

            visitantes: totalVisitantes,

            biblias: totalBiblias,

            revistas: totalRevistas,

            ofertas: totalOfertas,

            assistencia: totalAssistencia,

            frequencia: percentualFrequencia

        };

    }


    /* ========================================
       RANKING AUTOMÁTICO DE FREQUÊNCIA
    ======================================== */

    function atualizarRanking() {

        if (!rankingLista) return;

        const classificacao = historicoAlunos.map(
            function (aluno, indice) {

                const presenteHoje =
                    alunos[indice]?.checked ? 1 : 0;

                const presencasTotais =
                    aluno.presencas + presenteHoje;

                const percentual =
                    (presencasTotais / totalAulas) * 100;

                return {

                    nome: aluno.nome,

                    percentual: percentual

                };

            }
        );


        /* ORDENAR PELA MAIOR FREQUÊNCIA */

        classificacao.sort(function (a, b) {

            return b.percentual - a.percentual ||
                a.nome.localeCompare(b.nome, "pt-BR");

        });


        /* TRÊS PRIMEIRAS POSIÇÕES */

        const medalhas = [

            { icone: "🥇", classe: "ouro" },

            { icone: "🥈", classe: "prata" },

            { icone: "🥉", classe: "bronze" }

        ];


        /* RECONSTRUIR O RANKING */

        rankingLista.innerHTML = "";

        classificacao.slice(0, 3).forEach(
            function (aluno, indice) {

                const medalha = medalhas[indice];

                rankingLista.innerHTML += `

                    <div class="ranking-item ranking-${medalha.classe}">

                        <div class="ranking-medalha">
                            ${medalha.icone}
                        </div>

                        <div class="ranking-info">

                            <small>
                                ${indice + 1}º Lugar
                            </small>

                            <h4>${aluno.nome}</h4>

                            <div class="ranking-barra">

                                <div style="width: ${aluno.percentual}%">
                                </div>

                            </div>

                        </div>

                        <strong>
                            ${aluno.percentual.toFixed(0)}%
                        </strong>

                    </div>

                `;

            }
        );

    }


    /* ========================================
       DETECTAR INTERAÇÕES DO VISITANTE
    ======================================== */

    function registrarInteracao() {

        if (!demoIniciada) {

            demoIniciada = true;

            registrarEvento("demo_iniciada");

        }

        feedback.hidden = true;

        relatorio.hidden = true;

        atualizarDiario();

    }

    alunos.forEach(function (aluno) {

        aluno.addEventListener(
            "change",
            registrarInteracao
        );

    });

    [visitantes, biblias, revistas, ofertas]
        .forEach(function (campo) {

            campo.addEventListener(
                "input",
                registrarInteracao
            );

        });


    /* ========================================
       CONCLUIR O DIÁRIO DOMINICAL
    ======================================== */

    finalizar.addEventListener("click", function () {


        /* VALIDAR CAMPOS */

        const campos = [
            visitantes,
            biblias,
            revistas,
            ofertas
        ];

        for (const campo of campos) {

            if (!campo.checkValidity()) {

                campo.reportValidity();

                return;

            }

        }


        /* CALCULAR RESULTADOS REAIS DA SIMULAÇÃO */

        const dados = atualizarDiario();


        /* EVENTOS DO ANALYTICS */

        if (!demoIniciada) {

            demoIniciada = true;

            registrarEvento("demo_iniciada");

        }

        if (!demoConcluida) {

            demoConcluida = true;

            registrarEvento("demo_concluida");

        }


        /* MENSAGEM DE SUCESSO */

        feedback.textContent =
            "✓ Diário dominical simulado concluído com sucesso!";

        feedback.hidden = false;


        /* GERAR RELATÓRIO FINAL */

        relatorio.innerHTML = `

            <h3>Relatório Dominical</h3>

            <div class="relatorio-linha">
                <span>Matriculados</span>
                <strong>${dados.matriculados}</strong>
            </div>

            <div class="relatorio-linha">
                <span>Presentes</span>
                <strong>${dados.presentes}</strong>
            </div>

            <div class="relatorio-linha">
                <span>Ausentes</span>
                <strong>${dados.ausentes}</strong>
            </div>

            <div class="relatorio-linha">
                <span>Visitantes</span>
                <strong>${dados.visitantes}</strong>
            </div>

            <div class="relatorio-linha">
                <span>Bíblias</span>
                <strong>${dados.biblias}</strong>
            </div>

            <div class="relatorio-linha">
                <span>Revistas</span>
                <strong>${dados.revistas}</strong>
            </div>

            <div class="relatorio-linha">
                <span>Assistência</span>
                <strong>${dados.assistencia}</strong>
            </div>

            <div class="relatorio-linha">
                <span>Frequência</span>
                <strong>${dados.frequencia.toFixed(0)}%</strong>
            </div>

            <div class="relatorio-linha">
                <span>Ofertas</span>
                <strong>${formatarMoeda(dados.ofertas)}</strong>
            </div>

            <div class="relatorio-conversao">

                <h3>Gostou da experiência?</h3>

                <p>
                    Imagine fazer isso todos os domingos
                    na sua igreja.
                </p>

                <a href="https://play.google.com/store/apps/details?id=com.eebd.app"
                    target="_blank"
                    rel="noopener noreferrer">

                    Experimente 30 dias grátis →

                </a>

            </div>

        `;

        relatorio.hidden = false;


        /* EXIBIR O RELATÓRIO */

        relatorio.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",

            block: "nearest"

        });

    });


    /* INICIALIZAR A DEMONSTRAÇÃO */

    atualizarDiario();

});
/* ========================================
   BARRA FIXA DE INSTALAÇÃO
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const barra = document.getElementById(
        "barra-instalacao"
    );

    const botaoPrincipal = document.querySelector(
        ".conversao-hero .conversao-cta"
    );

    if (!barra || !botaoPrincipal) return;


    /* IDENTIFICAR DISPOSITIVO MÓVEL */

    const telaMobile = window.matchMedia(
        "(max-width: 768px)"
    );


    /* CONTROLAR VISIBILIDADE */

    function atualizarBarra() {

        const posicaoBotao =
            botaoPrincipal.getBoundingClientRect();

        const botaoFicouAcima =
            posicaoBotao.bottom <= 0;

        const exibir =
            telaMobile.matches && botaoFicouAcima;


        barra.hidden = !exibir;

        document.body.classList.toggle(
            "barra-conversao-visivel",
            exibir
        );

    }


    /* MONITORAR ROLAGEM */

    let atualizacaoPendente = false;

    window.addEventListener("scroll", function () {

        if (atualizacaoPendente) return;

        atualizacaoPendente = true;

        window.requestAnimationFrame(function () {

            atualizarBarra();

            atualizacaoPendente = false;

        });

    }, { passive: true });


    /* MONITORAR ALTERAÇÕES DO TAMANHO DA TELA */

    window.addEventListener(
        "resize",
        atualizarBarra
    );


    /* INICIALIZAR */

    atualizarBarra();

});
/* ========================================
   GOOGLE ANALYTICS - CONVERSÕES DO e-EBD
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    document.addEventListener("click", function (evento) {

        const link = evento.target.closest("a[href]");

        if (!link) return;

        const destino = new URL(link.href, window.location.href);


        /* IDENTIFICAR A POSIÇÃO DO BOTÃO */

        let posicao = link.dataset.posicao;

        if (!posicao) {

            if (link.closest(".relatorio-conversao")) {

                posicao = "relatorio";

            } else if (link.closest("header")) {

                posicao = "cabecalho";

            } else if (link.closest("footer")) {

                posicao = "rodape";

            } else {

                const secao = link.closest("section[id]");

                posicao = secao ? secao.id : "outro";

            }

        }


        /* CLIQUES PARA INSTALAÇÃO */

        if (
            destino.hostname === "play.google.com" &&
            destino.searchParams.get("id") === "com.eebd.app"
        ) {

            if (typeof window.gtag === "function") {

                window.gtag("event", "clique_instalar", {

                    posicao: posicao,

                    transport_type: "beacon"

                });

            }

            console.log(
                "Clique de instalação registrado:",
                posicao
            );

        }


        /* CLIQUES NO WHATSAPP */

        if (
            destino.hostname === "wa.me" ||
            destino.hostname === "api.whatsapp.com"
        ) {

            if (typeof window.gtag === "function") {

                window.gtag("event", "clique_whatsapp", {

                    posicao: posicao,

                    transport_type: "beacon"

                });

            }

            console.log(
                "Clique no WhatsApp registrado:",
                posicao
            );

        }

    });

});
/* ========================================
   GOOGLE ANALYTICS - PROFUNDIDADE DA PÁGINA
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const porcentagens = [25, 50, 75, 90];

    const eventosRegistrados = new Set();

    let atualizacaoPendente = false;


    function medirRolagem() {

        const alturaTotal =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (alturaTotal <= 0) return;

        const percentual =
            (window.scrollY / alturaTotal) * 100;


        porcentagens.forEach(function (marco) {

            if (
                percentual >= marco &&
                !eventosRegistrados.has(marco)
            ) {

                eventosRegistrados.add(marco);

                if (typeof window.gtag === "function") {

                    window.gtag(
                        "event",
                        "profundidade_rolagem",
                        {
                            percentual: marco
                        }
                    );

                }

                console.log(
                    "Rolagem registrada:",
                    marco + "%"
                );

            }

        });

    }


    window.addEventListener("scroll", function () {

        if (atualizacaoPendente) return;

        atualizacaoPendente = true;

        window.requestAnimationFrame(function () {

            medirRolagem();

            atualizacaoPendente = false;

        });

    }, { passive: true });

});
/* ========================================
   COMPARATIVO INTERATIVO - e-EBD
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const comparacao = document.getElementById(
        "comparacao-visual"
    );

    const controle = document.getElementById(
        "comparacao-controle"
    );

    if (!comparacao || !controle) return;

    let interacaoRegistrada = false;


    /* ATUALIZAR POSIÇÃO DAS IMAGENS */

    function atualizarComparacao() {

        comparacao.style.setProperty(

            "--posicao",

            controle.value + "%"

        );

    }


    /* MOVIMENTAR O CONTROLE DESLIZANTE */

    controle.addEventListener("input", function () {

        atualizarComparacao();

        if (!interacaoRegistrada) {

            interacaoRegistrada = true;

            if (typeof window.gtag === "function") {

                window.gtag(
                    "event",
                    "comparativo_interagido"
                );

            }

        }

    });


    /* INICIALIZAR COMPARAÇÃO */

    atualizarComparacao();

});
/* ========================================
   ANIMAÇÕES DURANTE A NAVEGAÇÃO
======================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* VERIFICAR PREFERÊNCIA DE MOVIMENTO */

    const movimentoReduzido = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    );

    if (movimentoReduzido.matches) return;


    /* VERIFICAR SUPORTE DO NAVEGADOR */

    if (!("IntersectionObserver" in window)) return;


    /* ELEMENTOS QUE RECEBERÃO ANIMAÇÃO */

    const grupos = [

        {
            seletor: ".demo-copy",
            classe: "ebd-revelado"
        },

        {
            seletor: ".demo-painel",
            classe: "ebd-revelado-esquerda"
        },

        {
            seletor: ".demo-ranking",
            classe: "ebd-revelado-direita"
        },

        {
            seletor: ".comparacao-cabecalho",
            classe: "ebd-revelado"
        },

        {
            seletor: ".comparacao-beneficio",
            classe: "ebd-revelado"
        },

        {
            seletor: ".apresentacao-cabecalho",
            classe: "ebd-revelado"
        },

        {
            seletor: ".galeria-cabecalho",
            classe: "ebd-revelado"
        },

        {
            seletor: ".secao-prova-social h2",
            classe: "ebd-revelado"
        },

        {
            seletor: ".planos-cabecalho",
            classe: "ebd-revelado"
        },

        {
            seletor: ".plano-card",
            classe: "ebd-revelado"
        },

        {
            seletor: ".faq-cabecalho",
            classe: "ebd-revelado"
        },

        {
            seletor: ".secao-contato h2",
            classe: "ebd-revelado"
        }

    ];


    /* OBSERVAR ENTRADA NA TELA */

    const observador = new IntersectionObserver(

        function (entradas) {

            entradas.forEach(function (entrada) {

                if (!entrada.isIntersecting) return;


                /* APLICAR ANIMAÇÃO */

                const elemento = entrada.target;

                elemento.classList.add(

                    elemento.dataset.animacaoEbd

                );


                /* ANIMAR APENAS UMA VEZ */

                observador.unobserve(elemento);

            });

        },

        {
            threshold: 0.1
        }

    );


    /* REGISTRAR ELEMENTOS */

    grupos.forEach(function (grupo) {

        const elementos = document.querySelectorAll(

            grupo.seletor

        );

        elementos.forEach(function (elemento) {

            elemento.dataset.animacaoEbd = grupo.classe;

            observador.observe(elemento);

        });

    });

});