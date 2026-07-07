
function descriptografarArquivo(idElemento, textoSecreto) {
    const elemento = document.getElementById(idElemento);
    elemento.innerHTML = "[DECRYPTING...] ";
    
    let i = 0;
    const velocidade = 40; // velocidade em milissegundos
    
    function digitar() {
        if (i < textoSecreto.length) {
            elemento.innerHTML += textoSecreto.charAt(i);
            i++;
            setTimeout(digitar, velocidade);
        }
    }
    
    digitar();
}
// CONTADOR LATERAL DO GATINHO // JAVASCRIPT (2005)
function atualizarWidgetGatinho() {
    // 1. Controle de Visitantes
    let visitas = localStorage.getItem('csgef_visitas');
    if (!visitas) {
        visitas = 412;
    } else {
        visitas = parseInt(visitas) + 1;
    }
    localStorage.setItem('csgef_visitas', visitas);
    let visitasFormatadas = String(visitas).padStart(4, '0');

    // 2. Contagem Dinâmica de Criaturas lidas na página atual
    // Procura por elementos que possuem a classe .wiki-title ou .media-title
    const criaturasNaPagina = document.querySelectorAll('.wiki-title, .media-title');
    let totalCriaturas = criaturasNaPagina.length;
    
    // Se houver um registro salvo de criaturas já exploradas no navegador, acumulamos
    let lidasHistorico = localStorage.getItem('csgef_criaturas_lidas') || 0;
    // Se a página tem títulos novos, atualiza o acumulado de leitura
    let lidoFinal = Math.max(parseInt(lidasHistorico), totalCriaturas);
    localStorage.setItem('csgef_criaturas_lidas', lidoFinal);

    // 3. Insere os dados no balão lateral do gatinho
    const balaoLateral = document.getElementById('balaoGatinhoTexto');
    if (balaoLateral) {
        balaoLateral.innerHTML = `
            <div>&gt; Visitas: [ ${visitasFormatadas} ]</div>
            <div>&gt; Acervo Lido: [ ${lidoFinal} reg. ]</div>
        `;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    atualizarWidgetGatinho();
});
// CONEXÃO COM O SERVIDOR JAVA // C.S.G.E.F. (2005)
async function sincronizarComServidorJava() {
    const urlServidor = 'http://localhost:8080/api/registrar';
    
    let totalVisitasGlobal = 412; // Valor de emergência caso o servidor esteja offline

    try {
        // Envia um POST para o Java registrar o acesso
        const resposta = await fetch(urlServidor, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (resposta.ok) {
            const dados = await resposta.json();
            totalVisitasGlobal = dados.totalVisitas;
        }
    } catch (erro) {
        console.warn("Aviso: Servidor Java local offline. Usando modo autônomo.");
        // Fallback para localStorage se o servidor não estiver rodando na máquina
        let local = parseInt(localStorage.getItem('csgef_visitas_local') || '412') + 1;
        localStorage.setItem('csgef_visitas_local', local);
        totalVisitasGlobal = local;
    }

    // Contagem de criaturas lidas na página atual
    const criaturasNaPagina = document.querySelectorAll('.wiki-title, .media-title');
    let totalCriaturas = criaturasNaPagina.length;
    let lidasHistorico = parseInt(localStorage.getItem('csgef_criaturas_lidas') || '0');
    let lidoFinal = Math.max(lidasHistorico, totalCriaturas);
    localStorage.setItem('csgef_criaturas_lidas', lidoFinal);

    // Formatação visual do terminal
    const visitasFormatadas = String(totalVisitasGlobal).padStart(4, '0');

    // Atualiza o elemento HTML do balão do gatinho lateral
    const balaoLateral = document.getElementById('balaoGatinhoTexto');
    if (balaoLateral) {
        balaoLateral.innerHTML = `
            <div>&gt; Servidor Java: [ ONLINE ]</div>
            <div>&gt; Visitas (Global): [ ${visitasFormatadas} ]</div>
            <div>&gt; Acervo Lido: [ ${lidoFinal} reg. ]</div>
        `;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    sincronizarComServidorJava();
});
async function fazerGatinhoPensar() {
    const elementoBalao = document.getElementById('balaoGatinhoTexto');
    if (!elementoBalao) return;

    try {
        const resposta = await fetch('http://localhost:5000/api/gatinho/pensar');
        if (resposta.ok) {
            const dados = await resposta.json();
            elementoBalao.innerHTML = dados.pensamento;
        }
    } catch (e) {
        // Frase padrão caso o Python não esteja rodando no momento
        elementoBalao.innerHTML = "O sinal do servidor está oscilando... (=^w^=)";
    }
}

// Faz o gatinho trocar de pensamento a cada 10 segundos
setInterval(fazerGatinhoPensar, 10000);

// CONTROLADOR DE EXPRESSÕES DO GATO // JAVASCRIPT (2005)
let estadoAtual = 0;

function mudarExpressaoGato() {
    const grupoOlhos = document.getElementById('catEyes');
    const balaoTexto = document.getElementById('catBubbleText');
    
    estadoAtual = (estadoAtual + 1) % 3; // Alterna entre 0, 1 e 2
    
    if (estadoAtual === 0) {
        // Expressão 1: Sorrindo (^ ^)
        grupoOlhos.innerHTML = `
            <path d="M 33,48 Q 38,42 43,48 M 57,48 Q 62,42 67,48" stroke="#00ff66" stroke-width="2.5" fill="none" />
        `;
        balaoTexto.innerHTML = "(=^w^=) Sistema estável. Tudo sob controle.";
    } 
    else if (estadoAtual === 1) {
        // Expressão 2: Estrelinhas (* *)
        grupoOlhos.innerHTML = `
            <text x="31" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>
            <text x="55" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>
        `;
        balaoTexto.innerHTML = "(=☆w☆=) Uau! Frequência anômala detectada!";
    } 
    else if (estadoAtual === 2) {
        // Expressão 3: Raiva (> < ou \ /)
        grupoOlhos.innerHTML = `
            <path d="M 32,42 L 44,50 M 44,42 L 32,50" stroke="#ff3333" stroke-width="2.5" />
            <path d="M 56,42 L 68,50 M 68,42 L 56,50" stroke="#ff3333" stroke-width="2.5" />
        `;
        balaoTexto.innerHTML = "(=>~<) Ei! Não cutuque o terminal militar!";
    }
}
// CÉREBRO INTELIGENTE DO GATO // JAVASCRIPT (2005)

// Palavra ou comando secreto que o usuário deve digitar
const comandoSecreto = "fita001";

function configurarReacaoDigitacao() {
    const inputBusca = document.getElementById("searchInput"); // Substitua pelo ID do seu input de busca
    const grupoOlhos = document.getElementById('catEyes');
    const balaoTexto = document.getElementById('catBubbleText');

    if (!inputBusca) return;

    inputBusca.addEventListener("input", (e) => {
        let textoDigitado = e.target.value.toLowerCase();

        // SE O USUÁRIO ACERTAR E CHEGAR NO COMANDO SECRETO (Olhinhos de Estrelinha)
        if (textoDigitado === comandoSecreto) {
            grupoOlhos.innerHTML = `
                <text x="31" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>
                <text x="55" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>
            `;
            balaoTexto.innerHTML = "(=☆w☆=) Código aceito! A fenda está aberta.";
        } 
        // SE O TEXTO COMEÇAR ERRADO OU TIVER CARACTERES INVÁLIDOS (Cara de Raiva)
        else if (textoDigitado.length > 0 && !comandoSecreto.startsWith(textoDigitado)) {
            grupoOlhos.innerHTML = `
                <path d="M 32,42 L 44,50 M 44,42 L 32,50" stroke="#ff3333" stroke-width="2.5" />
                <path d="M 56,42 L 68,50 M 68,42 L 56,50" stroke="#ff3333" stroke-width="2.5" />
            `;
            balaoTexto.innerHTML = "(=>~<) Erro de sintaxe! Digite direito!";
        } 
        // ESTADO NORMAL / DIGITANDO (Olhinhos Sorrindo)
        else {
            grupoOlhos.innerHTML = `
                <path d="M 33,48 Q 38,42 43,48 M 57,48 Q 62,42 67,48" stroke="#00ff66" stroke-width="2.5" fill="none" />
            `;
            balaoTexto.innerHTML = "(=^w^=) Monitorando sinal...";
        }
    });
}

// Inicializa a escuta assim que a página carregar
window.addEventListener('DOMContentLoaded', () => {
    configurarReacaoDigitacao();
});


// LISTA DE DIMENSÕES E FITAS VÁLIDAS // C.S.G.E.F. (2005)
const dimensoesEfitasValidas = [
    "fenda 000", "fenda 001", "fenda 002",
    "dimensao a", "dimensao b", "fita001", "fita002", "fita cassete"
];

function definirExpressao(tipo) {
    const grupoOlhos = document.getElementById('catEyes');
    const balaoTexto = document.getElementById('catBubbleText');

    if (tipo === 'sorrindo') {
        grupoOlhos.innerHTML = `<path d="M 33,48 Q 38,42 43,48 M 57,48 Q 62,42 67,48" stroke="#00ff66" stroke-width="2.5" fill="none" />`;
        balaoTexto.innerHTML = "(=^w^=) Sistema estável. Monitorando...";
    } else if (tipo === 'estrelas') {
        grupoOlhos.innerHTML = `<text x="31" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text><text x="55" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>`;
        balaoTexto.innerHTML = "(=☆w☆=) Brilhante! Dimensão ou fita identificada com sucesso!";
    } else if (tipo === 'raiva') {
        grupoOlhos.innerHTML = `<path d="M 32,42 L 44,50 M 44,42 L 32,50" stroke="#ff3333" stroke-width="2.5" /><path d="M 56,42 L 68,50 M 68,42 L 56,50" stroke="#ff3333" stroke-width="2.5" />`;
        balaoTexto.innerHTML = "(=>~<) Erro de sintaxe! Frequência incorreta.";
    }
}

// Monitora o campo com id="searchInput" em tempo real
function configurarReacaoDigitacao() {
    const inputBusca = document.getElementById("searchInput");
    if (!inputBusca) return;

    inputBusca.addEventListener("input", (e) => {
        let textoDigitado = e.target.value.toLowerCase().trim();

        // Verifica se o texto digitado bate com alguma fita ou dimensão válida
        let encontrouAcervo = dimensoesEfitasValidas.some(item => item.includes(textoDigitado) && textoDigitado.length > 2);

        if (encontrouAcervo) {
            // Acertou o nome de uma dimensão ou fita: Olhinhos de estrelinha!
            definirExpressao('estrelas');
        } else if (textoDigitado.length > 0 && !dimensoesEfitasValidas.some(item => item.startsWith(textoDigitado))) {
            // Errou a letra/termo: Fica bravo
            definirExpressao('raiva');
        } else {
            // Vazio ou neutro: Sorrindo
            definirExpressao('sorrindo');
        }
    });
}

window.addEventListener('DOMContentLoaded', () => {
    configurarReacaoDigitacao();
});


function definirExpressao(tipo) {
    const grupoOlhos = document.getElementById('catEyes');
    const balaoTexto = document.getElementById('catBubbleText');

    if (tipo === 'sorrindo') {
        grupoOlhos.innerHTML = `<path d="M 33,48 Q 38,42 43,48 M 57,48 Q 62,42 67,48" stroke="#00ff66" stroke-width="2.5" fill="none" />`;
        balaoTexto.innerHTML = "(=^w^=) Sistema estável. Monitorando...";
    } else if (tipo === 'estrelas') {
        grupoOlhos.innerHTML = `<text x="31" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text><text x="55" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>`;
        balaoTexto.innerHTML = "(=☆w☆=) Nossa, que incrível!";
    } else if (tipo === 'raiva') {
        grupoOlhos.innerHTML = `<path d="M 32,42 L 44,50 M 44,42 L 32,50" stroke="#ff3333" stroke-width="2.5" /><path d="M 56,42 L 68,50 M 68,42 L 56,50" stroke="#ff3333" stroke-width="2.5" />`;
        balaoTexto.innerHTML = "(=>~<) Erro de sintaxe! Frequência incorreta.";
    }
}
// FUNÇÃO DE EXPRESSÕES DO GATO
function definirExpressao(tipo) {
    const grupoOlhos = document.getElementById('catEyes');
    const balaoTexto = document.getElementById('catBubbleText');
    
    if (!grupoOlhos || !balaoTexto) return;

    if (tipo === 'sorrindo') {
        grupoOlhos.innerHTML = `<path d="M 33,48 Q 38,42 43,48 M 57,48 Q 62,42 67,48" stroke="#00ff66" stroke-width="2.5" fill="none" />`;
        balaoTexto.innerHTML = "(=^w^=) Sistema estável. Monitorando...";
    } else if (tipo === 'estrelas') {
        grupoOlhos.innerHTML = `<text x="31" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text><text x="55" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>`;
        balaoTexto.innerHTML = "(=☆w☆=) Nossa, que incrível!";
    } else if (tipo === 'raiva') {
        grupoOlhos.innerHTML = `<path d="M 32,42 L 44,50 M 44,42 L 32,50" stroke="#ff3333" stroke-width="2.5" /><path d="M 56,42 L 68,50 M 68,42 L 56,50" stroke="#ff3333" stroke-width="2.5" />`;
        balaoTexto.innerHTML = "(=>~<) Erro de sintaxe! Frequência incorreta.";
    }
}

// CONFIGURAÇÃO DOS EVENTOS QUANDO A PÁGINA CARREGAR
function configurarReacaoDigitacao() {
    const inputBusca = document.getElementById("searchInput");
    
    if (!inputBusca) {
        console.warn("⚠️ O gatinho avisa: Não achei nenhum elemento com id='searchInput' na página!");
        return;
    }

    console.log("✅ Gatinho conectado à barra de pesquisa!");

    inputBusca.addEventListener("input", (e) => {
        let textoDigitado = e.target.value.toLowerCase().trim();

        // SE DIGITAR "000" OU "dimensão 000"
        if (textoDigitado.includes("000")) {
            definirExpressao('estrelas');
        } 
        else if (textoDigitado.length > 0 && textoDigitado.length < 3) {
            definirExpressao('sorrindo');
        } 
        else if (textoDigitado.length > 0) {
            // Se digitou algo mais longo que não é o 000, podemos deixar neutro ou testar
            definirExpressao('sorrindo');
        } 
        else {
            definirExpressao('sorrindo');
        }
    });
}

// Garante que o script roda depois que o HTML estiver pronto
if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', configurarReacaoDigitacao);
} else {
    configurarReacaoDigitacao();
}

// Mude de:
const inputBusca = document.getElementById("searchInput");

// Para o nome real que está no seu HTML, por exemplo:
const inputBusca = document.getElementById("busca");


function definirExpressao(tipo) {
    const grupoOlhos = document.getElementById('catEyes');
    const balaoTexto = document.getElementById('catBubbleText');
    const elementoGato = document.getElementById('interactiveCat');

    if (!grupoOlhos || !balaoTexto) return;

    // Remove animação antiga para poder disparar de novo se trocar de estado
    if (elementoGato) elementoGato.classList.remove('animar-gato');

    if (tipo === 'sorrindo') {
        grupoOlhos.innerHTML = `<path d="M 33,48 Q 38,42 43,48 M 57,48 Q 62,42 67,48" stroke="#00ff66" stroke-width="2.5" fill="none" />`;
        balaoTexto.innerHTML = "(=^w^=) Sistema estável. Monitorando...";
    } else if (tipo === 'estrelas') {
        grupoOlhos.innerHTML = `<text x="31" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text><text x="55" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>`;
        balaoTexto.innerHTML = "🎈 (=☆w☆=) Que incrível!";
        
        // Dispara a animação visual nos olhos de estrelinha
        if (elementoGato) {
            void elementoGato.offsetWidth; // Reinicia o contador da animação CSS
            elementoGato.classList.add('animar-gato');
        }
    } else if (tipo === 'raiva') {
        grupoOlhos.innerHTML = `<path d="M 32,42 L 44,50 M 44,42 L 32,50" stroke="#ff3333" stroke-width="2.5" /><path d="M 56,42 L 68,50 M 68,42 L 56,50" stroke="#ff3333" stroke-width="2.5" />`;
        balaoTexto.innerHTML = "(=>~<) Erro de sintaxe!";
    }
}

// ==========================================================
// DIGITAL ARCHIVE (2005) - NEON CAT STAR EXPRESSION MODULE
// AUTH: GATO BOT V0.1
// STATUS: OPERATIONAL
// ==========================================================

function activate_cat_star_eyes(cat_id, brightness, pulse_rate) {
    // SET THE EYE CHARACTER TO 'STAR'
    const cat_eyes = document.getElementById(cat_id + "_eyes");
    if (!cat_eyes) return;
    
    cat_eyes.innerHTML = `<text x="31" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text><text x="55" y="52" fill="#ffffff" font-size="14" font-weight="bold">★</text>`;
    
    // ATUALIZA O BALÃO DE PENSAMENTO
    const balaoTexto = document.getElementById("catBubbleText");
    if (balaoTexto) {
        balaoTexto.innerHTML = "🎈 Que incrível!<br>Vamos escrever 000.";
    }
}

// MAIN EXECUTION BLOCK (triggered by search "000")
function configurarReacaoDigitacao() {
    const trigger_input = document.getElementById("search_input_box") || document.getElementById("searchInput");
    if (!trigger_input) return;

    trigger_input.addEventListener("input", (e) => {
        let textoDigitado = e.target.value.toLowerCase().trim();

        if (textoDigitado.includes("000")) {
            console.log("TRIG: SEARCH '000' DETECTED. ENABLING CAT STARS.");
            activate_cat_star_eyes("archive_cat", 100, 1.5);
        }
    });
}

// INICIALIZAÇÃO DO MÓDULO AO CARREGAR A PÁGINA
window.addEventListener('DOMContentLoaded', () => {
    configurarReacaoDigitacao();
    console.log("CAT_STAR_EYES (★☆) CODE LOADED. WAITING FOR TRIGGER.");
});