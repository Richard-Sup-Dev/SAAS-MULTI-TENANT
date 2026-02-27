# SaaS Multi-Tenant - Documentação Final

## Sumário
- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Fluxos Principais](#fluxos-principais)
- [Deploy e Rollback](#deploy-e-rollback)
- [Backup e Retenção](#backup-e-retenção)
- [Monitoramento e Alertas](#monitoramento-e-alertas)
- [Diferenciais SaaS](#diferenciais-saas)
- [Testes e Qualidade](#testes-e-qualidade)
- [Internacionalização](#internacionalização)
- [Diagramas](#diagramas)

---

## Visão Geral
Sistema SaaS multi-tenant robusto, com isolamento de dados, planos dinâmicos, white-label, billing automatizado, API pública, logs exportáveis, i18n, CI/CD, monitoramento, backup/restore e scripts de deploy/rollback.

## Arquitetura
- **Backend:** Node.js/Express, Prisma ORM, PostgreSQL, JWT, middlewares customizados, testes Jest.
- **Frontend:** Next.js, Cypress, react-i18next, responsivo, acessível, onboarding.
- **DevOps:** Docker Compose, CI/CD GitHub Actions, Prometheus, scripts de backup/restore, monitoramento uptime.

## Fluxos Principais
- **Autenticação:** JWT, login social, recuperação de senha.
- **Multi-tenant:** Isolamento por empresa, middleware de tenant, planos e permissões.
- **Admin/Billing:** Painel admin, cobrança automatizada, logs de billing.
- **White-label:** Customização visual e domínio por tenant.
- **Feature Flags:** Ativação dinâmica de recursos por plano.

## Deploy e Rollback
- **Deploy:**
  - `./deploy.sh` — Sobe todos os serviços com Docker Compose.
  - `./deploy.sh backend` — Sobe apenas o backend.
- **Rollback:**
  - `./rollback.sh` — Restaura imagens estáveis (tag :previous) via Docker Compose.
  - `./rollback.sh frontend` — Restaura apenas o frontend.
- **CI/CD:** Pipeline automatizado em `.github/workflows/ci-cd.yml`.

## Backup e Retenção
- Scripts `backup.sh` e `restore.sh` para backup/restore do banco.
- Política de retenção automatizada via `runRetention.ts`.

## Monitoramento e Alertas
- Script `uptimeMonitor.ts` para healthcheck.
- Integração com Prometheus/Grafana.
- Logs auditáveis e exportáveis.

## Diferenciais SaaS
- API pública documentada (Swagger).
- White-label, feature flags, planos dinâmicos.
- Exportação de logs e relatórios.
- Internacionalização (i18n).

## Testes e Qualidade
- Cobertura 100% backend (Jest) e frontend (Cypress).
- Testes E2E multi-tenant e de isolamento.

## Internacionalização
- Frontend com react-i18next.
- Backend preparado para múltiplos idiomas.

## Diagramas
- [Diagrama de Arquitetura](#)
- [Fluxo de Deploy/Rollback](#)
- [Fluxo Multi-Tenant](#)

---

> Para detalhes de endpoints, consulte o Swagger em `/swagger`.
> Para dúvidas, consulte o README ou abra uma issue.
