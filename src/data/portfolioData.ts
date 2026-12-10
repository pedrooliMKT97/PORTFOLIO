export type Language = 'pt' | 'en';

export type FolderId =
  | 'design-grafico'
  | 'social-media'
  | 'identidade-visual'
  | 'edicao-video'
  | 'landing-pages'
  | 'quem-sou-eu';

export type ActiveModal = FolderId | 'contato' | null;

export interface SocialLinkItem {
  id: 'whatsapp' | 'instagram' | 'threads' | 'behance' | 'tiktok';
  label: string;
  handle: string;
  url: string;
  color: string;
  position: {
    left: string;
    width: string;
  };
}

export interface ArtItem {
  id: string;
  type: 'art';
  title: string;
  client: string;
  categoryPt: string;
  categoryEn: string;
  src: string;
  w: number;
  h: number;
}

export interface VideoItem {
  id: string;
  type: 'video';
  title: string;
  client: string;
  ytId: string;
  ytUrl: string;
  src: string;
  w: number;
  h: number;
}

export interface SiteItem {
  id: string;
  type: 'site';
  key: string;
  title: string;
  kindPt: string;
  kindEn: string;
  url: string | null;
  src: string;
  longSrc: string;
  fullSrc: string;
  w: number;
  h: number;
}

export interface IdentityItem {
  id: string;
  type: 'id';
  title: string;
  subtitlePt: string;
  subtitleEn: string;
  src: string;
  presentationUrl: string | null;
  slides?: string[];
  w: number;
  h: number;
}

export type PortfolioItem = ArtItem | VideoItem | SiteItem | IdentityItem;

export interface FolderConfig {
  id: FolderId;
  imageSrc: string;
  titlePt: string;
  titleEn: string;
  enLine1: string;
  enLine2: string;
  gradientFrom: string;
  gradientTo: string;
  subtitlePt: string;
  subtitleEn: string;
  accentColor: string;
}

export interface ToolItem {
  id: string;
  name: string;
  rolePt: string;
  roleEn: string;
  icon: string;
  accent: string;
}

export interface ServiceItem {
  titlePt: string;
  titleEn: string;
  descPt: string;
  descEn: string;
}

export const WHATSAPP_NUMBER = '5519997066833';
export const WHATSAPP_DEFAULT_MESSAGE_PT =
  'Olá, Pedro! Vi seu portfólio e gostei do seu trabalho. Quero conversar sobre como você pode ajudar minha marca. Podemos falar sobre meu projeto?';
export const WHATSAPP_DEFAULT_MESSAGE_EN =
  'Hi Pedro! I saw your portfolio and loved your work. I want to talk about how you can help my brand. Can we discuss my project?';

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '(19) 99706-6833',
    url: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE_PT)}`,
    color: '#04c20b',
    position: { left: '50.14%', width: '7.98%' },
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@peagacriativo',
    url: 'https://www.instagram.com/peagacriativo/',
    color: '#fe0185',
    position: { left: '58.67%', width: '7.98%' },
  },
  {
    id: 'threads',
    label: 'Threads',
    handle: '@peagacriativo',
    url: 'https://www.threads.net/@peagacriativo',
    color: '#262626',
    position: { left: '67.21%', width: '7.98%' },
  },
  {
    id: 'behance',
    label: 'Behance',
    handle: 'behance.net/Pdrolidg',
    url: 'https://www.behance.net/Pdrolidg',
    color: '#1509ff',
    position: { left: '75.75%', width: '7.98%' },
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@peagacriativo',
    url: 'https://www.tiktok.com/@peagacriativo',
    color: '#ff0059',
    position: { left: '84.36%', width: '7.96%' },
  },
];

export const FOLDERS: FolderConfig[] = [
  {
    id: 'design-grafico',
    imageSrc: '/assets/aistudio/Group_56_97927ed3.webp',
    titlePt: 'Design Gráfico',
    titleEn: 'Graphic Design',
    enLine1: 'Graphic',
    enLine2: 'Design',
    gradientFrom: '#151515',
    gradientTo: '#151515',
    subtitlePt: 'Pôsteres, direção de arte e peças visuais.',
    subtitleEn: 'Posters, art direction and visual pieces.',
    accentColor: '#ffc800',
  },
  {
    id: 'social-media',
    imageSrc: '/assets/aistudio/Group_57_f192a148.webp',
    titlePt: 'Social Media',
    titleEn: 'Social Media',
    enLine1: 'Social',
    enLine2: 'Media',
    gradientFrom: '#151515',
    gradientTo: '#151515',
    subtitlePt: 'Cada nicho, uma nova ideia no feed.',
    subtitleEn: 'Every niche, a fresh idea for the feed.',
    accentColor: '#ffc800',
  },
  {
    id: 'identidade-visual',
    imageSrc: '/assets/aistudio/Group_59_07fd4e16.webp',
    titlePt: 'Identidade visual',
    titleEn: 'Visual Identity',
    enLine1: 'Visual',
    enLine2: 'identity',
    gradientFrom: '#151515',
    gradientTo: '#151515',
    subtitlePt: 'Marcas com personalidade e manuais completos.',
    subtitleEn: 'Brands with personality and full brand manuals.',
    accentColor: '#ffc800',
  },
  {
    id: 'edicao-video',
    imageSrc: '/assets/aistudio/Group_58_decc6b10.webp',
    titlePt: 'Edição de vídeo',
    titleEn: 'Video Editing',
    enLine1: 'Video',
    enLine2: 'editing',
    gradientFrom: '#151515',
    gradientTo: '#151515',
    subtitlePt: 'Histórias em movimento, captação e Reels.',
    subtitleEn: 'Stories in motion, filming and Reels.',
    accentColor: '#ffc800',
  },
  {
    id: 'landing-pages',
    imageSrc: '/assets/aistudio/Group_60_a96b0e87.webp',
    titlePt: 'Landing Pages',
    titleEn: 'Landing Pages',
    enLine1: 'Landing',
    enLine2: 'Pages',
    gradientFrom: '#151515',
    gradientTo: '#151515',
    subtitlePt: 'Sites institucionais e presença além do feed.',
    subtitleEn: 'Institutional websites and presence beyond the feed.',
    accentColor: '#ffc800',
  },
  {
    id: 'quem-sou-eu',
    imageSrc: '/assets/aistudio/Group_61_1bf4ec46.webp',
    titlePt: 'Quem sou eu?',
    titleEn: 'Who am I?',
    enLine1: 'Who',
    enLine2: 'am I?',
    gradientFrom: '#151515',
    gradientTo: '#151515',
    subtitlePt: 'Pedro Oliveira, trajetória, ferramentas e serviços.',
    subtitleEn: 'Pedro Oliveira, background, tools and services.',
    accentColor: '#ffc800',
  },
];

export const GRAPHIC_DESIGN_ITEMS: ArtItem[] = [
  {
    id: 'dg-lanterns',
    type: 'art',
    title: 'Pôster Lanterns',
    client: 'Estudo Editorial',
    categoryPt: 'Pôster · Direção de Arte',
    categoryEn: 'Poster · Art Direction',
    src: '/portfolio-assets/lanterns.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'dg-bleach',
    type: 'art',
    title: 'Pôster Bleach',
    client: 'Estudo Editorial',
    categoryPt: 'Pôster · Composição',
    categoryEn: 'Poster · Composition',
    src: '/portfolio-assets/bleach.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'dg-declinio',
    type: 'art',
    title: 'Pôster Declínio de um Homem',
    client: 'Estudo Editorial',
    categoryPt: 'Pôster · Tipografia & Manipulação',
    categoryEn: 'Poster · Typography & Manipulation',
    src: '/portfolio-assets/declinio.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'dg-valorant',
    type: 'art',
    title: 'Pôster Valorant — LOUD',
    client: 'Esports Concept',
    categoryPt: 'Pôster · Key Visual',
    categoryEn: 'Poster · Key Visual',
    src: '/portfolio-assets/valorant.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'dg-escocia-brasil',
    type: 'art',
    title: 'Escócia x Brasil',
    client: 'Esporte · Matchday',
    categoryPt: 'Pôster Esportivo',
    categoryEn: 'Sports Poster',
    src: '/portfolio-assets/poster-escocia-brasil.jpg',
    w: 736,
    h: 920,
  },
  {
    id: 'dg-brasil-marrocos',
    type: 'art',
    title: 'Brasil x Marrocos',
    client: 'Esporte · Matchday',
    categoryPt: 'Pôster Esportivo',
    categoryEn: 'Sports Poster',
    src: '/portfolio-assets/poster-brasil-marrocos.jpg',
    w: 736,
    h: 920,
  },
  {
    id: 'dg-matheus-cunha',
    type: 'art',
    title: 'Matheus Cunha',
    client: 'Esporte · Manipulação',
    categoryPt: 'Pôster Esportivo',
    categoryEn: 'Sports Poster',
    src: '/portfolio-assets/poster-matheus-cunha.jpg',
    w: 736,
    h: 920,
  },
  {
    id: 'dg-bem-estar',
    type: 'art',
    title: 'Design para bem-estar',
    client: 'peagá criativo',
    categoryPt: 'Editorial · Carrossel',
    categoryEn: 'Editorial · Carousel',
    src: '/portfolio-assets/bem-estar.webp',
    w: 1080,
    h: 1440,
  },
  {
    id: 'dg-silencio',
    type: 'art',
    title: 'O cuidado começa no silêncio',
    client: 'peagá criativo',
    categoryPt: 'Editorial · Direção Visual',
    categoryEn: 'Editorial · Visual Direction',
    src: '/portfolio-assets/design-silencio.jpg',
    w: 1080,
    h: 1440,
  },
  {
    id: 'dg-ferramentas',
    type: 'art',
    title: 'Ferramentas que uso',
    client: 'peagá criativo',
    categoryPt: 'Editorial · Showcase',
    categoryEn: 'Editorial · Showcase',
    src: '/portfolio-assets/ferramentas.webp',
    w: 1200,
    h: 1500,
  },
];

export const SOCIAL_MEDIA_ITEMS: ArtItem[] = [
  {
    id: 'sm-pizza-combo',
    type: 'art',
    title: 'Pizza Company — Combo',
    client: 'Pizza Company',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/pizza-combo.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-capim-leao',
    type: 'art',
    title: 'Capim Leão — Happy hour',
    client: 'Capim Leão',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/capim-leao.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-nosso-lar-historia',
    type: 'art',
    title: 'Nosso Lar — Nossa história',
    client: 'Clínica Nosso Lar',
    categoryPt: 'Saúde · Social Media',
    categoryEn: 'Healthcare · Social Media',
    src: '/portfolio-assets/nosso-lar-historia.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-velho-chico-rodizio',
    type: 'art',
    title: 'Velho Chico — Rodízio',
    client: 'Velho Chico',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/velho-chico-rodizio.jpg',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-babi-pais',
    type: 'art',
    title: 'Babi — Dia dos Pais',
    client: 'Babi',
    categoryPt: 'Campanha Sazonal · Social Media',
    categoryEn: 'Seasonal Campaign · Social Media',
    src: '/portfolio-assets/babi-pais.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-contador',
    type: 'art',
    title: 'Unimogi — Dia do Contador',
    client: 'Unimogi',
    categoryPt: 'Corporativo · Social Media',
    categoryEn: 'Corporate · Social Media',
    src: '/portfolio-assets/contador.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-pao-alho',
    type: 'art',
    title: 'Espetinhos do Victor — Festival',
    client: 'Espetinhos do Victor',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/pao-alho.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-nosso-lar-terapias',
    type: 'art',
    title: 'Nosso Lar — Terapias',
    client: 'Clínica Nosso Lar',
    categoryPt: 'Saúde · Social Media',
    categoryEn: 'Healthcare · Social Media',
    src: '/portfolio-assets/nosso-lar-terapias.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-pizza-delivery',
    type: 'art',
    title: 'Pizza Company — Delivery',
    client: 'Pizza Company',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/pizza-delivery.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-nosso-lar-historia-nova',
    type: 'art',
    title: 'Nosso Lar — Nossa história (nova versão)',
    client: 'Clínica Nosso Lar',
    categoryPt: 'Saúde · Social Media',
    categoryEn: 'Healthcare · Social Media',
    src: '/portfolio-assets/nosso-lar-historia-nova.jpg',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-combo-casal',
    type: 'art',
    title: 'Velho Chico — Combo casal',
    client: 'Velho Chico',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/combo-casal.webp',
    w: 1122,
    h: 1402,
  },
  {
    id: 'sm-nosso-lar-vaga',
    type: 'art',
    title: 'Nosso Lar — Fonoaudiologia',
    client: 'Clínica Nosso Lar',
    categoryPt: 'Saúde · Social Media',
    categoryEn: 'Healthcare · Social Media',
    src: '/portfolio-assets/nosso-lar-vaga.webp',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-velho-chico-delivery',
    type: 'art',
    title: 'Velho Chico — Delivery',
    client: 'Velho Chico',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/velho-chico-delivery.jpg',
    w: 1080,
    h: 1350,
  },
  {
    id: 'sm-victor-rodizio',
    type: 'art',
    title: 'Espetinhos do Victor — Rodízio',
    client: 'Espetinhos do Victor',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/victor-rodizio.webp',
    w: 1200,
    h: 1500,
  },
  {
    id: 'sm-barrankos-localizacao',
    type: 'art',
    title: 'Barranko’s — Localização',
    client: 'Barranko’s',
    categoryPt: 'Gastronomia · Social Media',
    categoryEn: 'Food & Beverage · Social Media',
    src: '/portfolio-assets/barrankos-localizacao.webp',
    w: 1080,
    h: 1350,
  },
];

const CARTAZON_SLIDES = Array.from({ length: 31 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return `/portfolio-assets/cartazon/p${num}.jpg`;
});

export const IDENTITY_ITEMS: IdentityItem[] = [
  {
    id: 'id-cartazon',
    type: 'id',
    title: 'CartazON — Tecnologia para o varejo',
    subtitlePt: 'Manual da marca completo · 31 pranchas',
    subtitleEn: 'Complete brand manual · 31 slides',
    src: '/portfolio-assets/identidade-cartazon.jpg',
    presentationUrl: 'https://www.pdrolidesigner.com.br/identidades/cartazon/',
    slides: CARTAZON_SLIDES,
    w: 1200,
    h: 900,
  },
  {
    id: 'id-muving',
    type: 'id',
    title: 'Muving — Agência de Marketing',
    subtitlePt: 'Apresentação interativa da marca',
    subtitleEn: 'Interactive brand presentation',
    src: '/portfolio-assets/identidade-muving.jpg',
    presentationUrl: 'https://www.pdrolidesigner.com.br/identidades/muving/',
    w: 1200,
    h: 900,
  },
  {
    id: 'id-barrankos',
    type: 'id',
    title: 'Barranko’s',
    subtitlePt: 'Identidade visual · Gastronomia',
    subtitleEn: 'Visual identity · Gastronomy',
    src: '/portfolio-assets/identidade-barrankos.webp',
    presentationUrl: null,
    w: 1200,
    h: 900,
  },
  {
    id: 'id-flor',
    type: 'id',
    title: 'Flor de Brasa',
    subtitlePt: 'Identidade visual · Gastronomia',
    subtitleEn: 'Visual identity · Gastronomy',
    src: '/portfolio-assets/identidade-flor.webp',
    presentationUrl: null,
    w: 1200,
    h: 900,
  },
  {
    id: 'id-victor',
    type: 'id',
    title: 'Espetinhos do Victor',
    subtitlePt: 'Identidade visual · Gastronomia',
    subtitleEn: 'Visual identity · Gastronomy',
    src: '/portfolio-assets/identidade-victor.webp',
    presentationUrl: null,
    w: 1200,
    h: 900,
  },
  {
    id: 'id-barans',
    type: 'id',
    title: 'Baran’s',
    subtitlePt: 'Identidade visual · Branding',
    subtitleEn: 'Visual identity · Branding',
    src: '/portfolio-assets/identidade-barans.webp',
    presentationUrl: null,
    w: 1200,
    h: 900,
  },
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: 'vid-destaque-15PAxRqL77w',
    type: 'video',
    title: 'Reel em destaque',
    client: 'Edição & Motion',
    ytId: '15PAxRqL77w',
    ytUrl: 'https://www.youtube.com/shorts/15PAxRqL77w',
    src: 'https://i.ytimg.com/vi/15PAxRqL77w/maxresdefault.jpg',
    w: 720,
    h: 1280,
  },
  {
    id: 'vid-treinamento',
    type: 'video',
    title: 'Captação — Treinamento',
    client: 'Captação & Edição',
    ytId: 'gYFRNGktTyQ',
    ytUrl: 'https://www.youtube.com/shorts/gYFRNGktTyQ',
    src: '/portfolio-assets/yt-gYFRNGktTyQ-max.jpg',
    w: 720,
    h: 1280,
  },
  {
    id: 'vid-peaga',
    type: 'video',
    title: 'Peagá Criativo',
    client: 'Showreel · Motion & Edição',
    ytId: '_k_vZQakGjU',
    ytUrl: 'https://www.youtube.com/shorts/_k_vZQakGjU',
    src: '/portfolio-assets/yt-_k_vZQakGjU-max.jpg',
    w: 720,
    h: 1280,
  },
  {
    id: 'vid-ponto-novo-1',
    type: 'video',
    title: 'Supermercado Ponto Novo — Reel 1',
    client: 'Supermercado Ponto Novo',
    ytId: 'pmNMOgQGgLI',
    ytUrl: 'https://www.youtube.com/shorts/pmNMOgQGgLI',
    src: '/portfolio-assets/yt-pmNMOgQGgLI-max.jpg',
    w: 720,
    h: 1280,
  },
  {
    id: 'vid-ponto-novo-2',
    type: 'video',
    title: 'Supermercado Ponto Novo — Reel 2',
    client: 'Supermercado Ponto Novo',
    ytId: '7dEmi6PMEK0',
    ytUrl: 'https://www.youtube.com/shorts/7dEmi6PMEK0',
    src: '/portfolio-assets/yt-7dEmi6PMEK0-max.jpg',
    w: 720,
    h: 1280,
  },
  {
    id: 'vid-ponto-novo-3',
    type: 'video',
    title: 'Supermercado Ponto Novo — Reel 3',
    client: 'Supermercado Ponto Novo',
    ytId: 'Rz-3SishJyA',
    ytUrl: 'https://www.youtube.com/shorts/Rz-3SishJyA',
    src: '/portfolio-assets/yt-Rz-3SishJyA-max.jpg',
    w: 720,
    h: 1280,
  },
  {
    id: 'vid-nosso-lar',
    type: 'video',
    title: 'Clínica Nosso Lar',
    client: 'Clínica Nosso Lar',
    ytId: 'pDC6vPsd_us',
    ytUrl: 'https://www.youtube.com/shorts/pDC6vPsd_us',
    src: '/portfolio-assets/yt-pDC6vPsd_us-max.jpg',
    w: 720,
    h: 1280,
  },
];

export const SITE_ITEMS: SiteItem[] = [
  {
    id: 'site-nosso-lar',
    type: 'site',
    key: 'nosso-lar',
    title: 'Clínica Nosso Lar',
    kindPt: 'Site institucional · clínica',
    kindEn: 'Institutional website · clinic',
    url: 'https://www.clinicanossolar.com.br/',
    src: '/portfolio-assets/preview-nosso-lar.jpg',
    longSrc: '/portfolio-assets/long-nosso-lar.jpg',
    fullSrc: '/portfolio-assets/full-nosso-lar.jpg',
    w: 1280,
    h: 800,
  },
  {
    id: 'site-lucas',
    type: 'site',
    key: 'lucas',
    title: 'Lucas Oliveira — Psicólogo',
    kindPt: 'Landing page · psicologia',
    kindEn: 'Landing page · psychology',
    url: null,
    src: '/portfolio-assets/preview-lucas.jpg',
    longSrc: '/portfolio-assets/long-lucas.jpg',
    fullSrc: '/portfolio-assets/full-lucas.jpg',
    w: 1280,
    h: 800,
  },
  {
    id: 'site-casa-do-sol',
    type: 'site',
    key: 'casa-do-sol',
    title: 'Casa do Sol — Imobiliária',
    kindPt: 'Site e catálogo de imóveis',
    kindEn: 'Website & real estate catalog',
    url: null,
    src: '/portfolio-assets/preview-casa-do-sol.jpg',
    longSrc: '/portfolio-assets/long-casa-do-sol.jpg',
    fullSrc: '/portfolio-assets/full-casa-do-sol.jpg',
    w: 1280,
    h: 800,
  },
  {
    id: 'site-ponto-novo',
    type: 'site',
    key: 'ponto-novo',
    title: 'Supermercado Ponto Novo',
    kindPt: 'Site institucional · varejo',
    kindEn: 'Institutional website · retail',
    url: 'https://www.smpontonovo.com.br/',
    src: '/portfolio-assets/preview-ponto-novo.jpg',
    longSrc: '/portfolio-assets/long-ponto-novo.jpg',
    fullSrc: '/portfolio-assets/full-ponto-novo.jpg',
    w: 1280,
    h: 800,
  },
];

export const TOOLS: ToolItem[] = [
  {
    id: 'photoshop',
    name: 'Photoshop',
    rolePt: 'Manipulação & Composição',
    roleEn: 'Photo Manipulation & Compositing',
    icon: '/portfolio-assets/icons/photoshop.svg',
    accent: '#31A8FF',
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    rolePt: 'Vetorização & Logotipos',
    roleEn: 'Vector Art & Logos',
    icon: '/portfolio-assets/icons/illustrator.svg',
    accent: '#FF9A00',
  },
  {
    id: 'figma',
    name: 'Figma',
    rolePt: 'UI Design & Landing Pages',
    roleEn: 'UI Design & Landing Pages',
    icon: '/portfolio-assets/icons/figma.svg',
    accent: '#A259FF',
  },
  {
    id: 'canva',
    name: 'Canva',
    rolePt: 'Templates & Agilidade',
    roleEn: 'Templates & Rapid Assets',
    icon: '/portfolio-assets/icons/canva.svg',
    accent: '#00C4CC',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    rolePt: 'Edição Dinâmica & Reels',
    roleEn: 'Dynamic Video Editing & Reels',
    icon: '/portfolio-assets/icons/capcut.svg',
    accent: '#FFFFFF',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    rolePt: 'Estratégia & Copywriting',
    roleEn: 'Strategy & Copywriting',
    icon: '/portfolio-assets/icons/chatgpt.svg',
    accent: '#10A37F',
  },
  {
    id: 'claude',
    name: 'Claude',
    rolePt: 'Automação, Código & IA',
    roleEn: 'Automation, Code & AI',
    icon: '/portfolio-assets/icons/claude.svg',
    accent: '#D97757',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    titlePt: 'Design & Social Media',
    titleEn: 'Design & Social Media',
    descPt: 'Cada nicho, uma nova ideia. Peças estratégicas para marcas com personalidade.',
    descEn: 'Every niche, a new idea. Strategic visual assets for brands with personality.',
  },
  {
    titlePt: 'Edição & Captação',
    titleEn: 'Editing & Filming',
    descPt: 'Do primeiro frame ao último detalhe. Reels, Shorts e vídeos com ritmo.',
    descEn: 'From the first frame to the final cut. Reels, Shorts and videos with rhythm.',
  },
  {
    titlePt: 'Sites & Landing Pages',
    titleEn: 'Websites & Landing Pages',
    descPt: 'Presença além do feed. Páginas rápidas, responsivas e focadas em conversão.',
    descEn: 'Presence beyond the feed. Fast, responsive pages built for conversion.',
  },
  {
    titlePt: 'Identidade Visual',
    titleEn: 'Visual Identity',
    descPt: 'Logotipo, paleta, tipografia e manual da marca para negócios que querem se destacar.',
    descEn: 'Logo, palette, typography and brand guidelines for standout businesses.',
  },
  {
    titlePt: 'Gestão completa',
    titleEn: 'Full management',
    descPt: 'Estratégia, tráfego pago (Meta Ads e Google Ads), dashboards e IA aplicada.',
    descEn: 'Strategy, paid traffic (Meta & Google Ads), dashboards and applied AI.',
  },
];

export const PROFILE_COPY = {
  pt: {
    name: 'Pedro Oliveira',
    brand: 'peagá criativo',
    role: 'Designer Gráfico & Estrategista Criativo',
    bioLead:
      'Sou o Pedro. Há mais de 6 anos transformo ideias em marcas com presença.',
    bioBody:
      'Conecto design, estratégia e tecnologia para cuidar de cada detalhe da sua comunicação, do primeiro post ao site no ar. Hoje também toco o Cravo creative studio, agência de marketing em Mogi Guaçu.',
    facts: [
      { value: '6+', label: 'anos criando marcas' },
      { value: '2', label: 'estúdios: peagá criativo e Cravo' },
      { value: '7', label: 'ferramentas no dia a dia' },
    ],
    flipHint: 'Clique no card para ver minha história',
    flipBack: 'Voltar para a foto',
    mobileScrollPrompt: 'desça e veja meu trabalho!',
    back: 'Voltar',
    toolsTitle: 'Programas e ferramentas que trabalho',
    servicesTitle: 'O que eu faço',
    agencyKicker: 'minha agência',
    agencyTitle: 'Quando o projeto pede um time inteiro, entra a Cravo.',
    agencyDesc:
      'Cravo creative studio: agência de marketing em Mogi Guaçu com branding, vídeo, social media, tráfego pago, sites e automação com IA.',
    agencyCta: 'Conhecer a Cravo',
    contactTitle: 'Vamos fazer acontecer?',
    contactSub:
      'Me conte sobre a sua marca ou projeto. Respondo direto pelo WhatsApp ou pelas redes.',
    whatsappBtn: 'Chamar no WhatsApp',
    instagramBtn: 'Ver no Instagram',
    visitSite: 'Visitar site',
    seePreview: 'Ver prévia completa',
    seePresentation: 'Ver apresentação',
    viewManual: 'Abrir manual da marca (31 pranchas)',
    soon: 'Em fase de publicação',
    watchYoutube: 'Abrir no YouTube Shorts',
    close: 'Fechar',
    previous: 'Anterior',
    next: 'Próximo',
    projectsCountSingular: 'projeto',
    projectsCountPlural: 'projetos',
    briefTitle: 'Montar mensagem rápida para o WhatsApp',
    briefNameLabel: 'Seu nome',
    briefNamePlaceholder: 'Ex: Maria Silva',
    briefServiceLabel: 'O que você precisa?',
    briefMessageLabel: 'Conte brevemente sobre o projeto',
    briefMessagePlaceholder: 'Ex: Preciso de identidade visual e landing page para minha empresa...',
    briefSubmit: 'Enviar no WhatsApp',
  },
  en: {
    name: 'Pedro Oliveira',
    brand: 'peagá criativo',
    role: 'Graphic Designer & Creative Strategist',
    bioLead:
      'I’m Pedro. For over 6 years I’ve turned ideas into brands with real presence.',
    bioBody:
      'I connect design, strategy and technology to take care of every detail of your communication, from the first post to the live website. I also lead Cravo creative studio, a marketing agency in Mogi Guaçu, Brazil.',
    facts: [
      { value: '6+', label: 'years creating brands' },
      { value: '2', label: 'studios: peagá criativo & Cravo' },
      { value: '7', label: 'everyday creative tools' },
    ],
    flipHint: 'Click card to read my story',
    flipBack: 'Flip back to photo',
    mobileScrollPrompt: 'scroll down to see my work!',
    back: 'Back',
    toolsTitle: 'Programs & tools I work with',
    servicesTitle: 'What I do',
    agencyKicker: 'my agency',
    agencyTitle: 'When a project needs a whole team, Cravo steps in.',
    agencyDesc:
      'Cravo creative studio: marketing agency in Mogi Guaçu, Brazil, delivering branding, video, social media, paid traffic, websites and AI automation.',
    agencyCta: 'Visit Cravo',
    contactTitle: 'Let’s make it happen?',
    contactSub:
      'Tell me about your brand or project. Reach me directly on WhatsApp or any social channel below.',
    whatsappBtn: 'Message on WhatsApp',
    instagramBtn: 'See on Instagram',
    visitSite: 'Visit website',
    seePreview: 'View full-page preview',
    seePresentation: 'View presentation',
    viewManual: 'Open brand manual (31 slides)',
    soon: 'Launching soon',
    watchYoutube: 'Open in YouTube Shorts',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
    projectsCountSingular: 'project',
    projectsCountPlural: 'projects',
    briefTitle: 'Build a quick WhatsApp message',
    briefNameLabel: 'Your name',
    briefNamePlaceholder: 'e.g. Alex Morgan',
    briefServiceLabel: 'What do you need?',
    briefMessageLabel: 'Tell me briefly about your project',
    briefMessagePlaceholder: 'e.g. I need a visual identity and landing page for my brand...',
    briefSubmit: 'Send on WhatsApp',
  },
} as const;
