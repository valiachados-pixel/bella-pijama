# Bella Pijama Preview

Prévia comercial navegável da futura loja online da Bella Pijama, criada com base no material visual fornecido do Instagram.

## Executar localmente
```bash
npm run dev
```
Depois abra `http://localhost:5173`.

## Gerar build
```bash
npm run build
```
O projeto gera a pasta `dist/` sem depender de bibliotecas externas.

## Publicar na Vercel
1. Abra a pasta no VS Code.
2. Crie um repositório no GitHub e faça o push.
3. Importe o repositório na Vercel.
4. A Vercel usará `npm run build` e a pasta `dist` conforme `vercel.json`.

## Rotas da prévia
- `#/` — Home
- `#/produtos` — Catálogo
- `#/produto/1` — Produto individual
- `#/carrinho` — Carrinho funcional
- `#/checkout` — Finalização demonstrativa via WhatsApp
- `#/painel` — Prévia visual do painel administrativo

## Dados de demonstração
Os nomes e preços usados no catálogo são demonstrativos para a apresentação comercial. As fotos vieram dos materiais fornecidos da Bella Pijama. Não há banco de dados, autenticação real, pagamento online, frete automatizado ou backend nesta versão.

## Onde alterar
- Produtos, dados da loja e WhatsApp: `app.js`
- Visual: `styles.css`
- Imagens: `public/images/products/`
- Logo: `public/images/brand/logo.png`
