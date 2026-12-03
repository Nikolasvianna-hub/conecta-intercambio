# Requisitos × Protótipo — onde cada requisito foi implementado

**Projeto:** Conecta Intercâmbio · **Grupo 7 — Internacionalização** · Requisitos e Modelagem de Sistemas (Unifor, 2026.2)
**Origem:** ajustes pedidos na avaliação do pitch: "analisar os requisitos e verificar onde foi implementado", "onde fica a parte de administração", "tirar o item de comunidade" e "adicionar grupo".
**Protótipo:** https://nikolasvianna-hub.github.io/conecta-intercambio/ · código em [`app/`](../app)

Legenda: ✅ implementado no protótipo · 🟡 parcial (o fluxo principal existe, mas falta parte do critério de aceitação) · ⛔ fora do protótipo.
As rotas usam `HashRouter`, então no navegador aparecem como `/#/rota`.

---

## 1. Visão do usuário final

O estudante usa o app por 5 abas. Os três usos centrais pedidos para o usuário final ficam assim:

| Uso | Aba | Rota | Requisitos |
| :--- | :--- | :--- | :--- |
| **Notícias** | 🎬 Unifor (aba central) | `/unifor`, `/unifor/noticia/:id` | RF05, RF12, RF21, RF23 |
| **Chat** | 💬 Conversas | `/conversas`, `/conversas/:id`, `/conversas/adicionar`, `/conversas/novo-grupo` | RF17, RF07, RF22, RF03 |
| **Guia da Cidade** | 🔍 Explorar | `/explorar`, `/explorar/topico/:id` | RF18, RF15, RF08, RF16 |

O **Menu** (`/menu`) reúne preferências (idioma, aparência, privacidade, notificações) e recursos de apoio (Buddy, eventos). O **Perfil** (`/perfil`) mostra os dados do estudante e as notícias do curso dele.

## 2. Onde fica a administração

A administração fica numa área separada, **visível só para o perfil Gestor NEI**:

1. Na tela de login, toque em **"Entrar como Gestor NEI (demonstração)"**. Qualquer e-mail de colaborador `@unifor.br` (sem `edu.`) também funciona.
2. Abra **Menu › Administração › Painel do NEI** (`/admin`).

| Tela | Rota | O que faz | Requisitos |
| :--- | :--- | :--- | :--- |
| Painel do NEI | `/admin` | Contadores de denúncias pendentes, relatos a verificar e comunicados publicados | RF11 |
| Publicar comunicado oficial | `/admin/comunicado` | Título, resumo, texto, tipo e cursos-alvo. O comunicado entra no topo da aba Unifor com o selo oficial, sem passar pela moderação | RF05, RF23, RN01 |
| Painel de moderação | `/admin/moderacao` | Fila de denúncias, "Rejeitar denúncia" ou "Remover conteúdo" com justificativa obrigatória e log de auditoria | RF11, RF10, RNF09 |
| Verificar relatos | `/admin/relatos` | O NEI confirma o intercâmbio e o relato deixa de aparecer como "não verificado" | RF08, RN07 |

Um estudante não vê a seção Administração no Menu. Se tentar abrir `/admin` pelo endereço, aparece **"Acesso restrito a gestores do NEI"** (componente `AdminOnly` em `app/src/pages/Admin.tsx`).

Na aba Unifor, o botão **+** também muda conforme o perfil. Para o gestor, ele abre o formulário de comunicado oficial. Para o estudante, abre a publicação comum, que vai para a fila de moderação (RN06).

## 3. Requisitos funcionais × telas

| RF | Requisito | Onde está no app | Arquivo / componente | Status | Observação |
| :---: | :--- | :--- | :--- | :---: | :--- |
| RF01 | Autenticação institucional | Tela de login | `pages/Login.tsx` · `Login` | ✅ | Valida `@edu.unifor.br`/`@unifor.br` ou código de aceite `INC-AAAA-NNNN` e exige consentimento LGPD. O SSO é simulado. |
| RF02 | Perfil acadêmico e intercultural | 👤 Perfil › Editar (`/perfil`, `/perfil/editar`) | `pages/Profile.tsx` · `Profile`, `EditProfile` | ✅ | Barra de completude, idiomas com nível e selo de vínculo não editável. |
| RF03 | Busca de estudantes | 💬 Conversas › campo de busca | `pages/Chats.tsx` · `Chats` | 🟡 | Busca por nome, curso e país. Não tem filtros avançados (idioma, destino). |
| RF04 | Feed acadêmico de publicações | 🎬 Unifor › botão + · 🔍 Explorar › tópicos | `pages/Unifor.tsx` · `ComposeSheet`; `pages/Explore.tsx` · `TopicDetail` | 🟡 | Publicação de estudante vai para moderação (simulada). As interações (respostas, "Útil") estão no fórum. Não existe um feed cronológico separado. |
| RF05 | Canal oficial de notícias e editais | 🎬 Unifor (`/unifor`) e Admin › Publicar comunicado (`/admin/comunicado`) | `pages/Unifor.tsx` · `NewsFeed`, `NewsDetail`; `pages/Admin.tsx` · `PublishNews` | ✅ | Só o Gestor NEI publica. Os comunicados mostram o selo "Comunicado Institucional". |
| RF06 | Programa de Buddy | ☰ Menu › Programa Buddy (`/menu/buddy`) | `pages/Menu.tsx` · `Buddy` | 🟡 | O incoming pode solicitar e o local pode se voluntariar. A atribuição do par pelo coordenador não foi prototipada. |
| RF07 | Comunidades temáticas | 💬 Conversas › aba **Grupos** e **Novo grupo** (`/conversas/novo-grupo`) | `pages/Chats.tsx` · `Chats`, `NewGroup` | 🟡 | Depois da avaliação, as comunidades passaram a ser **grupos** em Conversas, e o item "Comunidades" do Menu foi removido. O usuário cria um grupo com nome, cor e conexões. "Ingressar com um clique" em comunidade pública ainda não existe. |
| RF08 | Relatos estruturados de intercâmbio | 🔍 Explorar › Relatos › Escrever relato (`/explorar/relato/novo`) | `pages/Explore.tsx` · `NewReport`; `pages/Admin.tsx` · `VerifyReports` | ✅ | Nota de 1 a 5, custos por categoria, prós e contras obrigatórios. Relato sem comprovação aparece como "não verificado" até o NEI confirmar. |
| RF09 | Agenda de eventos | ☰ Menu › Agenda de eventos (`/menu/eventos`) | `pages/Menu.tsx` · `Events` | ✅ | Título, data e hora, local, organizador e "Tenho interesse / Vou comparecer". |
| RF10 | Denúncia de conteúdos e perfis | Ícone 🚩 em tópicos, notícias, reels, perfis e conversas | `components/ui.tsx` · `ReportButton` | ✅ | Motivo padronizado e detalhe opcional. A denúncia vai para a fila de `/admin/moderacao`. |
| RF11 | Painel administrativo de moderação e auditoria | Menu › **Administração** › Painel do NEI › Moderação (`/admin/moderacao`) | `pages/Admin.tsx` · `AdminOnly`, `AdminHome`, `Moderation` | ✅ | Restrito ao Gestor NEI. Justificativa obrigatória e log de auditoria. A suspensão de perfis não foi prototipada. |
| RF12 | Feed vertical de vídeos curtos | 🎬 Unifor › Reels | `pages/Unifor.tsx` · `ReelsView` | ✅ | Os vídeos são simulados, com botão de mudo e limite de 60 s informado. |
| RF13 | Interface multilíngue | ☰ Menu › Idioma (`/menu/idioma`) e seletor no login | `pages/Menu.tsx` · `Language`; `i18n/strings.ts` | ✅ | PT, EN e ES, trocados sem recarregar a página. |
| RF14 | Notificações | Sino no topo (`/notificacoes`) e Menu › Notificações (`/menu/notificacoes`) | `pages/Menu.tsx` · `Notifications`, `NotificationSettings` | ✅ | Badge de não lidas. O push vem desligado por padrão. |
| RF15 | Isenção sobre moradia | 🔍 Explorar › categoria Moradia, tópico e novo tópico | `pages/Explore.tsx` · `TopicDetail`, `NewTopic` | ✅ | Aviso fixo "A Unifor não intermedeia…". |
| RF16 | Equivalências de disciplinas | 🔍 Explorar › Equivalências | `pages/Explore.tsx` · `Explore` | 🟡 | Lista com semestre e aviso. Não tem filtro por curso nem por universidade, e o registro junto ao relato não existe. |
| RF17 | Conversas privadas e em grupo | 💬 Conversas (`/conversas/:id`) e Novo grupo | `pages/Chats.tsx` · `Chats`, `ChatRoom`, `NewGroup` | ✅ | Pedidos de mensagem, aceitar/recusar, bloquear, denunciar e criação de grupo só com conexões (RN11). |
| RF18 | Explorar: guia da cidade e fórum | 🔍 Explorar (`/explorar`) | `pages/Explore.tsx` · `Explore`, `TopicDetail`, `NewTopic` | ✅ | Busca, 8 categorias, guia de lugares e "Em alta" ordenado por útil + 5 × respostas. |
| RF19 | Personalização de aparência | ☰ Menu › Aparência (`/menu/aparencia`) | `pages/Menu.tsx` · `Appearance`; `utils/contrast.ts` | ✅ | Claro, noturno ou automático, cor personalizada com contraste automático, tamanho do texto e redução de animações. |
| RF20 | Central de privacidade (LGPD) | ☰ Menu › Privacidade e LGPD (`/menu/privacidade`) | `pages/Menu.tsx` · `Privacy` | ✅ | Visibilidade, consentimentos com histórico, exportação em JSON, exclusão com protocolo e contato do DPO. |
| RF21 | Notícias por curso | 👤 Perfil › Notícias do meu curso · 🎬 Unifor › filtro "Meu curso" | `pages/Profile.tsx` · `Profile`; `pages/Unifor.tsx` · `NewsFeed` | ✅ | Respeita o consentimento "personalizar pelo curso". |
| RF22 | Conexões entre perfis | 💬 Conversas › **Adicionar pessoa** (`/conversas/adicionar`) e perfil de outra pessoa (`/pessoas/:id`) | `pages/Chats.tsx` · `AddPerson`, `PersonProfile` | ✅ | Busca por nome, curso ou país e botão de conectar (ícone de pessoa com +). Conectar → Pendente. Perfil privado mostra só dados básicos. |
| RF23 | Publicação institucional por equipes de comunicação | Admin › Publicar comunicado (`/admin/comunicado`) | `pages/Admin.tsx` · `PublishNews` | 🟡 | Publicação com selo, tipo e cursos-alvo, sem moderação. Só o perfil NEI foi prototipado (TV Unifor e coordenações ficam para depois), e não dá para publicar reels. |

## 4. Requisitos não funcionais visíveis no protótipo

| RNF | Onde verificar |
| :---: | :--- |
| RNF03 Responsividade | O app roda em moldura de celular e se adapta à largura da tela (`index.css`). |
| RNF04 Acessibilidade e contraste | Menu › Aparência: o texto dos botões alterna entre claro e escuro, e aparece um aviso quando a cor não atinge 4,5:1 (`utils/contrast.ts`). |
| RNF08 Internacionalização | Todas as strings estão em `i18n/strings.ts` (pt, en, es). |
| RNF09 Auditoria | Log de auditoria em Admin › Moderação. A verificação de relato também é registrada. |
| RNF11 Identidade visual | Tokens CSS `--accent` e tema `data-theme`, no padrão Unifor Mobile. |

RNF01, RNF02 (armazenamento), RNF05, RNF06, RNF07, RNF10 e RNF12 dependem do backend e da infraestrutura. Eles estão modelados nos diagramas de componentes e implantação (`uml/*-v2`), mas ficam **⛔ fora do protótipo**.

## 5. Mudanças feitas a partir da avaliação

| Pedido do professor | O que mudou |
| :--- | :--- |
| Tirar o item de comunidade | O item "Comunidades" saiu do Menu, porque só redirecionava para Conversas. O RF07 agora é atendido pelos grupos em Conversas. |
| Onde fica a parte de administração | Criada a área **Administração** (Painel do NEI), restrita ao perfil Gestor NEI. Ela tem publicar comunicado, moderação e verificação de relatos. |
| Adicionar grupo | Botão **Novo grupo** em Conversas (`/conversas/novo-grupo`), com nome, cor e participantes escolhidos entre as conexões. |
| Analisar os requisitos e verificar onde foi implementado | Este documento. |
