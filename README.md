# Central da Estampa

Projeto desenvolvido na disciplina de **Projeto Integrador** do curso de **Tecnologia em Sistemas para Internet** do **Instituto Federal de Brasília (IFB)**.

A proposta do projeto é desenvolver um **site vitrine** para a empresa **Central da Estampa**, com o objetivo de apresentar a marca, seus produtos e serviços de forma mais organizada, acessível e profissional no ambiente digital.

## 📌 Informações básicas do projeto

- **Cliente:** Central da Estampa
- **Curso:** Tecnologia em Sistemas para Internet
- **Disciplina:** Projeto Integrador
- **Instituição:** Instituto Federal de Brasília (IFB)
- **Semestre:** 2026/2
- **Tipo de projeto:** Site vitrine
- **Status do projeto:** Em desenvolvimento

## ✨ Principais funcionalidades

O projeto contempla funcionalidades voltadas para apresentação dos produtos e melhoria da experiência do cliente, como:

- Catálogo de produtos e serviços;
- Apresentação detalhada dos produtos;
- Exibição de opções e variações dos produtos;
- Apresentação de trabalhos e portfólio;
- Integração e direcionamento para contato via WhatsApp;
- Facilitação do processo de solicitação de orçamento;
- Seção de perguntas frequentes;
- Interface pensada para facilitar a navegação dos usuários.

## 🔗 Links do projeto

- **Documentação online (Google Docs):** [Acessar documentação](https://docs.google.com/document/d/1DQ_S-LmJieu00iNc0CXg5-_n-lpVoWXl-6Lmp_2vELE/edit?usp=sharing)
- **Quadro Kanban do projeto:** [Acessar Kanban](https://github.com/orgs/infocbra/projects/66/views/1)
- **Protótipo no Figma:** [Acessar protótipo](https://www.figma.com/design/Uoyu3NwoFTZixzXuepCK6A/PI2---Central-Da-Estampa?node-id=0-1&t=BKi6JHuFYQS6emOb-1)
- **Repositório no GitHub:** [Acessar repositório](https://github.com/infocbra/2025-2-vespertino-pi1-g8-2025-2)
- **Versão publicada do projeto:** [Acessar site](https://vigilant-couscous-k5l1nkn.pages.github.io/)
- **Questionário com a cliente:** [Acessar formulário](https://forms.gle/6g9vWUbLjnm4kani7)
- **Respostas do questionário com a cliente:** [Acessar planilha](https://docs.google.com/spreadsheets/d/15vxYvTd6Rm8BjKW9Ra6M_GQ4B1fXejH-4HhT-1bBXB4/edit?usp=sharing)
- **Questionário com os usuários finais:** [Acessar formulário](https://forms.gle/rc4iJYLD5ix1a7BY8)
- **Respostas do questionário com os usuários finais:** [Acessar planilha](https://docs.google.com/spreadsheets/d/1ekf-6cJwlIq_Q251GbHwm7rZKdnVtk382y9L0WSywcQ/edit?usp=sharing)

## 🎯 Objetivo do projeto

O projeto tem como objetivo desenvolver uma solução web para fortalecer a presença digital da **Central da Estampa**, facilitando a divulgação de seus produtos e serviços, melhorando a organização das informações e tornando o contato com os clientes mais prático.

## 🔄 Evolução do projeto

### Sprint 1
Nessa primeira etapa, a equipe revisou os componentes e dados do documento, bem como os registros do projeto. As descrições do relatório foram atualizadas com uma escrita mais coesa. Também foi iniciado o levantamento do orçamento para domínio, hospedagem e manutenção do site.

### Sprint 2
Atualização da documentação e do modelo físico do banco de dados, testes dos scripts SQL, implementação inicial do Back-End e elaboração do diagrama de classes, além da evolução do protótipo do Front-End no Figma.

### Sprint 3
Implementação dos models e da área administrativa do sistema no Django, além da atualização do Back-End e das telas do Front-End conforme as modificações e requisitos aprovados pela cliente (stakeholder).

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- React
- Git
- GitHub
- Figma

## 📂 Estrutura do projeto

As implementações atuais ficam organizadas por tecnologia:

- `front-end/` — aplicação React e Vite.
- `backend-node/` — API REST em Node.js, Express e MySQL.
- `backend_raiz/` — implementação Django, incluindo configuração, models e migrações.
- `docs/` — relatório do Projeto Integrador.

As pastas `back-end/` e `front-end-antigo/` foram mantidas porque contêm arquivos diferentes das implementações atuais. `back-end/` inclui um banco SQLite versionado; `front-end-antigo/` inclui páginas administrativas e versões antigas de páginas de produtos. Elas foram preservadas para não remover dados ou materiais que ainda possam ser importantes.


Central-da-Estampa/  
│  
├── src/  
│   ├── components/  
│   ├── pages/  
│   ├── assets/  
│   └── ...  
│  
├── public/  
│  
├── README.md  
├── package.json  
└── ...  

## 📁 Principais diretórios

-src/ — reúne os principais arquivos e códigos-fonte da aplicação.

-components/ — contém componentes reutilizáveis da interface.

-pages/ — reúne as páginas da aplicação.

-assets/ — armazena imagens, ícones e outros recursos utilizados no projeto.

-public/ — contém arquivos públicos utilizados pela aplicação.

-README.md — documentação e informações gerais do projeto.

-package.json — arquivo de configuração e gerenciamento das dependências do projeto.

#### 📌 Observação: a estrutura acima poderá ser atualizada conforme a organização final dos arquivos e a evolução do projeto.

## 🚀 Começando
Essas instruções permitirão que você obtenha uma cópia do projeto em operação na sua máquina local para fins de desenvolvimento e teste.

### 📋 Pré-requisitos
Para rodar o projeto localmente, você precisará das seguintes ferramentas:
- Editor de código [VS Code](https://code.visualstudio.com/)
- Extensão **Live Server** (ou Live Preview) instalada no VS Code
- Um navegador web (recomendamos o Google Chrome)

### 🔧 Instalação
Siga os passos abaixo para executar o projeto no seu ambiente de desenvolvimento:

1. Faça o clone deste repositório (ou baixe o arquivo ZIP e extraia na sua máquina):
`git clone [https://github.com/infocbra/2025-2-vespertino-pi1-g8-2025-2.git](https://github.com/infocbra/2025-2-vespertino-pi1-g8-2025-2.git)

2. Abra a pasta do projeto no VS Code.

3. No painel de arquivos à esquerda, localize o arquivo `index.html`.

4. Clique com o botão direito do mouse sobre o arquivo `index.html` e selecione a opção **Open with Live Server** (ou clique no botão "Go Live" na barra inferior direita do VS Code).

5. O projeto será aberto e renderizado automaticamente em uma nova aba do seu navegador padrão.

## 👥 Equipe

- **Ana Caren Ferreira A. Martins**
- **Camilla Marianny Lima Chaves**
- **Isabella Cristina Cordeiro de Assis**
- **Yngrid dos Santos Paiva**

## 📂 Organização do repositório

Este repositório reúne os materiais e registros do projeto, incluindo:

- documentação do projeto;
- código-fonte do MVP desenvolvido;
- materiais de apoio ao desenvolvimento;
- registros de acompanhamento do projeto.

## 📚 Projeto Integrador

O projeto faz parte das atividades da disciplina Projeto Integrador, do curso de Tecnologia em Sistemas para Internet (TSI) do Instituto Federal de Brasília (IFB).

O desenvolvimento é realizado de forma colaborativa pela equipe, utilizando ferramentas de prototipação, documentação, controle de versão e acompanhamento das atividades.

## 📌 Status do projeto

🚧 Em desenvolvimento

O projeto está sendo desenvolvido e aprimorado de acordo com as etapas, pesquisas, validações e necessidades identificadas ao longo do processo.
