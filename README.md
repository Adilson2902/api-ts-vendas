# Estrutura inicial de uma API de vendas

**TypeScript · Express · TypeORM**

Base de estudo para organizar a entrada HTTP, os erros e a conexão com PostgreSQL. As pastas de módulos e serviços ainda são esboços de arquitetura.

## Por onde começar

- [src/shared/http/server.ts](./src/shared/http/server.ts)
- [src/shared/http/routes/index.ts](./src/shared/http/routes/index.ts)
- [src/shared/errors/AppError.ts](./src/shared/errors/AppError.ts)
- [src/shared/typeorm/index.ts](./src/shared/typeorm/index.ts)

## Execução local

```bash
yarn install
yarn lint
yarn dev
```

## Como conferir

Revise a configuração do TypeORM e prepare um PostgreSQL local antes de iniciar o servidor. Confira no índice de rotas quais caminhos estão registrados. O escopo atual é a infraestrutura do serviço.
