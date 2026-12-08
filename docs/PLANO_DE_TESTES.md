# Plano de testes — BookFinder

## Objetivo

Registrar os cenários de validação da busca, navegação, estados da interface, responsividade e acessibilidade. Os resultados abaixo distinguem o que foi observado nas capturas de tela compartilhadas do que ainda precisa ser repetido ou executado.

## Ambiente de execução observado

- Data das capturas compartilhadas: 08/12/2026
- Sistema operacional: Windows (informado/visível no terminal do computador)
- Navegador: não identificado com segurança nas capturas
- Resolução: desktop; dimensões exatas não registradas
- Projeto: BookFinder com React, Vite e Open Library API

## Casos de teste

| ID | Cenário e procedimento | Resultado esperado | Resultado observado | Status |
|---|---|---|---|---|
| CT01 | Abrir `/` | Página inicial e formulário de busca visíveis | Página inicial BookFinder exibida no navegador | Aprovado visualmente |
| CT02 | Pesquisar “Dom Casmurro” | Lista de livros relacionada ao termo | A interface exibiu 86 resultados e cards de livros | Aprovado visualmente |
| CT03 | Pesquisar “Clarice Lispector” | Resultados relacionados à autora | Ainda não executado | Pendente |
| CT04 | Enviar formulário vazio | Mensagem de validação e foco no campo | Ainda não executado | Pendente |
| CT05 | Pesquisar `xyzqwerty987654` | Estado sem resultados | A interface exibiu “Nenhum livro encontrado” e opção “Nova busca” | Aprovado visualmente |
| CT06 | Clicar em “Carregar mais livros” | Novos resultados adicionados | Ainda não executado | Pendente |
| CT07 | Clicar em “Ver detalhes” | Página de detalhes da obra | Página de detalhes de Dom Casmurro exibida, com capa, título, autor e descrição | Aprovado visualmente, com ajuste de conteúdo aplicado |
| CT08 | Abrir diretamente uma URL `/livro/works/...` e atualizar a página | Detalhes carregados após refresh, com fallback SPA configurado | Ainda não executado | Pendente |
| CT09 | Desconectar rede e realizar busca | Mensagem de erro compreensível | Ainda não executado | Pendente |
| CT10 | Navegar usando Tab, Shift+Tab e Enter | Controles alcançáveis e foco visível | Ainda não executado | Pendente |
| CT11 | Testar largura de celular (320–390 px) | Conteúdo sem rolagem horizontal indevida | Ainda não executado | Pendente |
| CT12 | Abrir link do catálogo | Registro correto abre em nova aba | Ainda não executado | Pendente |
| CT13 | Na página de detalhes, clicar em “Voltar à busca” | Termo e resultados anteriores permanecem visíveis | Na versão anterior, retornou à página inicial sem resultados. Foi implementada restauração do estado de busca na versão revisada; repetir o teste após atualizar os arquivos | Repetir após atualização |

## Registro de evidências

As capturas de tela compartilhadas durante a orientação demonstram CT01, CT02, CT05 e CT07. Para a entrega acadêmica, salvar as imagens localmente na pasta `docs/evidencias/` com nomes como `CT01-home.png`, `CT02-resultados.png`, `CT05-sem-resultados.png` e `CT07-detalhes.png`. A captura de CT13 deve ser feita novamente após instalar a versão revisada.

Não registrar dados pessoais nos prints. As imagens não devem ser descritas como anexadas ao ZIP se não estiverem efetivamente dentro da pasta `docs/evidencias/`.

## Critério de conclusão

Um caso só pode ser marcado como **Aprovado** quando tiver sido executado na versão final e o resultado observado corresponder ao esperado. Se houver divergência, registrar o defeito, passos para reproduzir e evidência; depois corrigir e repetir o teste.
