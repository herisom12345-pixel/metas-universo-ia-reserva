# Metas Universo IA · Insights (aplicativo reserva)

Aplicativo **somente de insights reais** do Instagram @universo___ai, instalável no Android (PWA).
Postagem, robô e integração com a Fábrica continuam **somente no aplicativo original** (metas-universo-ia).
Este reserva não chama Supabase nem nenhum servidor: o "banco de dados" é o Bambu (Muse), que coleta
os números reais do Instagram e atualiza os arquivos JSON deste repositório todos os dias às 21h,
junto com a produção da série do dia seguinte.

## Endereço
https://herisom12345-pixel.github.io/metas-universo-ia-reserva/

## Como baixar/instalar no Android
1. Abra o endereço acima no Chrome do celular.
2. Toque no botão "Instalar aplicativo" dentro do app, ou no menu ⋮ do Chrome → "Instalar aplicativo"
   (ou "Adicionar à tela inicial").
3. O ícone "Universo IA" aparece na tela inicial e abre em tela cheia, como um app da loja.
Também há um ZIP com todos os arquivos para baixar e guardar.

## Arquivos
- `index.html` — o aplicativo, com o mesmo layout e indicadores do painel original (Análise gerencial, Tabelas, Dashboards com mapas de calor, Ranking dos Posts) mais a aba Vídeos Novos, sem Ordens da Fábrica nem Configuração do robô.
- `dados.json` — insights reais: perfil, totais do período, metas e progresso, série diária e ranking.
  Campo `atualizado_em` mostra quando o Bambu coletou; fuso America/Sao_Paulo.
- `videos.json` — desempenho das séries de vídeos novos, parte a parte.
- `manifest.webmanifest`, `sw.js`, `icons/` — instalação PWA e funcionamento offline com os últimos dados.
- `.nojekyll` — publica no GitHub Pages sem processamento Jekyll.

## Atualização dos dados
Diariamente às 21h o Bambu lê o Instagram (perfil, insights da conta, posts e métricas por vídeo),
reescreve `dados.json` e `videos.json` sem inventar números (dia ainda não fechado pelo Instagram
fica como aguardando) e sobe para este repositório; o GitHub Pages republica em 1–2 minutos e o
aplicativo instalado pega os dados novos ao abrir.
