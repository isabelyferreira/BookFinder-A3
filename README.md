# BookFinder — Projeto A3

**Disciplina:** Usabilidade, desenvolvimento web, mobile e jogos  
**Integrante:** ISABELY VICTÓRIA DOS SANTOS FERREIRA - RA:825127259 
**Turma:** Usabilidade, desenvolvimento web, mobile e jogos - ADSLV1AN-SJB-90872157

---

## 1. Visão geral

O **BookFinder** é uma aplicação web responsiva para pesquisa e descoberta de livros. A pessoa usuária pode pesquisar por título, autor ou assunto, visualizar os resultados e abrir uma página de detalhes de cada obra. Os dados bibliográficos são obtidos da API pública da Open Library.

## 2. Objetivos do projeto

- Desenvolver uma aplicação front-end com React.
- Consumir uma API pública e apresentar dados externos.
- Implementar navegação entre páginas com React Router.
- Tratar carregamento, falhas de comunicação e buscas sem resultados.
- Aplicar princípios de usabilidade e recomendações de acessibilidade WCAG.
- Criar uma interface responsiva para desktop, tablet e celular.

## 3. Tecnologias utilizadas

- **React 18:** construção de componentes e gerenciamento de estado.
- **Vite 6:** ambiente de desenvolvimento e build.
- **React Router DOM 6:** navegação entre busca, detalhes e página não encontrada.
- **JavaScript ES6+:** lógica da aplicação e consumo HTTP.
- **CSS3:** layout responsivo, foco visível e suporte a movimento reduzido.
- **Lucide React:** ícones.
- **Open Library API:** fonte pública de informações bibliográficas.

## 4. API pública e integração

A aplicação utiliza a API de pesquisa:

`https://openlibrary.org/search.json?q={termo}&page={pagina}&limit=12`

Para carregar os detalhes de uma obra, utiliza o endpoint:

`https://openlibrary.org/works/{id}.json`

As capas são consultadas pelo serviço:

`https://covers.openlibrary.org/b/id/{coverId}-M.jpg`

A consulta pública utilizada não exige chave de API. Documentação: https://openlibrary.org/developers/api e https://openlibrary.org/dev/docs/api/search.

### Dados apresentados

- Título da obra.
- Autores, quando informados pela API.
- Ano da primeira publicação, quando disponível.
- Quantidade de edições, quando disponível.
- Capa, quando disponível.
- Descrição e data de publicação na página de detalhes, quando fornecidas pela API.
- Link para o registro original na Open Library.

### Tratamento de dados e erros

1. O formulário impede buscas vazias e orienta a pessoa usuária.
2. A aplicação utiliza `fetch` e verifica o status HTTP.
3. Os resultados são apresentados em páginas de 12 registros.
4. Campos ausentes recebem mensagens alternativas ou são omitidos.
5. Capas ausentes ou indisponíveis recebem um elemento visual substituto.
6. Falhas de rede ou HTTP exibem mensagem compreensível.
7. Requisições anteriores são canceladas por `AbortController` quando uma nova consulta é iniciada.

## 5. Funcionalidades

- Busca de livros por título, autor ou assunto.
- Listagem em cards responsivos.
- Paginação incremental por botão “Carregar mais livros”.
- Página individual de detalhes da obra.
- Link externo para consultar o registro original.
- Estado inicial com orientação de uso.
- Estados de carregamento, erro e resultado vazio.
- Limpeza da pesquisa e retorno à página inicial.
- Preservação do termo pesquisado e dos resultados ao abrir um detalhe e voltar à busca.
- Página de rota não encontrada.
- Navegação por teclado e link para pular diretamente ao conteúdo.

## 6. Rotas da aplicação

| Rota | Finalidade |
|---|---|
| `/` | Página inicial e pesquisa de livros |
| `/livro/works/{id}` | Detalhes da obra selecionada |
| Qualquer rota não reconhecida | Página de não encontrado com retorno ao início |

A rota de detalhes usa o identificador de obra retornado pela Open Library. Ao abrir um livro, o estado da pesquisa (termo, resultados, total e página) é enviado no estado de navegação; ao usar “Voltar à busca”, a tela restaura esses dados sem uma nova consulta. Para recarregar diretamente uma rota interna em hospedagem estática, o serviço de deploy deve estar configurado para redirecionar caminhos desconhecidos para `index.html` (SPA fallback).

## 7. Usabilidade — heurísticas de Nielsen

A tabela apresenta a análise de projeto e as soluções implementadas. Ela não representa, por si só, um teste empírico com participantes.

| Heurística | Risco considerado | Solução no projeto |
|---|---|---|
| 1. Visibilidade do status do sistema | Incerteza durante a consulta | Indicadores de carregamento e anúncio acessível de atualizações |
| 2. Correspondência entre sistema e mundo real | Termos técnicos pouco claros | Linguagem simples: título, autor, ano e edições |
| 3. Controle e liberdade do usuário | Dificuldade para recomeçar | Ação de nova busca e retorno à página inicial |
| 4. Consistência e padrões | Controles com comportamentos diferentes | Padrões visuais e de interação consistentes |
| 5. Prevenção de erros | Pesquisa vazia | Validação antes de enviar a consulta |
| 6. Reconhecimento em vez de memorização | Dúvida sobre o que pesquisar | Rótulo, placeholder e exemplos de pesquisa |
| 7. Flexibilidade e eficiência | Muitos resultados de uma vez | Paginação incremental |
| 8. Estética e design minimalista | Excesso de informação | Cards com informações bibliográficas essenciais |
| 9. Ajudar a reconhecer e recuperar erros | Erro técnico sem orientação | Mensagem compreensível e possibilidade de tentar novamente |
| 10. Ajuda e documentação | Dúvida sobre a fonte dos dados | Identificação e link para Open Library |

## 8. Acessibilidade — checklist de desenvolvimento WCAG

Foram incorporados recursos relacionados às recomendações WCAG 2.2 nível A/AA:

- [x] Idioma do documento definido como português do Brasil (`lang="pt-BR"`).
- [x] Estrutura semântica com cabeçalho, conteúdo principal, seções e rodapé.
- [x] Hierarquia de títulos.
- [x] Rótulo associado ao campo de pesquisa.
- [x] Texto alternativo nas capas disponíveis.
- [x] Ícones decorativos ocultos de tecnologias assistivas quando apropriado.
- [x] Link “Pular para o conteúdo”.
- [x] Foco visível para navegação por teclado.
- [x] Mensagens de erro anunciadas com `role="alert"`.
- [x] Atualizações de busca anunciadas com região `aria-live`.
- [x] Links externos indicam abertura em nova aba por texto acessível.
- [x] Layout adaptável a diferentes larguras de tela.
- [x] Preferência por movimento reduzido respeitada no CSS.
- [ ] Medir contraste de todos os estados e componentes com ferramenta própria.
- [ ] Executar Lighthouse ou axe no navegador e guardar o relatório.
- [ ] Realizar teste manual com leitor de tela e registrar os resultados.
- [ ] Validar navegação completa por teclado em desktop e dispositivo móvel.

**Importante:** os itens pendentes devem ser realizados no navegador. Não se declara conformidade ou certificação WCAG sem avaliação efetiva.

## 9. Como instalar e executar

### Pré-requisitos

- Node.js 20 ou superior.
- npm.
- Conexão com a internet para consultar a API, fontes e capas externas.

### Instalação

Na pasta raiz do projeto, execute:

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

Abra o endereço local exibido pelo Vite (normalmente `http://localhost:5173`).

### Build de produção

```bash
npm run build
```

### Pré-visualização da versão de produção

```bash
npm run preview
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## 10. Estrutura de arquivos

```text
BookFinder-A3/
├── index.html
├── vite.config.js
├── package.json
├── README.md
├── public/
│   └── _redirects
├── vercel.json
├── .gitignore
├── docs/
│   ├── PLANO_DE_TESTES.md
│   ├── RELATORIO_ACESSIBILIDADE_E_USABILIDADE.md
│   └── ROTEIRO_APRESENTACAO.md
└── src/
    ├── App.jsx
    ├── api.js
    ├── main.jsx
    └── styles.css
```

## 11. Testes funcionais — evidências observadas

Em 08/12/2026, foram compartilhadas capturas de tela do navegador demonstrando: (a) carregamento da página inicial; (b) pesquisa por “Dom Casmurro”, com 86 resultados informados pela API; (c) abertura da página de detalhes; e (d) pesquisa sem correspondências, com mensagem “Nenhum livro encontrado”. Esses cenários foram observados visualmente durante a validação orientada. A navegação de retorno inicialmente limpava a pesquisa; foi implementada uma correção para restaurar o estado, que precisa ser repetida no computador após substituir os arquivos. Não foram apresentados resultados de testes automatizados, leitor de tela, contraste ou testes com participantes. O plano detalhado e os status estão em `docs/PLANO_DE_TESTES.md`.

## 12. Publicação (GitHub e deploy)

### GitHub

1. Criar um repositório público com o nome `bookfinder-a3`.
2. Enviar os arquivos deste projeto para a branch principal.
3. Confirmar que `README.md`, `src/` e `docs/` aparecem no repositório.
4. Copiar a URL pública do repositório.

### Deploy sugerido: Vercel ou Netlify

- Comando de build: `npm run build`.
- Diretório de saída: `dist`.
- Para rotas internas do React Router, o projeto inclui `public/_redirects` (Netlify) e `vercel.json` (Vercel) para configurar o fallback SPA para `index.html`. Confira se a regra foi reconhecida pela hospedagem escolhida.
- Após publicar, testar a busca, a página de detalhes, atualização direta da rota, teclado e layout mobile.

**Links da entrega (preencher somente após publicar):**

- Repositório GitHub: https://github.com/isabelyferreira/BookFinder-A3
- Aplicação publicada: https://book-finder-a3.vercel.app/

## 13. Considerações finais

O BookFinder demonstra a construção de uma aplicação React integrada a uma API pública, com navegação entre páginas, apresentação de dados bibliográficos, tratamento de estados e atenção a usabilidade e acessibilidade. A conclusão da validação depende da execução dos testes previstos, da avaliação de contraste e tecnologias assistivas e da publicação do repositório e da aplicação.

---

**Autoria:** ISABELY VICTÓRIA DOS SANTOS FERREIRA - RA:825127259
**Turma:** Usabilidade, desenvolvimento web, mobile e jogos - ADSLV1AN-SJB-90872157
