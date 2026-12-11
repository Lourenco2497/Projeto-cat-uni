# Apoio à Gravidez

Protótipo académico de acompanhamento na gravidez, em português de Portugal. A aplicação tem uma interface adaptada a telemóveis e permite explorar sugestões ilustrativas de movimento, registar sintomas e atividade diária e consultar a evolução dos registos.

O projeto destina-se a demonstrações com **dados fictícios**. Os exercícios, os alertas e a avaliação aguardam validação clínica.

## Executar localmente

Instala o Node.js 24 e o npm. A aplicação corre inteiramente no navegador e dispensa variáveis de ambiente, chaves de API e base de dados.

Na raiz do repositório, executa:

```sh
npm ci
npm run dev
```

Abre o endereço indicado pelo Vite, normalmente `http://localhost:5173`. No PowerShell, usa `npm.cmd` em vez de `npm` se a política de execução bloquear `npm.ps1`.

Mantém o mesmo endereço e a mesma porta entre sessões. O navegador guarda dados separadamente para `localhost`, `127.0.0.1` e portas diferentes.

## Como funciona

Na página inicial podes criar um perfil com um nome e email fictícios, retomar o perfil guardado ou escolher **Explorar exemplo preenchido**. O exemplo abre diretamente em **Hoje** com 34 semanas e 2 dias de gravidez, 14 dias de histórico, favoritos e conversas fictícias. Um perfil novo começa com o histórico vazio e passa por uma avaliação inicial de seis passos.

| Área | Rota | O que podes fazer |
| --- | --- | --- |
| Entrada | `/auth` | Criar, retomar ou carregar um perfil de demonstração. |
| Avaliação | `/onboarding` | Introduzir a idade gestacional, o historial, as contraindicações, os sintomas e os objetivos, e escolher uma marcação simulada. |
| Hoje | `/` | Consultar a sugestão do dia, abrir o guia ilustrado e marcar a conclusão. |
| Calendário | `/calendar` | Consultar o histórico, guardar sintomas, dor, esforço e outros dados por dia, e simular o envio de um relatório. |
| Evolução | `/stats` | Ver gráficos de dor, esforço e atividade a partir dos registos guardados. |
| Aprender | `/articles` | Pesquisar temas e guardar favoritos. Os artigos estão em formato de rascunho e têm referências por completar. |
| Comunidade e chat | `/community`, `/chat` | Ler histórias fictícias e explorar conversas com respostas automáticas locais. |
| Perfil | `/profile` | Rever a avaliação, abrir o chat com a fisioterapeuta fictícia, simular o envio de um anexo, sair ou repor o exemplo. |

### Sugestões e registos diários

- A avaliação filtra o catálogo de 18 exercícios pelos sintomas selecionados e aplica todas as restrições aplicáveis (excluindo exercícios a evitar mesmo quando combinados com outros sintomas). As primeiras quatro opções de **Contraindicações** suspendem todas as sugestões no protótipo. Uma avaliação por esclarecer também pode suspender a rotação.
- O calendário permite guardar um registo por data, até ao dia atual. Se as sugestões estiverem suspensas ou houver um alerta no registo, continua a ser possível guardar sintomas. A marcação rápida de um exercício como concluído deixa por preencher as medições que não foram introduzidas.
- A data atual segue o fuso horário `Europe/Lisbon`. Em **Evolução**, um valor registado de zero entra nos cálculos. As medições em falta ficam em branco no gráfico e são ignoradas nas médias.

### Dados locais e simulações

O perfil, a sessão, os registos, os favoritos e as conversas ficam no `localStorage`, sob a chave `catuni_maternal_demo_v2`. A aplicação valida os dados ao ler e tenta recuperar o formato anterior quando necessário. Se o armazenamento estiver indisponível, mostra um aviso e a sessão pode continuar em memória até recarregar a página.

Existe um perfil de demonstração por origem no navegador. Sair preserva os dados, enquanto substituir o perfil ou repor o exemplo pede confirmação e substitui o conteúdo guardado. O acesso é simulado e os dados ficam no navegador onde foram introduzidos.

A marcação presencial ou via Microsoft Teams guarda a escolha, a data e a hora no perfil. O chat usa respostas predefinidas, o relatório mostra o último registo guardado para o dia selecionado e o anexo usa apenas o nome do ficheiro para confirmar a simulação. Estes fluxos decorrem no navegador.

## Estrutura do projeto

A aplicação usa React, TypeScript, Vite e Tailwind CSS. O React Router gere a navegação. A página **Evolução** e os seus gráficos em Recharts são carregados quando se abre essa área.

| Caminho | Responsabilidade |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | Define as rotas e encaminha para a entrada ou para a avaliação conforme o estado da sessão. |
| [`src/pages/`](src/pages/) e [`src/components/`](src/components/) | Páginas, navegação, diálogos e guias ilustrados. |
| [`src/store/`](src/store/) | Contexto React com o estado e operações partilhadas entre páginas. |
| [`src/lib/persistence.ts`](src/lib/persistence.ts) | Validação e recuperação dos dados guardados. |
| [`src/lib/planGenerator.ts`](src/lib/planGenerator.ts), [`exerciseSelector.ts`](src/lib/exerciseSelector.ts), [`dates.ts`](src/lib/dates.ts) e [`statsCalculator.ts`](src/lib/statsCalculator.ts) | Seleção dinâmica de exercícios por sintoma, operações com datas e cálculo de estatísticas. |
| [`src/data/`](src/data/) | Catálogo de exercícios, dados de exemplo, artigos, histórias e respostas do chat. |
| [`tests/`](tests/) | Testes nativos do Node para regras de domínio, persistência e operações do contexto. |

## Comandos

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run typecheck` | Verifica os tipos TypeScript. |
| `npm run lint` | Analisa o código com ESLint. |
| `npm test` | Executa os testes automatizados. |
| `npm run build` | Gera os ficheiros de produção em `dist/`. |
| `npm run preview` | Serve localmente o resultado de `npm run build`. |

Para publicar, usa `npm run build` e serve a pasta `dist/` no **Cloudflare Pages** (o fallback SPA para `index.html` em rotas como `/calendar` é automático quando não existe `404.html` em `dist/`). O workflow [`.github/workflows/deploy-cloudflare-pages.yml`](.github/workflows/deploy-cloudflare-pages.yml) executa `typecheck`, `lint`, `test`, `build` e publica em `main` a cada `push` (requer os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` no GitHub, e opcionalmente a variável `CLOUDFLARE_PAGES_PROJECT`). Depois de publicar, abre `/calendar` diretamente e recarrega a página para verificar o encaminhamento.

## Guião de demonstração

1. Escolhe **Explorar exemplo preenchido** e abre o guia em **Hoje**.
2. Em **Calendário**, seleciona um dia, guarda um registo fictício e simula o envio do relatório. Recarrega a página e volta a selecionar o mesmo dia para confirmar que o registo ficou guardado.
3. Em **Evolução**, consulta as medições e as conclusões registadas. Em **Aprender**, pesquisa um tema e guarda-o nos favoritos.
4. Abre uma história em **Comunidade** e envia uma mensagem fictícia no chat para ver a resposta automática.
5. Em **Perfil**, abre a avaliação e testa a suspensão das sugestões com uma das primeiras quatro opções de **Contraindicações**. Volta ao calendário para confirmar que ainda podes registar sintomas. Repõe o exemplo no fim da demonstração.

## Conteúdo por concluir

- Validação clínica do catálogo, dos parâmetros dos exercícios e dos critérios e textos dos alertas.
- Aprovação dos vídeos e confirmação dos direitos de utilização dos materiais.
- Revisão dos artigos e inclusão de referências bibliográficas.
