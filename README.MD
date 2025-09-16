# F1 Minimal REST API

API REST minimal desenvolvida em TypeScript com Fastify, fornecendo dados de equipes e pilotos da Fórmula 1. Ideal para estudos, prototipagem e integrações rápidas.

## Funcionalidades

- Listagem de equipes de Fórmula 1
- Listagem de pilotos de Fórmula 1
- Consulta de piloto por ID

## Tecnologias Utilizadas

- [TypeScript](https://www.typescriptlang.org/)
- [Fastify](https://www.fastify.io/)
- [@fastify/cors](https://github.com/fastify/fastify-cors)

## Instalação

1. Clone o repositório:
   ```
   git clone [LINK DO REPOSITÓRIO]
   ```
2. Instale as dependências:
   ```
   npm install
   ```
3. Inicie o servidor:
   ```
   npm run dev
   ```
   O servidor será iniciado na porta 5555.

## Endpoints

### Listar equipes

```
GET /teams
```

### Listar pilotos

```
GET /drivers
```

### Buscar piloto por ID

```
GET /drivers/:id
```

#### Exemplo de resposta para `/drivers/1`:

```json
{
  "id": 1,
  "name": "George Russell",
  "team": "Mercedes"
}
```

## Licença

Este projeto está licenciado sob a licença MIT.

## Desenvolvedor

Enzo J O Pereira