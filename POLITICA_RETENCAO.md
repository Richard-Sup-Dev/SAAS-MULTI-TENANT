# Política de Retenção e Restore

## Retenção de Dados
- Backups automáticos são realizados via `backup.sh`.
- Recomenda-se manter backups diários por 7 dias, semanais por 1 mês e mensais por 1 ano.
- Logs antigos são removidos periodicamente pelo script `src/scripts/runRetention.ts`.

## Restore
- Para restaurar um backup, utilize o script `restore.sh`.
- Sempre teste o restore em ambiente de homologação antes de produção.
- Documente o horário e responsável por cada restore realizado.

## Testes Periódicos
- Realize testes de restore pelo menos uma vez por trimestre.
- Valide integridade dos dados após restore.

## Segurança
- Armazene backups em local seguro e criptografado.
- Restrinja acesso aos scripts e arquivos de backup.

---

Dúvidas ou incidentes: consulte o responsável de infraestrutura.
