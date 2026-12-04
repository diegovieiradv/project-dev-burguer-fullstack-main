# Dev Burguer Full Stack

Projeto de estudo que simula uma hamburgueria, com catálogo, categorias e criação de pedidos. Reúne frontend React/Vite e backend Node.js no mesmo repositório.

| Parte | Onde olhar |
| --- | --- |
| Frontend | [`frontend/`](frontend/) · navegação e interface do catálogo |
| API | [`backend/`](backend/) · rotas, regras e persistência |
| Banco | [`backend/src/database/migrations/`](backend/src/database/migrations/) · evolução do schema |

## Primeira leitura

1. Veja o [arquivo de rotas](backend/src/routes.js) para entender a API.
2. Confira as [migrations](backend/src/database/migrations/) antes de configurar um banco de desenvolvimento.
3. Frontend e backend têm scripts `dev` nos respectivos `package.json`. Configure os serviços em ambiente local antes de testar o fluxo.

O pagamento faz parte do escopo do projeto, mas não é necessário ativar pagamentos reais para avaliar a arquitetura. Use somente ambiente e chaves de teste em qualquer integração.

As versões separadas de frontend e backend permanecem como histórico. Esta é a versão para entender o projeto integrado.

## Licença

[Licença do projeto](LICENSE).
