# Gestão de Obras SaaS

Site do sistema (front-end). O banco de dados e as funções de servidor ficam no Supabase.

- Configuração: `config.js` (URL e chave **pública** anon do Supabase — nunca a service_role).
- Publicação: GitHub Pages (testes/demonstração). Para uso comercial, publique esta mesma pasta no Netlify.

## Publicar uma atualização
1. Rode `python3 ferramentas/versionar.py` (marca todos os arquivos com uma nova versão, para os navegadores baixarem a atualização completa).
2. Envie os arquivos para o GitHub (ou arraste a pasta para o Netlify).

## Segurança (resumo)
- `index.html` tem CSP (lista de origens permitidas) e trava de integridade (SRI) na biblioteca do Supabase.
- Bibliotecas de PDF/Excel e a fonte Inter ficam no próprio site (`vendor/`, `fonts/`), com suas licenças.
- `.htaccess` (Hostinger) e `_headers` (Netlify) aplicam HTTPS obrigatório e cabeçalhos de segurança.
- Ao trocar a versão do Supabase JS no `index.html`, atualize também o hash `integrity` e as regras CSP do `index.html`, `.htaccess` e `_headers`.
- Anti-robô opcional: `TURNSTILE_SITE_KEY` no `config.js` (veja o comentário no arquivo).
