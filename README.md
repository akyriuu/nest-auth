# US - 🔐 Auth API — NestJS + Prisma + JWT

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

> A REST API built with **NestJS** and **Prisma ORM**, featuring a complete
> **JWT**-based authentication system (access + refresh tokens) with **Local**
> and **JWT** Passport strategies, plus a user management module.

---

## 📖 About the project

This project is the backend of an application that requires **secure and
scalable authentication**. It follows NestJS's modular architecture, clearly
separating concerns between **Auth**, **Users**, and **Prisma**, which makes
the codebase easier to maintain, test, and evolve.

The authentication flow uses **access tokens** (short-lived) and **refresh
tokens** (long-lived), allowing secure sessions without requiring the user to
log in constantly, following industry best practices.

---

## ✨ Features

- 🔑 **User registration** with data validation via DTOs (`class-validator`)
- 🔓 **Login** with a Local strategy (email/password) via Passport
- 🔁 **Token refresh** to renew the session without a new login
- 🚪 **Logout** with session/refresh token invalidation
- 🛡️ **Protected routes** with `JwtAuthGuard` + `JwtStrategy`
- 👤 **Users module** for account management
- 🗄️ **Data persistence** with Prisma ORM
- ✅ **Global validation** of payloads with `ValidationPipe`
  (`whitelist`, `forbidNonWhitelisted`, `transform`)
- 🌱 Environment configuration via `.env` (dotenv)

---

## 🛠️ Tech stack

| Category         | Technology                                    |
| ---------------- | --------------------------------------------- |
| Framework        | [NestJS](https://nestjs.com/)                 |
| Language         | TypeScript                                    |
| ORM              | [Prisma](https://www.prisma.io/)              |
| Authentication   | JWT + Passport (`local` and `jwt` strategies) |
| Validation       | `class-validator` / `class-transformer`       |
| Environment vars | `dotenv`                                      |
| Database         | Configurable via `DATABASE_URL` (Prisma)      |

---

## 📂 Project structure

```
src/
├── auth/
│   ├── dto/
│   │   ├── login.dto.ts
│   │   ├── register.dto.ts
│   │   ├── refresh.dto.ts
│   │   └── logout.dto.ts
│   ├── guards/
│   │   └── jwt-auth.guard.ts
│   ├── strategies/
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   ├── types/
│   │   └── jwt-payload.type.ts
│   ├── utils/
│   │   └── token.util.ts
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
│
├── users/
│   ├── users.controller.ts
│   ├── users.module.ts
│   └── users.service.ts
│
├── prisma/
│   ├── prisma.module.ts
│   └── prisma.service.ts
│
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts

prisma/
├── schema.prisma
└── migrations/

prisma.config.ts
```

---

## 🚀 Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A database supported by Prisma (PostgreSQL, MySQL, SQL Server, etc.)

### 1. Clone the repository

```bash
git clone https://github.com/akyriuu/<repository-name>.git
cd <repository-name>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the project root based on the example below:

```env
# Database (Prisma)
DATABASE_URL="postgresql://user:password@localhost:5432/database_name?schema=public"

# Server
PORT=3000

# JWT
JWT_SECRET="your_access_token_secret"
JWT_REFRESH_SECRET="your_refresh_token_secret"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
```

> ⚠️ Adjust the JWT variable names according to what is defined in
> `src/auth/utils/token.util.ts` and the strategies.

### 4. Set up the database with Prisma

```bash
# Generate the Prisma client
npx prisma generate

# Apply migrations
npx prisma migrate dev
```

### 5. Run the project

```bash
# Development mode (with watch)
npm run start:dev

# Production
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000` (or the port set in `PORT`).

---

## 📡 API Endpoints

### 🔐 Auth (`/auth`)

| Method | Route            | Description                                                | Auth               |
| ------ | ---------------- | ---------------------------------------------------------- | ------------------ |
| POST   | `/auth/register` | Creates a new user account                                 | ❌                 |
| POST   | `/auth/login`    | Authenticates the user (Local Strategy) and returns tokens | ❌                 |
| POST   | `/auth/refresh`  | Issues a new access token from the refresh token           | Refresh Token      |
| POST   | `/auth/logout`   | Invalidates the user's session/refresh token               | JWT (Access Token) |

### 👤 Users (`/users`)

| Method | Route        | Description                    | Auth |
| ------ | ------------ | ------------------------------ | ---- |
| GET    | `/users`     | Lists registered users         | JWT  |
| GET    | `/users/:id` | Returns a specific user's data | JWT  |

> 📝 Exact routes, parameters, and business rules may vary depending on the
> implementation of `auth.controller.ts` and `users.controller.ts` — adjust
> this section based on the final source code.

---

## 🔄 Authentication flow

1. **Registration** — the user submits their data (`register.dto.ts`),
   validated by the global `ValidationPipe`, and the account is created via
   Prisma.
2. **Login** — the user submits email/password (`login.dto.ts`); the
   `LocalStrategy` validates the credentials and `AuthService` generates the
   **access token** and **refresh token** (via `token.util.ts`).
3. **Accessing protected routes** — the access token is sent in the
   `Authorization: Bearer <token>` header and validated by the `JwtStrategy`
   through the `JwtAuthGuard`.
4. **Refresh** — when the access token expires, the client sends the refresh
   token (`refresh.dto.ts`) to obtain a new access token without logging in
   again.
5. **Logout** — the client sends `logout.dto.ts` to invalidate the refresh
   token and end the session.

---

## 📜 Available scripts

| Command                  | Description                                             |
| ------------------------ | ------------------------------------------------------- |
| `npm run start`          | Starts the application                                  |
| `npm run start:dev`      | Starts in development mode (watch mode)                 |
| `npm run start:prod`     | Starts the built (production) version                   |
| `npm run build`          | Compiles the TypeScript project                         |
| `npx prisma generate`    | Generates the Prisma Client                             |
| `npx prisma migrate dev` | Creates/applies migrations in a development environment |
| `npx prisma studio`      | Opens a visual interface for the database               |

---

## 🗺️ Roadmap

- [ ] Interactive documentation with Swagger/OpenAPI
- [ ] Unit and e2e tests (Jest)
- [ ] Password recovery via email
- [ ] Rate limiting on authentication routes
- [ ] Roles and permissions (RBAC)
- [ ] Automated deployment (CI/CD)

---

## 👨‍💻 Author

**Marcus Vinícius Carneiro dos Santos**
FullStack Developer, focused on Back-End (Node.js, NestJS, Prisma)

- GitHub: [@akyriuu](https://github.com/akyriuu)
- LinkedIn: [marcus-vinícius](https://www.linkedin.com/in/marcus-vinícius-4a9a713a0/)

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

# 🇧🇷


# 🔐 Auth API — NestJS + Prisma + JWT

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

> API REST construída com **NestJS** e **Prisma ORM**, com um sistema completo de
> autenticação baseado em **JWT** (access + refresh tokens) e estratégias
> **Local** e **JWT** via Passport, além de um módulo de gerenciamento de usuários.

---

## 📖 Sobre o projeto

Este projeto é o backend de uma aplicação que precisa de **autenticação segura e
escalável**. Ele foi construído seguindo a arquitetura modular do NestJS, separando
claramente as responsabilidades entre **Auth**, **Users** e **Prisma**, o que
facilita manutenção, testes e evolução do sistema.

O fluxo de autenticação utiliza **access tokens** (curta duração) e **refresh
tokens** (longa duração), permitindo sessões seguras sem exigir login constante
do usuário, seguindo boas práticas de mercado.

---

## ✨ Funcionalidades

- 🔑 **Registro de usuários** com validação de dados via DTOs (`class-validator`)
- 🔓 **Login** com estratégia Local (e-mail/senha) via Passport
- 🔁 **Refresh de token** para renovar a sessão sem novo login
- 🚪 **Logout** com invalidação de sessão/refresh token
- 🛡️ **Rotas protegidas** com `JwtAuthGuard` + `JwtStrategy`
- 👤 **Módulo de usuários** para gerenciamento de contas
- 🗄️ **Persistência de dados** com Prisma ORM
- ✅ **Validação global** de payloads com `ValidationPipe`
  (`whitelist`, `forbidNonWhitelisted`, `transform`)
- 🌱 Configuração de ambiente via `.env` (dotenv)

---

## 🛠️ Tecnologias utilizadas

| Categoria        | Tecnologia                                  |
|-------------------|----------------------------------------------|
| Framework         | [NestJS](https://nestjs.com/)                |
| Linguagem         | TypeScript                                    |
| ORM               | [Prisma](https://www.prisma.io/)             |
| Autenticação      | JWT + Passport (`local` e `jwt` strategies)  |
| Validação         | `class-validator` / `class-transformer`      |
| Variáveis de ambiente | `dotenv`                                  |
| Banco de dados    | Configurável via `DATABASE_URL` (Prisma)     |

---

## 📂 Estrutura do projeto

```
src/
├── auth/
│   ├── dto/
│   │   ├── login.dto.ts
│   │   ├── register.dto.ts
│   │   ├── refresh.dto.ts
│   │   └── logout.dto.ts
│   ├── guards/
│   │   └── jwt-auth.guard.ts
│   ├── strategies/
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   ├── types/
│   │   └── jwt-payload.type.ts
│   ├── utils/
│   │   └── token.util.ts
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
│
├── users/
│   ├── users.controller.ts
│   ├── users.module.ts
│   └── users.service.ts
│
├── prisma/
│   ├── prisma.module.ts
│   └── prisma.service.ts
│
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts

prisma/
├── schema.prisma
└── migrations/

prisma.config.ts
```

---

## 🚀 Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (LTS recomendado)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Um banco de dados suportado pelo Prisma (PostgreSQL, MySQL, SQL Server, etc.)

### 1. Clonar o repositório

```bash
git clone https://github.com/akyriuu/<nome-do-repositorio>.git
cd <nome-do-repositorio>
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com base no exemplo abaixo:

```env
# Banco de dados (Prisma)
DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco?schema=public"

# Servidor
PORT=3000

# JWT
JWT_SECRET="sua_chave_secreta_de_access_token"
JWT_REFRESH_SECRET="sua_chave_secreta_de_refresh_token"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
```

> ⚠️ Ajuste os nomes das variáveis de JWT de acordo com o que está definido em
> `src/auth/utils/token.util.ts` e nas strategies.

### 4. Configurar o banco de dados com Prisma

```bash
# Gerar o client do Prisma
npx prisma generate

# Aplicar as migrations
npx prisma migrate dev
```

### 5. Executar o projeto

```bash
# Ambiente de desenvolvimento (com watch mode)
npm run start:dev

# Ambiente de produção
npm run build
npm run start:prod
```

A API ficará disponível em `http://localhost:3000` (ou na porta definida em `PORT`).

---

## 📡 Endpoints da API

### 🔐 Auth (`/auth`)

| Método | Rota             | Descrição                                              | Autenticação      |
|--------|------------------|----------------------------------------------------------|--------------------|
| POST   | `/auth/register` | Cria uma nova conta de usuário                            | ❌                  |
| POST   | `/auth/login`    | Autentica o usuário (Local Strategy) e retorna os tokens  | ❌                  |
| POST   | `/auth/refresh`  | Gera um novo access token a partir do refresh token       | Refresh Token      |
| POST   | `/auth/logout`   | Invalida a sessão/refresh token do usuário                | JWT (Access Token) |

### 👤 Users (`/users`)

| Método | Rota          | Descrição                          | Autenticação |
|--------|---------------|----------------------------------------|---------------|
| GET    | `/users`      | Lista os usuários cadastrados          | JWT            |
| GET    | `/users/:id`  | Retorna os dados de um usuário          | JWT            |

> 📝 As rotas exatas, parâmetros e regras de negócio podem variar de acordo com a
> implementação de `auth.controller.ts` e `users.controller.ts` — ajuste esta
> seção conforme o código-fonte final.

---

## 🔄 Fluxo de autenticação

1. **Registro** — o usuário envia seus dados (`register.dto.ts`), validados pelo
   `ValidationPipe` global, e a conta é criada via Prisma.
2. **Login** — o usuário envia e-mail/senha (`login.dto.ts`); a `LocalStrategy`
   valida as credenciais e o `AuthService` gera o **access token** e o
   **refresh token** (via `token.util.ts`).
3. **Acesso a rotas protegidas** — o access token é enviado no header
   `Authorization: Bearer <token>` e validado pela `JwtStrategy` através do
   `JwtAuthGuard`.
4. **Refresh** — quando o access token expira, o cliente envia o refresh token
   (`refresh.dto.ts`) para obter um novo access token sem precisar logar de novo.
5. **Logout** — o cliente envia `logout.dto.ts` para invalidar o refresh token
   e encerrar a sessão.

---

## 📜 Scripts disponíveis

| Comando                | Descrição                                      |
|--------------------------|--------------------------------------------------|
| `npm run start`          | Inicia a aplicação                                |
| `npm run start:dev`      | Inicia em modo desenvolvimento (watch mode)       |
| `npm run start:prod`     | Inicia a versão buildada (produção)               |
| `npm run build`          | Compila o projeto TypeScript                      |
| `npx prisma generate`    | Gera o Prisma Client                              |
| `npx prisma migrate dev` | Cria/aplica migrations em ambiente de desenvolvimento |
| `npx prisma studio`      | Abre uma interface visual para o banco de dados   |

---

## 🗺️ Roadmap

- [ ] Documentação interativa com Swagger/OpenAPI
- [ ] Testes unitários e e2e (Jest)
- [ ] Recuperação de senha por e-mail
- [ ] Rate limiting nas rotas de autenticação
- [ ] Roles e permissões (RBAC)
- [ ] Deploy automatizado (CI/CD)

---

## 👨‍💻 Autor

**Marcus Vinícius Carneiro dos Santos**
Desenvolvedor FullStack, com foco em Back-End (Node.js, NestJS, Prisma)

- GitHub: [@akyriuu](https://github.com/akyriuu)
- LinkedIn: [marcus-vinícius](https://www.linkedin.com/in/marcus-vinícius-4a9a713a0/)

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
