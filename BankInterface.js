export class BankInterface {
    constructor() {
        this.inputArea = document.getElementById('namesInput');
        this.resultArea = document.getElementById('resultArea');
        this.winnerDisplay = document.getElementById('winnerDisplay');
        this.loader = document.querySelector('.bank-loader');
        this.loadingText = document.getElementById('loadingText');
    }

    getRawInput() {
        return this.inputArea.value;
    }

    updateInput(newText) {
        this.inputArea.value = newText;
    }

    showError(message) {
        alert(`⚠️ Erro na transação: ${message}`);
    }

    /**
     * Executa a animação de "Processamento Bancário"
     * @param {string} winnerName 
     * @returns {Promise} Resolve quando a animação termina
     */
    animateResult(winnerName) {
        return new Promise((resolve) => {
            this.resultArea.classList.remove('result-hidden');
            this.winnerDisplay.style.display = 'none';
            this.loader.style.display = 'block';
            
            // Frases de efeito bancário para suspense
            const steps = [
                "Conectando ao servidor seguro...",
                "Validando contas correntes...",
                "Saiu Flori, refazendo o sorteio...",
                "Gerando hash de sorte...",
                "Processando transação..."
            ];

            let stepIndex = 0;
            
            // Troca o texto a cada 600ms
            const interval = setInterval(() => {
                if (stepIndex < steps.length) {
                    this.loadingText.textContent = steps[stepIndex];
                    stepIndex++;
                } else {
                    clearInterval(interval);
                    this.revealWinner(winnerName);
                    resolve();
                }
            }, 600);
        });
    }

    revealWinner(name) {
        this.loader.style.display = 'none';
        this.winnerDisplay.style.display = 'block';
        this.winnerDisplay.textContent = `🎉 ${name}`;
        // Pequeno efeito de zoom
        this.winnerDisplay.animate([
            { transform: 'scale(0.8)', opacity: 0 },
            { transform: 'scale(1.1)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 400,
            easing: 'ease-out'
        });
    }
}