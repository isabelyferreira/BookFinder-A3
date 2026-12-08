# Relatório de acessibilidade e usabilidade — BookFinder

## 1. Escopo

Este relatório documenta decisões de interface e um plano de avaliação baseado nas heurísticas de Nielsen e nas recomendações WCAG 2.2. A análise de código indica recursos implementados, mas não substitui testes com tecnologias assistivas, ferramentas automatizadas ou pessoas usuárias.

## 2. Recursos implementados observáveis no código

- Documento em português do Brasil.
- Elementos semânticos para cabeçalho, conteúdo principal, seções e rodapé.
- Campo de pesquisa com rótulo acessível.
- Link para pular ao conteúdo principal.
- Foco visual com `:focus-visible`.
- Mensagem de erro com `role="alert"`.
- Região `aria-live="polite"` para informar atualizações da busca.
- Texto alternativo nas imagens de capa.
- Ícones decorativos marcados como ocultos para leitores de tela quando apropriado.
- Regras de layout responsivo e preferência por movimento reduzido.

## 3. Avaliação heurística de Nielsen

| Heurística | Evidência/decisão de projeto | Avaliação complementar recomendada |
|---|---|---|
| Visibilidade do status do sistema | Indicadores durante carregamento e anúncio de resultados | Observar se usuários entendem o estado da consulta |
| Correspondência com o mundo real | Vocabulário simples e metadados bibliográficos | Verificar compreensão dos rótulos |
| Controle e liberdade | Nova busca e retorno à página inicial | Testar cancelamento/reinício de tarefas |
| Consistência e padrões | Botões, links e cards com padrões visuais | Revisar consistência entre páginas |
| Prevenção de erros | Validação de campo vazio | Verificar mensagens e recuperação |
| Reconhecimento em vez de memorização | Placeholder e exemplos de busca | Verificar se a pessoa sabe o que pode pesquisar |
| Flexibilidade e eficiência | Paginação incremental | Medir facilidade para localizar resultados |
| Estética e design minimalista | Cards priorizam dados essenciais | Observar excesso ou falta de informação |
| Reconhecimento e recuperação de erros | Mensagem de erro e orientação para tentar novamente | Simular indisponibilidade da API |
| Ajuda e documentação | Fonte dos dados identificada e vinculada | Verificar se a origem é facilmente encontrada |

## 4. Verificações WCAG 2.2 a executar

1. **Contraste:** medir texto, links, botões, bordas e estados de foco com ferramenta de contraste. Como referência geral, texto comum deve atingir 4,5:1 e texto grande 3:1 nos critérios aplicáveis.
2. **Teclado:** percorrer todos os controles com Tab e Shift+Tab; ativar botões/links com Enter ou Espaço conforme o elemento; verificar ordem e visibilidade do foco.
3. **Leitor de tela:** testar pelo menos NVDA com Firefox/Chrome ou VoiceOver com Safari; conferir rótulo do campo, títulos, resultados anunciados, capas e links.
4. **Ampliação e reflow:** testar zoom de 200% e largura equivalente a 320 CSS px, observando perda de conteúdo ou rolagem horizontal desnecessária.
5. **Movimento:** ativar preferência de movimento reduzido no sistema e conferir animações/transições.
6. **Imagens:** confirmar se capas informativas têm texto alternativo útil e se imagens decorativas não geram ruído.
7. **Automação:** executar Lighthouse e axe DevTools, registrar versão da ferramenta, data, achados e correções.

## 5. Resultado da avaliação

**Status atual:** inspeção documental e observação funcional por capturas de tela compartilhadas em 08/12/2026. Foram observadas a página inicial, uma busca com resultados, a página de detalhes e o estado sem resultados. A navegação de retorno apresentou perda do estado da busca na versão testada; foi implementada uma correção no código revisado, ainda pendente de repetição no computador.

Não foram anexados resultados de Lighthouse/axe, medições formais de contraste, testes com leitor de tela ou sessões com participantes. Portanto, não declarar que o produto está certificado ou plenamente conforme WCAG.

| Verificação | Status | Evidência a anexar |
|---|---|---|
| Inspeção de semântica e atributos acessíveis | Recursos presentes no código; validar em execução | Captura/inspeção DOM |
| Contraste | Pendente | Relatório de contraste |
| Navegação por teclado | Pendente | Vídeo ou checklist preenchido |
| Leitor de tela | Pendente | Notas do teste e tecnologia usada |
| Lighthouse/axe | Pendente | Relatório exportado/captura |
| Teste mobile e zoom | Pendente | Capturas de tela |
| Teste com usuários | Pendente | Roteiro, participantes sem dados identificáveis e achados |

## 6. Recomendações de melhoria após avaliação

Priorizar problemas que impeçam concluir tarefas, comprometam leitura ou ocultem o estado da aplicação. Corrigir, repetir o teste e registrar evidência antes de atualizar os status para aprovado.
