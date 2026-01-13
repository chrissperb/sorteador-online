export class LotteryEngine {
    constructor() {
        this.participants = [];
    }

    /**
     * Processa o texto cru e transforma em array limpo
     * @param {string} rawText 
     */
    loadParticipants(rawText) {
        if (!rawText) throw new Error("A lista de nomes está vazia.");

        this.participants = rawText
            .split('\n')
            .map(name => name.trim())
            .filter(name => name.length > 0);

        if (this.participants.length === 0) {
            throw new Error("Nenhum nome válido encontrado na lista.");
        }
    }

    /**
     * Sorteia um nome
     * @param {boolean} shouldRemove - Se true, remove o nome da lista
     * @returns {string} O nome sorteado
     */
    drawWinner(shouldRemove = false) {
        if (this.participants.length === 0) {
            throw new Error("Todos os nomes já foram sorteados!");
        }

        const randomIndex = Math.floor(Math.random() * this.participants.length);
        const winner = this.participants[randomIndex];

        if (shouldRemove) {
            this.participants.splice(randomIndex, 1);
        }

        return winner;
    }

    /**
     * Retorna a lista atualizada para re-popular o input se necessário
     */
    getParticipantsList() {
        return this.participants.join('\n');
    }
}