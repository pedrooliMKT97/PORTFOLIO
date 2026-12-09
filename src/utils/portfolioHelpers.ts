import {
  FOLDERS,
  GRAPHIC_DESIGN_ITEMS,
  IDENTITY_ITEMS,
  SITE_ITEMS,
  SOCIAL_MEDIA_ITEMS,
  VIDEO_ITEMS,
  WHATSAPP_DEFAULT_MESSAGE_EN,
  WHATSAPP_DEFAULT_MESSAGE_PT,
  WHATSAPP_NUMBER,
  type FolderConfig,
  type FolderId,
  type Language,
  type PortfolioItem,
} from '../data/portfolioData';

export function getFolderConfig(folderId: FolderId): FolderConfig | undefined {
  return FOLDERS.find((folder) => folder.id === folderId);
}

export function getItemsForFolder(folderId: FolderId): PortfolioItem[] {
  switch (folderId) {
    case 'design-grafico':
      return GRAPHIC_DESIGN_ITEMS;
    case 'social-media':
      return SOCIAL_MEDIA_ITEMS;
    case 'identidade-visual':
      return IDENTITY_ITEMS;
    case 'edicao-video':
      return VIDEO_ITEMS;
    case 'landing-pages':
      return SITE_ITEMS;
    case 'quem-sou-eu':
      return [];
  }
}

export function wrapIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((currentIndex + delta) % total + total) % total;
}

export function buildWhatsAppUrl(params: {
  lang: Language;
  name?: string;
  service?: string;
  message?: string;
}): string {
  const { lang, name = '', service = '', message = '' } = params;
  const cleanName = name.trim();
  const cleanService = service.trim();
  const cleanMessage = message.trim();

  if (!cleanName && !cleanService && !cleanMessage) {
    const defaultMsg =
      lang === 'pt' ? WHATSAPP_DEFAULT_MESSAGE_PT : WHATSAPP_DEFAULT_MESSAGE_EN;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMsg)}`;
  }

  const lines: string[] = [];
  if (lang === 'pt') {
    lines.push('Olá, Pedro! Vim pelo seu portfólio.');
    if (cleanName) lines.push(`Nome: ${cleanName}`);
    if (cleanService) lines.push(`Serviço: ${cleanService}`);
    if (cleanMessage) lines.push(`Projeto: ${cleanMessage}`);
  } else {
    lines.push('Hi Pedro! I came from your portfolio.');
    if (cleanName) lines.push(`Name: ${cleanName}`);
    if (cleanService) lines.push(`Service: ${cleanService}`);
    if (cleanMessage) lines.push(`Project: ${cleanMessage}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function formatProjectCount(count: number, lang: Language): string {
  if (lang === 'pt') {
    return count === 1 ? '1 projeto' : `${count} projetos`;
  }
  return count === 1 ? '1 project' : `${count} projects`;
}
