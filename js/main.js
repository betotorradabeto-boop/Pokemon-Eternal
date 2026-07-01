// Aguarda o HTML carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    
    const btnRegister = document.getElementById("btn-register");
    const logList = document.getElementById("log-list");

    // Função para carregar os logs salvos ao abrir a página
    function loadLogs() {
        const savedLogs = JSON.parse(localStorage.getItem("pokemonLogs")) || [];
        logList.innerHTML = ""; // Limpa a lista antes de renderizar
        
        savedLogs.forEach(log => {
            createLogElement(log.text, log.datetime);
        });
    }

    // Função que cria o visual do Log na tela
    function createLogElement(text, datetime) {
        const div = document.createElement("div");
        div.classList.add("log-item");

        div.innerHTML = `
            <p class="log-text">${text}</p>
            <p class="log-time">🗓️ ${datetime}</p>
        `;
        
        // Adiciona sempre no topo da lista
        logList.prepend(div);
    }

    // Só roda esse código se estivermos na página de Adicionar Pokémon
    if (btnRegister) {
        btnRegister.addEventListener("click", () => {
            const nameInput = document.getElementById("poke-name").value;
            const levelInput = document.getElementById("poke-level").value;
            const gameInput = document.getElementById("poke-game").value;

            // Validação simples para não enviar vazio
            if (!nameInput || !levelInput || !gameInput) {
                alert("Preencha todos os campos antes de registrar!");
                return;
            }

            // Detecta a Data e Hora exatas do dispositivo
            const now = new Date();
            const dataFormatada = now.toLocaleDateString('pt-BR');
            const horaFormatada = now.toLocaleTimeString('pt-BR');
            const dataHoraFinal = `${dataFormatada} às ${horaFormatada}`;

            // Monta o texto do Log
            const logText = `Lv.${levelInput} ${nameInput} registrado a partir de ${gameInput}.`;

            // Cria o elemento na tela
            createLogElement(logText, dataHoraFinal);

            // Salva no LocalStorage
            const savedLogs = JSON.parse(localStorage.getItem("pokemonLogs")) || [];
            savedLogs.push({ text: logText, datetime: dataHoraFinal });
            localStorage.setItem("pokemonLogs", JSON.stringify(savedLogs));

            // Limpa os campos após registrar
            document.getElementById("poke-name").value = "";
            document.getElementById("poke-level").value = "";
            document.getElementById("poke-game").value = "";
        });
    }

    // Carrega os logs ao iniciar a página
    if (logList) {
        loadLogs();
    }
});
