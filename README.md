# 🎲 Sorteador Digital - Time Conta Corrente

Ferramenta de sorteio online desenvolvida com foco em **Clean Code** e **Arquitetura de Software** moderna utilizando JavaScript Vanilla (ES6 Modules). 

O projeto foi criado para auxiliar o time de Conta Corrente em dinâmicas e sorteios internos, oferecendo uma experiência de usuário (UX) com temática bancária e animações de processamento.

---

## 🚀 Tecnologias e Conceitos

Este projeto vai além de um simples script, implementando conceitos de engenharia de software no Frontend:

* **HTML5 & CSS3:** Design responsivo e variáveis CSS (Custom Properties).
* **JavaScript (ES6):** Uso de **Modules** (`import`/`export`) para modularização.
* **POO (Programação Orientada a Objetos):** Classes encapsuladas para lógica e interface.
* **SOLID Principles:**
    * **SRP (Single Responsibility Principle):** Separação estrita entre Regras de Negócio, Manipulação do DOM e Controle.
* **Design Pattern MVC:** Arquitetura baseada em Model (`LotteryEngine`), View (`BankInterface`) e Controller (`app.js`).

## ⚙️ Funcionalidades

* ✅ **Entrada Flexível:** Aceita listas coladas do Excel/Bloco de Notas (um nome por linha).
* ✅ **Modo "Sem Repetição":** Opção para remover o ganhador da lista automaticamente após o sorteio.
* ✅ **Feedback Visual:** Animação de "processamento bancário" para gerar suspense.
* ✅ **Validações:** Tratamento de erros para listas vazias ou entradas inválidas.

## 📂 Estrutura do Projeto

```text
/root
├── index.html          # Estrutura semântica
├── style.css           # Estilização (Tema Unicred/Bancário)
├── app.js              # Controller (Ponto de entrada)
├── LotteryEngine.js    # Model (Lógica pura do sorteio)
└── BankInterface.js    # View (Manipulação do DOM e Animações)
```

## 🛠️ Como rodar o projeto
Como o projeto utiliza **ES6 Modules**, ele precisa ser servido via HTTP (não funcionará abrindo o arquivo direto no navegador devido a políticas de CORS).

### Pré-requisitos
- VS Code (recomendado)
- Extensão "Live Server" ou qualquer servidor HTTP local (Python, Node, etc).

### Passo a passo
- Clone este repositório:

```Bash
git clone [https://github.com/chrissperb/NOME-DO-REPO.git](https://github.com/chrissperb/NOME-DO-REPO.git)
```
- Abra a pasta no VS Code.

- Clique com o botão direito no arquivo index.html.

- Selecione "Open with Live Server".

## 🎨 Identidade Visual
A paleta de cores foi inspirada em tons institucionais corporativos (Verde/Sóbrio) para manter a coerência com o ambiente de trabalho.

Desenvolvido para fins de estudo e produtividade.

---

### Dica Bônus: `.gitignore`
Para evitar subir arquivos de sistema desnecessários para o seu repositório, recomendo criar também um arquivo chamado `.gitignore` na raiz com o seguinte conteúdo:

```text
.DS_Store
Thumbs.db
.vscode/
node_modules/
Isso garante que seu repositório fique limpo apenas com o código fonte.
```