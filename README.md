# 💸 API Sistema de Reembolso

API desenvolvida para um sistema de reembolso corporativo, fornecendo dados e funcionalidades para uma aplicação front-end. O sistema permite que colaboradores cadastrem solicitações de reembolso por despesas de trabalho, com autenticação, autorização e upload de comprovantes.

---

## 🛠️ Tecnologias Utilizadas

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![Multer](https://img.shields.io/badge/Multer-FF6600?style=for-the-badge&logoColor=white)

---

## ✨ Funcionalidades

- 🔐 **Autenticação e Autorização** com JWT
- 📋 **Cadastro de Solicitações** de reembolso com validação de dados via Zod
- 📄 **Listagem com Paginação** de solicitações
- 🔍 **Exibição de Solicitação Específica** por ID
- 📁 **Upload de Arquivos** (comprovantes) com validação e manipulação
- 🖼️ **Rota para Exibição de Arquivo** enviado pelo colaborador

---

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js v18+
- Docker Desktop

### Passo a Passo

**1. Clone o repositório:**
```bash
git clone https://github.com/FernandoCyber3/API-Sistema-de-Reembolso.git
cd API-Sistema-de-Reembolso
```

**2. Instale as dependências:**
```bash
npm install
```

**3. Configure o ambiente:**

Crie um arquivo `.env` na raiz do projeto:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/reembolso?schema=public"
JWT_SECRET="sua_chave_secreta"
PORT=3333
```

**4. Suba o banco e execute as migrations:**
```bash
docker-compose up -d
npx prisma migrate deploy
```

**5. Inicie o servidor:**
```bash
npm run dev
```

> O servidor estará disponível em: http://localhost:3333

---

## 📚 Principais Endpoints

### 🔑 Autenticação

| Método | Rota | Descrição | Acesso |
|---|---|---|---|
| `POST` | `/sessions` | Login e geração de Token JWT | Público |

### 📋 Solicitações de Reembolso

| Método | Rota | Descrição | Acesso |
|---|---|---|---|
| `POST` | `/requests` | Cadastrar nova solicitação | Autenticado |
| `GET` | `/requests` | Listar solicitações (paginado) | Autenticado |
| `GET` | `/requests/:id` | Exibir solicitação específica | Autenticado |

### 📁 Arquivos

| Método | Rota | Descrição | Acesso |
|---|---|---|---|
| `POST` | `/requests/:id/upload` | Upload de comprovante | Autenticado |
| `GET` | `/files/:filename` | Exibir arquivo enviado | Autenticado |

---

## ⚠️ Tratamento de Erros

| Status | Descrição |
|---|---|
| `400 Bad Request` | Erros de validação (Zod) ou lógica de negócio |
| `401 Unauthorized` | Token ausente, expirado ou inválido |
| `403 Forbidden` | Usuário sem permissão de acesso |
| `404 Not Found` | Recurso não encontrado |

---

## 🔒 Autenticação

Todas as rotas protegidas exigem o envio do token no cabeçalho da requisição:
```http
Authorization: Bearer <seu_token_jwt>
```
