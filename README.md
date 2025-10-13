# Petshop Frontend

## Descrição
Este é o frontend de uma aplicação para gerenciamento de petshops, desenvolvido em **Vue 3** com **Vite** como ferramenta de build. A interface fornece uma experiência de usuário amigável para interagir com as funcionalidades do backend, como gerenciamento de clientes, raças, pets, tratamentos e autenticação. O projeto é configurado para rodar localmente ou em contêineres com **Docker**.

## Pré-requisitos
Antes de começar, certifique-se de ter instalado:
- **Node.js** (versão 20 ou superior)
- **Docker** e **Docker Compose** (opcional, para execução em contêineres)

## Configuração Recomendada
### IDE
Recomendamos o uso do **Visual Studio Code** com a extensão oficial do Vue:
- Instale o [VS Code](https://code.visualstudio.com/).
- Instale a extensão [Vue (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.volar).
- **Desative** a extensão **Vetur**, se instalada, para evitar conflitos.

### Navegador
Para uma melhor experiência de desenvolvimento, instale as ferramentas de desenvolvimento do Vue:
- **Navegadores baseados em Chromium** (Chrome, Edge, Brave, etc.):
  - [Vue.js DevTools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - Ative o [Custom Object Formatter no Chrome DevTools](http://bit.ly/object-formatters).
- **Firefox**:
  - [Vue.js DevTools](https://addons.mozilla.org/pt-BR/firefox/addon/vue-js-devtools/)
  - Ative o [Custom Object Formatter no Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/).

## Configuração do Projeto

### Instalação
Para instalar as dependências do projeto, execute:
```bash
npm install
```

### Desenvolvimento
Para rodar o projeto em modo de desenvolvimento com recarga automática:
```bash
npm run dev
```

A aplicação estará disponível em: `http://localhost:5173` (ou outra porta indicada pelo Vite).

### Produção
Para compilar e minificar o projeto para produção:
```bash
npm run build
```

Os arquivos gerados estarão na pasta `dist/`.

### Lint
Para verificar e corrigir problemas de código com **ESLint**:
```bash
npm run lint
```

## Executando com Docker
Para rodar o frontend com **Docker**, é necessário que o backend esteja configurado e em execução. Siga os passos abaixo:

1. Certifique-se de que o backend está rodando (consulte o README do backend para instruções).
2. Execute o comando abaixo para subir o frontend:
   ```bash
   sudo docker compose up --build -d
   ```

A aplicação estará acessível em: `http://localhost:8080`.

## Usuários de Teste
A aplicação utiliza autenticação baseada em **JWT** para acessar as telas. Para facilitar os testes, o backend (ao executar os seeders) cria dois usuários de teste que podem ser usados para fazer login no frontend:

- **Usuário Admin**:
  - **CPF**: 123.456.789-00
  - **Senha**: admin123
  - **Perfil**: admin
  - **Descrição**: Possui acesso completo a todas as telas e funcionalidades do sistema.

- **Usuário Cliente**:
  - **CPF**: 987.654.321-00
  - **Senha**: client123
  - **Perfil**: client
  - **Descrição**: Possui acesso restrito às telas e funcionalidades destinadas a clientes.

Para usar esses usuários, certifique-se de que o backend está configurado e os seeders foram executados (`npx sequelize-cli db:seed:all`). Acesse a tela de login no frontend e insira o CPF e a senha correspondentes.

## Estrutura do Projeto
- **`src/`**: Contém o código-fonte da aplicação (componentes Vue, rotas, estilos, etc.).
- **`public/`**: Arquivos estáticos que não passam pelo processo de build.
- **`dist/`**: Pasta gerada após o build para produção.
- **`docker-compose.yml`**: Configuração para rodar o frontend com Docker.

## Dependências Principais
- **Vue 3**: Framework JavaScript para construção da interface.
- **Vite**: Ferramenta de build rápida e moderna.
- **ESLint**: Ferramenta de linting para manter a qualidade do código.

## Integração com o Backend
Este frontend foi projetado para se comunicar com o backend do Petshop, disponível em `http://localhost:3000` por padrão. Certifique-se de configurar corretamente as variáveis de ambiente ou o proxy do Vite (se necessário) para apontar para o endereço correto do backend.