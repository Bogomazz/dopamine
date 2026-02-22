# Dophamin

NestJS application with GraphQL and MongoDB.

## Prerequisites

- Node.js
- Docker

## Getting started

### Start MongoDB

```bash
docker compose up -d
```

### Install dependencies

```bash
npm install
```

### Run the service

```bash
# development (watch mode)
npm run start:dev

# production
npm run build
npm run start:prod
```

## Run tests

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```
