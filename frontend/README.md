# Frontend — Portfolio

Página pessoal de portfólio com HTML, CSS e JavaScript puro (vanilla).

## O que tem aqui

- **Header** com menu de navegação (About, Projects, Contact) e menu mobile
- **Hero** com apresentação curta
- **Projects** com grid de cartões (renderizado por JavaScript)
- **Contact** com e-mail, LinkedIn e formulário que envia de verdade para a API
- **Footer** com direitos autorais e contato

## Tecnologias

- HTML5
- CSS3 (variáveis CSS, layout responsivo, tema escuro)
- JavaScript (vanilla, sem frameworks)

## Como abrir

Não precisa do Node.js. Basta abrir o arquivo `index.html` diretamente no navegador:

```
C:\Users\User\Desktop\portfolio\frontend\index.html
```

## Como testar o formulário de contato

O formulário envia os dados para a API em `http://localhost:3000/api/contato`. Para funcionar, a API precisa estar rodando:

1. Abra o terminal na pasta `api/`
2. Rode `node server.js`
3. Abra o `index.html` no navegador e preencha o formulário

## Estrutura de pastas

```
frontend/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

## Regras

- Esta pasta NÃO deve ter `node_modules`, `package.json` nem `.env`.
- O backend (API) fica na pasta `api/`.