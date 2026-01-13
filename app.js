import { LotteryEngine } from './LotteryEngine.js';
import { BankInterface } from './BankInterface.js';

class RaffleController {
    constructor() {
        this.engine = new LotteryEngine();
        this.ui = new BankInterface();
        this.init();
    }

    init() {
        const drawBtn = document.getElementById('drawBtn');
        
        drawBtn.addEventListener('click', () => {
            this.handleDraw();
        });
    }

    async handleDraw() {
        try {
            // 1. Carregar dados da UI para a Engine
            const rawText = this.ui.getRawInput();
            this.engine.loadParticipants(rawText);

            // 2. Verificar opção de remover
            const shouldRemove = document.getElementById('removeWinner').checked;

            // 3. Realizar o sorteio (Lógica)
            const winner = this.engine.drawWinner(shouldRemove);

            // 4. Se configurado para remover, atualiza o input visualmente
            if (shouldRemove) {
                this.ui.updateInput(this.engine.getParticipantsList());
            }

            // 5. Acionar animação e exibir resultado (UI)
            // Desabilita botão para evitar cliques duplos durante animação
            const btn = document.getElementById('drawBtn');
            btn.disabled = true;
            
            await this.ui.animateResult(winner);
            
            btn.disabled = false;

        } catch (error) {
            this.ui.showError(error.message);
        }
    }
}

// Inicializa a aplicação
new RaffleController();