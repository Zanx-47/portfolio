# Portfolio — Pedro Zancanaro

Portfólio pessoal para processos seletivos de estágio e faculdade (2027).  
Site front-end + API back-end com banco de dados PostgreSQL.

## Links

- **Site:** abra `frontend/index.html` diretamente no navegador
- **API:** `http://localhost:3000` (precisa rodar `node server.js` na pasta `api/`)
- **GitHub:** https://github.com/Zanx-47/portfolio

## Estrutura

portfolio/
├── frontend/             <- FRONT-END (HTML, CSS, JS puro)
│   ├── index.html
│   ├── css/style.css
│   ├── js/main.js
│   └── README.md
├── api/                  <- BACK-END (Node.js + Express + Postgres)
│   ├── server.js
│   ├── .env              (não sobe para o GitHub)
│   ├── .gitignore
│   ├── package.json
│   └── node_modules/     (não sobe para o GitHub)
├── README.md             <- este arquivo
└── AGENTS.md             <- notas do projeto

## Tecnologias

| Camada | Tecnologia |
|--------|------------|
| Frontend | HTML5, CSS3, JavaScript (vanilla) |
| Backend | Node.js, Express |
| Banco | PostgreSQL |
| Config | dotenv, cors |

## Como rodar

### 1. Ver o site (front-end)

Não precisa do Node.js. Basta abrir o arquivo:

C:\Users\User\Desktop\portfolio\frontend\index.html

### 2. Rodar a API (back-end)

1. Abra o terminal na pasta `api/`
2. Rode:

   ```bash
   node server.js
3. Teste no navegador:
- http://localhost:3000
- http://localhost:3000/api/projects
3. Testar o formulário de contato
O formulário envia para POST http://localhost:3000/api/contato.
A API precisa estar rodando (passo 2) para funcionar.
 Pré-requisitos
- Node.js instalado (para a API)
- PostgreSQL instalado localmente com banco portfoliodb
- Arquivo api/.env configurado com DATABASE_URL
 Nunca suba o arquivo .env nem a pasta node_modules/ para o GitHub.
 Licença
Portfólio pessoal desenvolvido para processos seletivos de estágio e faculdade.
Feito com por Pedro Zancanaro