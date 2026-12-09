# peagá criativo — portfólio

Portfólio estático de Pedro Oliveira, designer gráfico e estrategista criativo, publicado em https://www.pdrolidesigner.com.br/.

## Estrutura

- **page.template.html**: esqueleto comum das páginas e conteúdo da home.
- **data.js**: biografia, serviços, ferramentas e catálogo das galerias.
- **app.js**: cartões, troca de idioma, páginas de pasta, visualizador de imagens e vídeos.
- **styles.css**: identidade visual responsiva, animações e efeitos de hover.
- **assets/**: retrato, artes, prévias de sites, miniaturas de vídeos, ícones de ferramentas e favicons.
- **design/**, **posts/**, **videos/**, **sites/**, **identidades/**, **sobre/** e **contato/**: páginas geradas pelo build.

Na home, o cartão do Pedro vira ao clicar e mostra a descrição. As cinco bolinhas abrem WhatsApp, Instagram, Threads, Behance e TikTok. Os cartões coloridos abrem galerias completas; cada galeria inclui prévias maiores, navegação por teclado, botão de voltar e, quando existe, link para a apresentação ou o site do projeto. O cartão “Quem sou eu?” leva à descrição, à foto, às ferramentas, às habilidades e aos serviços.

O conteúdo já publicado foi organizado nestas pastas:

| Pasta | Conteúdo |
| --- | --- |
| Design | 9 cartazes, peças autorais e estudos gráficos |
| Social Media | 16 peças para marcas e redes sociais |
| Edição de vídeo | 6 vídeos e Reels |
| Identidade visual | 6 marcas, incluindo os manuais CartazON e Muving |
| Landing Pages | 4 sites e experiências digitais |
| Quem sou eu? | Biografia, ferramentas, serviços e contato |

## Alterar conteúdo

Edite data.js para incluir, remover ou organizar projetos. As peças de Design e Social Media são separadas pelo conjunto designFiles; os vídeos, identidades e sites mantêm seus catálogos próprios. As páginas de rota são geradas pelo build.cjs, então não edite manualmente os arquivos dentro das pastas de rota.

## Gerar o site

Na raiz do repositório, rode:

    npm run build

O comando gera as páginas e prepara dist/, que é a pasta publicada pela Vercel. Para gerar apenas as páginas-fonte dentro desta pasta:

    node build.cjs

## Publicação

A Vercel usa scripts/build-portfolio.mjs, definido em vercel.json, e publica a pasta dist/. O site mantém páginas independentes para cada pasta, sitemap, metadados de compartilhamento e conteúdo textual para mecanismos de busca.
