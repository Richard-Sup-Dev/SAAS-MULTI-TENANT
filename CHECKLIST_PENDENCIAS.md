# Checklist prático de pendências SaaS Multi-Tenant

## Testes
- [ ] Garantir cobertura unitária (>80%) para models, services, controllers
- [ ] Testes E2E cobrindo fluxos críticos e isolamento multi-tenant

## Validação/Sanitização
- [ ] Centralizar validação de payloads (Joi/Zod/class-validator)
- [ ] Sanitização de entradas (XSS, SQLi)

## Monitoramento/Alertas
- [ ] Healthcheck endpoint/documentação
- [ ] Monitoramento uptime (StatusCake/UptimeRobot)
- [ ] APM e alertas (Datadog/NewRelic/Sentry)

## Segurança
- [ ] Blacklist/refresh de JWT
- [ ] CORS restrito
- [ ] Rate limiting
- [ ] Headers de segurança (helmet)
- [ ] Auditoria de dependências

## CI/CD
- [ ] Pipeline automatizado (build, lint, testes, migrations, deploy, rollback)

## Backup/Restore
- [ ] Automatizar backups
- [ ] Testar restore periodicamente
- [ ] Documentar política de retenção

## Variáveis/Secrets
- [ ] Garantir .env seguro
- [ ] Segredos no Docker/K8s/CI
- [ ] Rotina de rotação

## Disaster Recovery
- [ ] Plano de rollback documentado
- [ ] Teste de disaster recovery

## Documentação
- [ ] Exemplos de requests/responses no Swagger
- [ ] Detalhar autenticação/permissões

## Frontend
- [ ] HTTPS obrigatório
- [ ] UX de erros/loading aprimorada

## Auditoria
- [ ] Relatórios de acesso/alteração
- [ ] Logs administrativos detalhados
