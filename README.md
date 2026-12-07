# Portfólio — Clewerton Souza

🌐 **Site no ar:** https://clewertton.github.io/portfolio/

Site pessoal responsivo feito em HTML, CSS e JavaScript puro (sem frameworks, sem build),
hospedado no GitHub Pages.

## Estrutura

```
├── index.html            ← estrutura das seções (quase nunca precisa mexer)
├── .nojekyll             ← diz ao GitHub Pages para publicar os arquivos como estão
├── js/
│   ├── dados.js          ← ✏️ TODO O CONTEÚDO DO SITE (edite aqui)
│   └── script.js         ← monta as seções a partir do dados.js
├── css/
│   ├── variaveis.css     ← 🎨 cores, fontes e medidas (tema)
│   └── style.css         ← layout e componentes, dividido por seção
├── img/
│   ├── perfil/           ← fotos usadas no site + favicon
│   └── projetos/         ← imagens dos projetos (coloque as novas aqui)
└── docs/
    └── curriculo-clewerton.pdf  ← arquivo do botão "Baixar currículo"
```

## Como atualizar

Tudo é feito em **`js/dados.js`**. O arquivo tem comentários em cada bloco e modelos prontos para copiar.

| Quero…                         | Onde em `dados.js`                                          |
|--------------------------------|-------------------------------------------------------------|
| Mudar textos do topo / bio     | `perfil` → `resumo`, `sobre`, `cargos`                      |
| Mudar e-mail, redes, WhatsApp  | `contato` (campo vazio `""` não aparece no site)            |
| Adicionar um projeto           | `projetos` → copie o MODELO comentado no fim da lista       |
| Adicionar um curso/certificado | `cursos` → descomente o MODELO (a seção aparece sozinha)    |
| Novo emprego/estágio           | `experiencias` (o mais recente primeiro)                    |
| Nova graduação/curso           | `formacao`                                                  |
| Novo artigo                    | `publicacoes`                                               |
| Novo evento                    | `eventos`                                                   |
| Nova tecnologia                | `habilidades` → dentro de `itens`                           |
| Atualizar os números do topo   | `destaques`                                                 |

### Regras de ouro
- Cada item é um bloco `{ ... }` separado do próximo por **vírgula**.
- Lista vazia `[]` → a seção e o item do menu somem, e a numeração (01., 02., …) se ajusta sozinha.
- Site em branco depois de editar? Quase sempre é vírgula ou aspas faltando.
  Abra o console do navegador (F12) para ver a linha do erro.
- A ordem dos projetos no site é a mesma ordem da lista: deixe os melhores primeiro.

### Imagens de projetos
1. Salve a imagem em `img/projetos/` (`.webp` ou `.jpg`, até ~1200 px de largura, proporção 2:1).
2. No projeto, preencha `imagem: "img/projetos/nome-do-arquivo.webp"`.
3. Sem imagem, o card mostra o ícone do campo `icone` sobre um fundo em degradê.

> ⚠️ O GitHub Pages diferencia maiúsculas de minúsculas: `Foto.webp` e `foto.webp` são arquivos diferentes.
> No seu computador (Windows) pode funcionar e no site não. Use sempre nomes minúsculos, sem acento e sem espaço.

### Fotos, currículo e cores
- Fotos de perfil: substitua os arquivos em `img/perfil/` mantendo os nomes.
- Currículo: substitua `docs/curriculo-clewerton.pdf` mantendo o nome.
- Cores: `css/variaveis.css` (`--cor-primaria`, `--cor-secundaria`…).

### Criar uma seção nova (avançado)
1. Em `dados.js`, crie uma lista nova (ex.: `premios: [ ... ]`).
2. Em `index.html`, copie uma `<section>` existente (ex.: Eventos), troque o `id`, o título e o `id`
   da `<ul>`. Adicione um `<li>` no menu com `data-secao="novo-id"`.
3. Em `script.js`, copie a função `renderizarEventos`, adapte e chame-a no bloco **"Liga tudo"**.

## Publicação (GitHub Pages)

Configurado em **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
Cada `git push` na `main` atualiza o site em 1–2 minutos (acompanhe na aba **Actions**).
