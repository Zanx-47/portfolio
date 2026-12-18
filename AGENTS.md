# AGENTS.md — Portfolio (2027)

Este arquivo resume as decisões, estrutura e próximos passos do projeto de portfólio pessoal.
Escrito em português para facilitar o acompanhamento, mas **código, nomes de arquivos, variáveis e comandos estão sempre em inglês**.

---

## 1. Objetivo

Criar um portfólio pessoal (site + API + GitHub + LinkedIn) para usar em processos seletivos de estágio e faculdade em 2027.

- Frontend: site simples com HTML/CSS/JavaScript puro (vanilla JS primeiro, React depois).
- Backend: API em Node.js com Express e PostgreSQL.
- Hospedagem do código: GitHub.
- Tempo disponível: 4–7 horas por semana, começando nas férias.
- Usuário tem TDAH: instruções devem ser simples, passo a passo, uma coisa de cada vez.

---

## 2. Estrutura de pastas (no computador)

```
C:\Users\User\Desktop\portfolio\
├── frontend\             <- FRONT-END (apenas HTML, CSS e JS)
│   ├── index.html
│   ├── css\
│   │   └── style.css
│   └── js\
│       └── main.js
├── api\                  <- BACK-END (Node.js + Express + Postgres)
│   ├── server.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── node_modules\
├── frontend\             <- FRONT-END (apenas HTML, CSS e JS)
│   ├── index.html
│   ├── css\
│   │   └── style.css
│   ├── js\
│   │   └── main.js
│   └── README.md
├── AGENTS.md             <- este arquivo
└── README.md             <- índice com links para os projetos
```

**Regras importantes:**
- A pasta `frontend/` NÃO deve ter `node_modules`, `package.json` nem `.env`.
- A pasta `api/` é onde ficam o `server.js`, `.env`, `package.json` e `node_modules/`.
- Nunca usar `@` no nome de pastas (ex: não usar `@site/`). Use nomes simples em inglês, sem espaços e sem símbolos.

---

## 3. Tecnologias escolhidas

| Camada | Tecnologia | Para quê serve |
|--------|------------|----------------|
| Frontend | HTML5 + CSS3 + JavaScript (vanilla) | Página do portfólio que abre no navegador |
| Backend | Node.js + Express | Servidor e rotas da API |
| Banco | PostgreSQL (`pg`) | Armazenar dados dos projetos (futuro) |
| Config | dotenv | Ler variáveis do arquivo `.env` |
| CORS | cors | Permitir requisições do frontend no navegador |
| Versionamento | Git + GitHub | Salvar histórico e publicar o código |

---

## 4. Arquivos principais

### `frontend/index.html`
Página inicial com seções: Header, Hero, About, Projects, Contact e Footer. Usa `css/style.css` e `js/main.js`.

### `frontend/css/style.css`
Estilos com variáveis CSS (`:root`), layout responsivo, grid de projetos e menu mobile.

### `frontend/js/main.js`
Interatividade: menu mobile, renderização de projetos no grid e envio do formulário de contato.

### `api/server.js`
Servidor Express com:
- `GET /` → retorna `{"message": "Portfolio API is online!"}`
- `GET /api/projects` → retorna lista fixa de projetos (depois virá do banco)
- `app.listen(PORT, ...)` → sobe o servidor na porta 3000

### `api/.env`
Variáveis de ambiente (NUNCA subir para o GitHub):

```
PORT=3000
DATABASE_URL=postgresql://postgres:sigaenfrente09@localhost:5432/portfoliodb
```

> Banco configurado localmente com sucesso.

### `api/.gitignore`
```
node_modules/
.env
.env.local
.DS_Store
```

---

## 5. Estado atual (o que já está pronto)

- [x] Pasta `portfolio/frontend/` criada com `index.html`, `css/style.css`, `js/main.js`, `README.md`.
- [x] Pasta `portfolio/api/` criada com `server.js`, `.env`, `.gitignore`, `package.json`, `node_modules/`.
- [x] `npm init -y` e `npm install express pg dotenv cors` executados com sucesso dentro de `api/`.
- [x] `server.js` escrito com Express, pg, dotenv, cors, rotas `GET /`, `GET /api/projects` e `POST /api/contato`, e `app.listen`.
- [x] Servidor testado — online em `http://localhost:3000` e `http://localhost:3000/api/projects`.
- [x] PostgreSQL instalado localmente — banco `portfoliodb` criado e conectado com sucesso.
- [x] Tabela `contatos` criada no banco `portfoliodb`.
- [x] `.env` atualizado com a `DATABASE_URL` real.
- [x] CORS habilitado na API (permite requisições do frontend aberto diretamente no navegador).
- [x] Formulário de contato do frontend envia para `POST /api/contato` de verdade.
- [x] Pasta `site/` renomeada para `frontend/`.
- [x] Tema escuro aplicado no CSS.
- [x] Link do LinkedIn atualizado.
- [x] Projeto "Portfolio Site" removido da lista de projetos.
- [x] Git inicializado, repositório criado no GitHub e push realizado.
- [x] `README.md` criado na raiz do repositório.
- [ ] Adicionar projeto React posteriormente (de acordo com o roadmap).

---

## 7. Como rodar o projeto (passo a passo)

### Ver o site (front-end)
Não precisa do Node. Basta dar duplo clique em `C:\Users\User\Desktop\portfolio\frontend\index.html` e abrir no navegador.

### Rodar a API (back-end)
1. Abra o terminal dentro da pasta `api/` (ex: `C:\Users\User\Desktop\portfolio\api\`).
2. Rode:
   ```bash
   node server.js
   ```
3. Deve aparecer: `Server running at http://localhost:3000`
4. Abra o navegador e teste:
   - `http://localhost:3000`
   - `http://localhost:3000/api/projects`
   - Teste o formulário de contato em `frontend/index.html`

---

## 8. Regras do Git e GitHub

- Não subir `node_modules/` nem `.env` para o GitHub.
- Cada projeto pode ser um repositório separado no GitHub (ex: `seuusuario/portfolio`, `seuusuario/api-estudos`).
- No README do repositório principal, colocar links para os outros repositórios.
- Comandos básicos (em inglês):
  ```bash
  git init
  git add .
  git commit -m "feat: descrição da alteração"
  git remote add origin https://github.com/seuusuario/repositorio.git
  git branch -M main
  git push -u origin main
  ```

---

## 9. Próximos passos (ordem sugerida)

1. (Depois) Adicionar um projeto em React.

---

> Se precisar continuar de onde parou, leia este arquivo primeiro. Ele resume tudo o que foi decidido até agora.