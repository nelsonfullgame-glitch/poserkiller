<p align="center"><img src="img/logo.png" alt="Poser Killer" width="480"></p>

# Poser Killer

Jogo arcade 3D de terror e rock que roda direto no navegador, no celular ou no computador. Dirija a van por estradas cheias de neblina, atropele zumbis, pegue pedais de guitarra para encher o boost e encare os chefes. Nas fases a pé, Gary Holt usa a guitarra como machado.

O jogo está em inglês, português e espanhol.

## Rodar no seu computador

Não há nada para instalar ou compilar. Na pasta do projeto, abra um servidor local:

```
python3 -m http.server 8000
```

Depois acesse http://localhost:8000. É preciso internet, porque o Three.js e as fontes vêm de fora.

## Pastas

- `index.html` e `estilo.css`: telas e visual
- `js/`: código do jogo, com os modelos 3D feitos por código
- `img/`: texturas e logo
- `som/`: trilhas e efeitos

## Créditos

Os sons gravados são de domínio público (CC0). A lista completa está em [som/CREDITOS.txt](som/CREDITOS.txt). O 3D usa [Three.js](https://threejs.org), com licença MIT.

Fuel Games Studio
