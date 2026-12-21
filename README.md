# Dev Burguer | Aplicação full stack

Hamburgueria de estudo com catálogo, carrinho, pedidos e painel administrativo. Esta versão reúne a interface React/Vite e a API Node.js/Express. As versões separadas permanecem como histórico do aprendizado.

## O que está implementado

- **Cliente:** cadastro, login, consulta a categorias e produtos, filtro do cardápio e carrinho.
- **Pedidos:** o front solicita uma intenção de pagamento à API; a integração Stripe e o envio do pedido aparecem no fluxo de checkout.
- **Administração:** lista e atualização de pedidos, cadastro e edição de produtos.
- **Dados:** PostgreSQL/Sequelize para usuários, produtos e categorias; MongoDB/Mongoose para pedidos. O schema relacional está nas [migrations](backend/src/database/migrations/).

| Onde olhar | Conteúdo |
| --- | --- |
| [frontend/src/routes](frontend/src/routes/index.jsx) | Navegação de cliente e administração |
| [backend/src/routes.js](backend/src/routes.js) | Sessão em `POST /session`, catálogo, pedidos e intenção de pagamento |
| [frontend/src/components/Stripe](frontend/src/components/Stripe/) | Interface de checkout |

## Execução local

1. Configure instâncias locais e descartáveis de PostgreSQL e MongoDB. Revise a configuração do backend e aplique as migrations relacionais ao banco de desenvolvimento. Não use dados ou credenciais de produção.
2. Instale as dependências dentro de `backend/` e `frontend/` separadamente, respeitando os lockfiles. Rode `yarn dev` no backend (porta 3001) e no front-end; abra a porta mostrada pelo Vite.
3. Para avaliar apenas navegação e catálogo, não tente pagar. Caso queira testar checkout, configure a Stripe exclusivamente no modo de teste, incluindo `STRIPE_SECRET_KEY` no backend, e use somente dados fictícios.

As rotas e os fluxos acima estão no código. A conclusão de um pagamento depende da configuração do ambiente e não é requisito para avaliar a arquitetura.

**Licença:** consulte [LICENSE](LICENSE).
