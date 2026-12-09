# Arca de Noé · Escola de Educação Infantil

Site institucional estático (HTML + CSS + JS, sem build) pronto para a Vercel.

## Deploy na Vercel
1. Importe este repositório na Vercel (Framework Preset: **Other**, sem build command, output = raiz).
2. No painel do projeto, ative **Analytics** (Web Analytics) e **Speed Insights**.
   Os scripts já estão no `index.html` (`/_vercel/insights/script.js` e `/_vercel/speed-insights/script.js`)
   e passam a coletar dados assim que os recursos são ativados.
3. Cliques nos botões de WhatsApp, telefone e "Como chegar" são enviados como eventos personalizados
   (`whatsapp_hero`, `whatsapp_flutuante`, `telefone`, `rota_maps`...). Eventos personalizados exigem o plano Pro da Vercel;
   no plano gratuito são simplesmente ignorados.

## Onde editar
- **WhatsApp e mensagem automática:** topo do `script.js`.
- **Textos, turmas, horário, depoimentos:** `index.html`.
- **Cores:** variáveis no início do `styles.css`.
- **Imagens:** pasta `assets/` (logo, favicon, imagem de compartilhamento `og-image.jpg`).

## Rodar localmente
```bash
python3 -m http.server 8000
```
