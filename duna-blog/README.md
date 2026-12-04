# Arrakis · Geo

Blog do Grupo da Geografia para a disciplina **Introdução às Humanidades e Ciências Sociais (UFABC, 2026)**: uma análise fílmica de *Duna* a partir dos recursos naturais.

O site é feito só com HTML, CSS e um pouco de JavaScript. Não precisa instalar nada nem rodar comando de build.

## Estrutura

```
index.html            página inicial com as postagens
sobre.html            página "Sobre o blog"
posts/                uma página HTML por postagem
assets/css/style.css  visual do blog
assets/js/main.js     filtro por marcador e por autor
assets/img/           imagens das postagens
vercel.json           configuração da Vercel
```

Para ver no computador, basta abrir o `index.html` no navegador.

## 1. Subir no GitHub

**Pelo site (sem usar terminal):**
1. Entre em github.com e clique em **New repository**. Dê um nome, por exemplo `arrakis-geo`, deixe como **Public** e clique em **Create repository**.
2. Na página do repositório vazio, clique em **uploading an existing file**.
3. Arraste **o conteúdo** desta pasta (os arquivos e as pastas `posts` e `assets`, não a pasta inteira por fora) e clique em **Commit changes**.

**Pelo terminal:**
```bash
cd duna-blog
git init
git add .
git commit -m "Blog Arrakis · Geo"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/arrakis-geo.git
git push -u origin main
```

## 2. Publicar na Vercel

1. Entre em vercel.com com a sua conta do GitHub.
2. Clique em **Add New… › Project** e escolha o repositório `arrakis-geo`.
3. Em **Framework Preset**, deixe **Other**. Não preencha Build Command nem Output Directory.
4. Clique em **Deploy**. Em cerca de um minuto, a Vercel mostra o endereço público do blog (algo como `arrakis-geo.vercel.app`).

Depois disso, toda alteração enviada ao GitHub é publicada sozinha.

## Como editar

- **Texto de uma postagem:** abra o arquivo em `posts/` e altere o texto dentro de `<div class="post-body">`.
- **Barra lateral e rodapé:** aparecem em todas as páginas. Se mudar um nome ou link ali, mude em todos os arquivos `.html` (use "localizar e substituir" do editor).
- **Trailers:** os links levam à busca no YouTube. Para trocar pelo vídeo exato, substitua o endereço no atributo `href` de cada trailer.

## Direitos

Trabalho acadêmico, sem fins comerciais. As imagens dos filmes pertencem à Warner Bros. Pictures e à Legendary e são usadas para fins de análise.
