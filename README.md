# 💕 Site Dia dos Namorados

Site romântico feito para o Dia dos Namorados, com galeria de fotos, carta de amor, músical e animações premium.

## Estrutura de arquivos

```
dedeinnn/
├── index.html          ← Página principal
├── style.css           ← Todo o visual e animações
├── script.js           ← Lightbox, partículas, música, cursor
├── fotos/              ← Fotos do casal
│   ├── nossos_momentos.jpeg
│   ├── nosso_passeio.jpeg
│   ├── nosso_jantar.jpg
│   ├── nos_dois.jpg
│   ├── nossa_viagem.jpeg
│   ├── nossa_manha.jpeg
│   ├── nossa_musica.jpeg
│   ├── lembrancas_1.jpeg
│   ├── lembrancas_2.jpg
│   ├── lembrancas_3.jpeg
│   ├── lembrancas_4.jpeg
│   └── nossa_foto_especial.jpeg
└── musica/
    └── amor_e_fe.mp3   ← Hungria - Amor e Fé
```

## Como abrir

Dê dois cliques no arquivo `index.html` — abre direto no navegador, sem precisar instalar nada.

## Como personalizar

### Trocar uma foto
Substitua o arquivo dentro da pasta `fotos/` pelo mesmo nome. Exemplo: para trocar a foto da viagem, salve sua nova foto como `nossa_viagem.jpeg` na pasta `fotos/`.

### Trocar a música
Coloque seu arquivo de áudio na pasta `musica/` e atualize o `src` no `index.html`:
```html
<audio id="bgAudio" src="musica/seu_arquivo.mp3" loop preload="none"></audio>
```

### Editar o texto da carta
Abra o `index.html` em qualquer editor de texto e procure pela seção `<!-- CARTA -->`. Os parágrafos dentro de `<div class="lc-body">` são o texto da carta.

### Editar os motivos ("Por que te amo")
Procure a seção `<!-- RAZÕES -->` no `index.html` e edite os textos dentro das divs `.rc`.

## Funcionalidades

- ❤️ Partículas animadas (corações, pétalas e brilhos) em canvas
- 📷 Galeria com 12 fotos — clique em qualquer uma para ampliar
- 🔍 Lightbox com navegação por setas, teclado e swipe (celular)
- 🎵 Música de fundo com botão de play/pause e volume suave (10%)
- ✨ Cursor personalizado com anel animado
- 📜 Scroll reveal — cada seção entra com animação ao rolar
- 💫 Efeito 3D nas fotos ao passar o mouse
- 💥 Explosão de corações ao clicar na tela
- 📱 Responsivo para celular e tablet
