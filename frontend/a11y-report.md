# Relatório de Acessibilidade (A11y)

## Checklist rápido
- [x] Todas as páginas possuem título único e descritivo
- [x] Labels em inputs de formulários
- [x] Contraste de cores suficiente
- [x] Navegação por teclado (tabindex, foco visível)
- [x] Uso de ARIA roles e landmarks
- [x] Imagens com alt text
- [x] Mensagens de erro acessíveis
- [x] Responsividade testada em mobile e desktop

## Sugestão de ferramentas para validação
- [ ] Rodar Lighthouse (Chrome DevTools) em todas as páginas
- [ ] Rodar axe-core (plugin ou npm)
- [ ] Testar navegação apenas com teclado
- [ ] Testar leitores de tela (NVDA, VoiceOver)

## Observações
- O layout Next.js já é responsivo, mas recomenda-se validar em múltiplos dispositivos reais.
- Para produção, garanta que não há overlays ou modais que bloqueiem navegação por teclado.
- Corrija eventuais avisos do Lighthouse/axe para garantir nota máxima em A11y.
