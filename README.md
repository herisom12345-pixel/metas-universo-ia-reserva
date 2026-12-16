# Metas Universo IA · Reserva

Aplicativo **reserva** do painel de metas do Instagram **@universo___ai**: uma cópia do aplicativo original
([metas-universo-ia](https://github.com/herisom12345-pixel/metas-universo-ia), em produção em
https://metas-universo-ia.vercel.app), com visual redesenhado — tema espacial roxo/violeta cósmico,
cards com profundidade, navegação por abas mais elegante e microinterações — e uma aba nova:
**🎬 Vídeos Novos**, com o desempenho das séries de vídeos (parte por parte).

O aplicativo original **não é alterado** por este repositório. Todas as funcionalidades e chamadas de
API existentes foram mantidas iguais (mesmos endpoints do Supabase, mesmos elementos e fluxos).

## O que tem de novo em relação ao original

- Visual mais moderno: fundo cósmico com estrelas, gradientes violeta/rosa/ciano, cards em vidro
  fosco com sombra suave, abas em pílula roláveis no celular e estados de hover/foco.
- Aba **🎬 Vídeos Novos**: cards por série com totais, tabela por parte (views, curtidas, comentários,
  compartilhamentos, salvos e seguidores vindos do post), destaque para a melhor parte e comparação
  das views com a mediana histórica do perfil (141 views por Reel). Mostra a data/hora da última
  atualização dos números.
- Título e manifest identificados como **Reserva**.

## Aba Vídeos Novos e o arquivo `videos.json`

A aba lê o arquivo `videos.json` na raiz do app (sem depender do Supabase, funciona em qualquer
endereço). Formato:

```json
{
  "atualizado_em": "2026-12-15T23:52:00-03:00",
  "mediana_views_historica": 141,
  "series": [
    {
      "tema": "Nome da série",
      "descricao": "Resumo curto da série",
      "nota": "Observação opcional exibida no card",
      "partes": [
        {
          "parte": 1,
          "titulo": "Título da parte",
          "status": "postado",
          "postado_em": "2026-12-15T23:49:00-03:00",
          "link": "https://www.instagram.com/reel/XXXX/",
          "views": 0, "curtidas": 1, "comentarios": 0,
          "compartilhamentos": 0, "salvos": 0, "seguidores": 0
        },
        {
          "parte": 2,
          "titulo": "Título da parte",
          "status": "agendado",
          "agendado_para": "2026-12-16T17:00:00-03:00",
          "link": null,
          "views": null, "curtidas": null, "comentarios": null,
          "compartilhamentos": null, "salvos": null, "seguidores": null
        }
      ]
    }
  ]
}
```

Regras: parte `agendado` usa `agendado_para` e métricas `null` (nada é inventado); ao postar, troque
para `status: "postado"`, preencha `postado_em`, `link` e as métricas medidas no Instagram, e atualize
`atualizado_em`. Séries novas entram como novos itens em `series` (a mais recente primeiro, se quiser).

## Como publicar o reserva

Opção A — **Vercel** (igual ao original): crie um projeto novo no Vercel conectado a este repositório
(`metas-universo-ia-reserva`), servindo a raiz do repositório. Não há chaves privadas no frontend.

Opção B — **GitHub Pages**: em Settings → Pages deste repositório, publique a branch `main` na raiz.

## Aviso importante sobre os dados das telas antigas (CORS)

As telas originais (metas, ranking, ordens, configurações) chamam as Edge Functions do Supabase
(projeto `piewhfwladrfpbwnnpyv`). A função `instagram-insights` só aceita requisições do domínio
oficial (CORS restrito a https://metas-universo-ia.vercel.app). Portanto:

- A aba **🎬 Vídeos Novos funciona em qualquer endereço**, porque lê o `videos.json` local.
- As telas antigas só carregam dados do Supabase quando o reserva estiver num domínio liberado no
  CORS da Edge Function. Para liberar um novo endereço, é preciso atualizar a constante de origem
  permitida na função e fazer o deploy dela no Supabase (isso mexe no backend de produção — faça com
  cuidado e teste o app original depois).

## Arquivos

- `index.html`: aplicação web (cópia redesenhada do original + aba Vídeos Novos).
- `videos.json`: desempenho das séries de vídeos novos (atualizado diariamente).
- `manifest.webmanifest`, `sw.js`, `icons/icon.svg`: PWA básico do reserva.
- `src/index.html`: cópia histórica da origem publicada do app original (sem alterações).
- `supabase/functions/instagram-insights/index.ts` e `supabase/migrations/`: referência do backend
  atual, copiada do repositório original. Secrets ficam só no Supabase, nunca neste repositório.
