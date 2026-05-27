# Reels Automaticos

Base inicial de um SaaS que gera reels para clientes por nicho e prepara o fluxo para conectar o Instagram.

## Como rodar o app

1. Instale as dependencias:

```bash
npm install
```

2. Copie `.env.example` para `.env.local` e preencha as chaves.

3. Rode o projeto:

```bash
npm run dev
```

4. Abra `http://localhost:3000`.

## O que esta primeira versão faz

- Mostra um painel do SaaS em Next.js.
- Permite preencher dados do cliente.
- Usa o nicho para gerar um exemplo de cenário, fala, CTA e legenda.
- Permite escolher uma música de fundo livre de direitos.
- Permite ajustar o volume da música de fundo.
- Mostra uma prévia visual de um reel vertical.
- Cria o botão de conectar Instagram usando OAuth da Meta.
- Cria páginas básicas de política, termos e exclusão de dados.

## O que falta para virar SaaS real

1. Configurar chaves reais do Supabase.
2. Criar login de usuários.
3. Salvar clientes e perfis no banco de dados.
4. Preencher `META_APP_SECRET` no `.env.local`.
5. Salvar token do Instagram de forma criptografada no Supabase.
6. Adicionar arquivos reais de músicas livres de direitos ou licenciadas.
7. Gerar vídeo MP4 de verdade com voz, legenda e música.
8. Subir o vídeo para um storage público temporário.
9. Publicar Reel pela Instagram Graph API.
10. Adicionar pagamentos e planos.

## Próxima etapa recomendada

Criar o projeto no Supabase, preencher `.env.local` e implementar login.
