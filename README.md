# Lucassantuss | Run

Site estático (HTML + CSS + JS puro, sem build). Premium minimalista com GSAP + ScrollTrigger.

Os scripts são clássicos (sem `type="module"`), carregados com `defer` na ordem do `index.html` e compartilham o namespace `window.LS`. Por isso o site funciona publicado (Vercel) e também abrindo o `index.html` com duplo clique (file://), sem erros de CORS. Ao criar um arquivo JS novo, inclua-o no `index.html` antes de `js/main.js`.

O item ativo do menu acompanha a rolagem (`js/components/nav-spy.js`, usa `aria-current`).

## Estrutura

```
index.html              página única, seções na ordem de leitura
vercel.json             pula o build na Vercel e define cache/headers
css/
  tokens.css            fontes, cores, escalas, vidro (comece por aqui)
  base.css              reset e tipografia
  components.css        botões, cabeçalho, vidro, formulário, FAQ, rodapé
  sections.css          cada seção (1 Hero ... 8 FAQ)
  motion.css            estados iniciais das animações (só com .js-anim)
js/
  main.js               entrada do site
  core/                 config.js (WhatsApp, breakpoints, easing), gsap.js, utils.js
  data/dados.js         vídeos do portfólio e painel de audiência (editável)
  components/           header (menu + âncoras), nav-spy, formulário, input-masks, whatsapp, vídeos, audiência
  animations/           index (orquestra), hero (parallax), reveal, glass (pin)
assets/
  fonts/                Bricolage Grotesque + Instrument Sans (Google Fonts, hospedadas aqui)
  vendor/               GSAP 3.15, ScrollTrigger, SplitText, ScrollToPlugin (locais, sem CDN)
  imgs/                 todas em WebP (og-image.jpg é JPG de propósito, para WhatsApp)
  icons/                favicon e apple-touch-icon
```

## Ordem das seções

1. Hero · 2. Métricas (vidro, pin) · 3. Sobre + Experiência · 4. Marcas · 5. Portfólio (grade, todos os itens visíveis)
6. Formatos de parceria · 7. Contato · 8. FAQ

## Padrão de animação (atributos no HTML)

| Atributo | Efeito |
| --- | --- |
| `data-split` | título com revelação por máscara, linha a linha |
| `data-reveal` | fade + subida suave |
| `data-mask` | imagem revelada por máscara + scale suave |
| `data-parallax="7"` | parallax na imagem (7 = % de deslocamento) |
| `data-line` | linha que se desenha |
| `data-glass` | painel de vidro da seção de métricas |

Pin: só a seção Métricas (desktop). A entrada dos painéis é por tempo, então nunca fica vazia ao chegar por um link do menu.
A entrada do hero é CSS puro (começa no primeiro paint, sem esperar o GSAP). Quem ativa "reduzir movimento" no sistema
recebe o site sem nenhuma animação.

Navegação: os links do menu rolam com ScrollToPlugin (duração proporcional à distância, interrompível).

## Máscaras do formulário (js/components/input-masks.js)

E-mail (minúsculas, sem espaços, um @) e WhatsApp `(11) 90000-0000`, formatados enquanto digita. O orçamento é texto livre (placeholder "Valor ou faixa").

## Como atualizar

- Números das métricas: `index.html`, seção 2 (texto, `data-value`, `data-short` e a data).
- Vídeos e audiência: `js/data/dados.js`.
- WhatsApp: `js/core/config.js` (e os links `wa.me` no HTML).
- Cor de destaque e fontes: `css/tokens.css`.
