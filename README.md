🍔 DevBurguer — Sistema de Hamburgueria Comercial

Projeto full stack de uma hamburgueria comercial, desenvolvido para simular um sistema real de pedidos, cadastro de produtos e integração entre front-end e back-end.

A aplicação segue uma arquitetura clássica, separando responsabilidades e utilizando tecnologias amplamente usadas no mercado.

📌 Visão Geral

O DevBurguer é um sistema completo para uma hamburgueria, permitindo:

Cadastro e listagem de produtos

Organização de pedidos

Comunicação entre front-end e back-end via API REST

Estrutura preparada para integração com pagamento (Stripe – desativado em ambiente local)

🖥️ Front-end

Desenvolvido com foco em desempenho, simplicidade e boas práticas modernas.

Tecnologias utilizadas:

React

Vite

JavaScript (ES6+)

HTML5

CSS3

Principais características:

Interface responsiva

Consumo de API REST

Organização por componentes

Ambiente rápido de desenvolvimento com Vite

⚙️ Back-end

Responsável por toda a regra de negócio e persistência de dados.

Tecnologias utilizadas:

Node.js

Express

PostgreSQL (dados relacionais)

MongoDB (cadastro de produtos)

Docker

JavaScript (ES Modules)

Principais características:

API REST estruturada

Validação de dados

Separação por controllers, rotas e serviços

Preparado para rodar em containers Docker

Integração com Stripe (desabilitada em ambiente local)

🗄️ Banco de Dados

PostgreSQL: utilizado para dados relacionais do sistema

MongoDB: utilizado para cadastro e gerenciamento de produtos

Essa abordagem híbrida permite flexibilidade e escalabilidade, seguindo práticas comuns em sistemas comerciais.

🐳 Docker

O projeto utiliza Docker para facilitar:

Padronização do ambiente

Execução consistente em diferentes máquinas

Preparação para deploy

🚀 Como executar o projeto (ambiente local)
Pré-requisitos

Node.js

Yarn ou NPM

Docker

PostgreSQL

MongoDB

Back-end
cd backend
yarn install
yarn dev

Front-end
cd frontend
yarn install
yarn dev

🔒 Observações

Integrações externas (como pagamento com Stripe) estão desativadas no ambiente local

Variáveis sensíveis são gerenciadas via .env

Projeto estruturado para fins de estudo e simulação de ambiente real

📚 Objetivo do Projeto

Este projeto foi desenvolvido com foco em:

Prática de desenvolvimento full stack

Organização de código

Uso de múltiplos bancos de dados

Simulação de um sistema comercial real