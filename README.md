## Logs e Auditoria
- Logs estruturados com traceId e userId no backend (`src/utils/logger.ts`)
- Auditoria de ações sensíveis implementada

## Proteção XSS/CSRF
- Middleware CSRF no backend (token via header `x-csrf-token`)
- Frontend Next.js já protege contra XSS por padrão

## Feature Flags
- Exemplo de uso em `frontend/src/featureFlags.ts`

## Onboarding
- Página de onboarding em `frontend/src/pages/onboarding.tsx`

## Política de Retenção
- Script para deletar logs antigos: `src/utils/retention.ts` e `src/scripts/runRetention.ts`

## Testes E2E
- Cypress configurado em `frontend/cypress.config.js`
- Exemplo de teste: `frontend/cypress/e2e/login.cy.js`
## Acessibilidade e Responsividade
- Todas as páginas seguem boas práticas de A11y (acessibilidade)
- Teste com Lighthouse, axe-core e leitores de tela recomendado
- Layout responsivo validado em mobile e desktop
- Veja `frontend/a11y-report.md` para checklist e recomendações
## LGPD/GDPR e Privacidade
- Adicione política de privacidade clara no frontend (ex: página /privacidade)
- Solicite consentimento para uso de dados sensíveis (cookies, analytics, etc.)
- Implemente anonimização e deleção de dados sob solicitação do usuário
- Garanta que logs e backups não exponham dados pessoais sensíveis
- Documente processos de atendimento a requisições de titulares (acesso, correção, exclusão)
# SaaS Multi-Tenant

Sistema completo para gestão multi-tenant com Express, Prisma, JWT, Next.js e Docker.

## Funcionalidades
- Isolamento de dados por empresa (multi-tenant)
- Autenticação JWT
- Controle de permissões (ADMIN, EMPLOYEE)
- CRUD de empresas, usuários, clientes e tarefas
- Dashboard de métricas
- Controle de planos
- Logs/auditoria de ações
- Documentação Swagger
- Layout moderno e responsivo (Next.js)

## Estrutura
- **backend/**: API Express, Prisma, autenticação, middlewares, testes
- **frontend/**: Next.js, páginas protegidas, dashboard, login, empresas
- **docker-compose.yml**: Orquestra containers para dev


## Como rodar
1. Clone o projeto
2. Configure variáveis de ambiente (`.env`)
3. Rode `docker-compose up` para iniciar backend e frontend
4. Acesse o frontend em `http://localhost:3000` e a API em `http://localhost:4000`

- Liveness: `GET /health/liveness` (retorna 200 se app está vivo)
- Readiness: `GET /health/readiness` (retorna 200 se app e banco estão prontos)
- Recomenda-se configurar monitoramento externo (StatusCake, UptimeRobot) e APM (Sentry, Datadog) para produção.

- Backup manual: `./backup.sh db ./backups` (gera arquivo .sql do banco rodando no container `db`)
- Restore manual: `./restore.sh db ./backups/backup_YYYY-MM-DD_HH-MM-SS.sql`
- Recomenda-se agendar backups diários via cron ou CI/CD.

## Segurança
- JWT seguro: defina `JWT_SECRET` forte no `.env`
- CORS restrito: defina `CORS_ORIGIN` no `.env` para o domínio do frontend
- Rate limiting configurável via `.env` (`RATE_LIMIT_WINDOW`, `RATE_LIMIT_MAX`)
- Headers de segurança via Helmet já aplicados
- Exemplo de `.env` em `backend/.env.example`

## Testes
- Execute `npm test` na pasta backend para rodar testes automatizados
- Testes de isolamento multi-tenant garantem segurança dos dados

## Documentação da API
- Disponível via Swagger em `/docs` no backend
- Exemplos de endpoints:
  - `POST /auth/login` (login)
  - `GET /dashboard/metrics` (métricas)
  - `GET /companies`, `POST /companies`, etc.

## Diferenciais
- Arquitetura escalável e segura
- Isolamento real multi-tenant
- Permissões e planos flexíveis
- Auditoria completa de ações
- Pronto para deploy em Docker

## Contribuição
Pull requests são bem-vindos! Abra issues para sugestões ou bugs.

## Licença
MIT
