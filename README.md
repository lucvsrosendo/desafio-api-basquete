# API de Gerenciamento de Basquete

Uma pequena REST API desenvolvida com **Node.js** e **Express** que demonstra uma separação clara no estilo **MVC**: as rotas delegam funções aos controllers, e os dados de negócio residem em um armazenamento em memória (ideal para demonstrações e portfólios — os dados são resetados quando o servidor é reiniciado).

## Funcionalidades

- **Times** com `id`, `name`, `city` e `conference`.
- **Jogadores** com `id`, `name`, `position` e `teamId`.
- Operações de listagem e criação para ambos os recursos.
- **Validação** em `POST /api/players`: `name` ou `position` ausentes ou vazios retornam **400** com uma mensagem JSON clara.

## Requisitos

- [Node.js](https://nodejs.org/) (LTS recomendada)

## Instalação

```bash
npm install