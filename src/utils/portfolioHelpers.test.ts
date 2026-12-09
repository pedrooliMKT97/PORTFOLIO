import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FOLDERS,
  GRAPHIC_DESIGN_ITEMS,
  IDENTITY_ITEMS,
  PROFILE_COPY,
  SITE_ITEMS,
  SOCIAL_MEDIA_ITEMS,
  SOCIAL_LINKS,
  TOOLS,
  VIDEO_ITEMS,
} from '../data/portfolioData';
import {
  buildWhatsAppUrl,
  formatProjectCount,
  getFolderConfig,
  getItemsForFolder,
  wrapIndex,
} from './portfolioHelpers';

test('all 6 folders exist and return expected items', () => {
  assert.equal(FOLDERS.length, 6);
  assert.equal(getItemsForFolder('design-grafico').length, GRAPHIC_DESIGN_ITEMS.length);
  assert.equal(getItemsForFolder('social-media').length, SOCIAL_MEDIA_ITEMS.length);
  assert.equal(getItemsForFolder('identidade-visual').length, IDENTITY_ITEMS.length);
  assert.equal(getItemsForFolder('edicao-video').length, VIDEO_ITEMS.length);
  assert.equal(getItemsForFolder('landing-pages').length, SITE_ITEMS.length);
  assert.equal(getItemsForFolder('quem-sou-eu').length, 0);
  assert.ok(getFolderConfig('design-grafico'));
});

test('all 5 social links are configured with real target URLs', () => {
  assert.equal(SOCIAL_LINKS.length, 5);
  const map = new Map(SOCIAL_LINKS.map((s) => [s.id, s.url]));
  assert.match(map.get('whatsapp') ?? '', /^https:\/\/wa\.me\/5519997066833/);
  assert.match(map.get('instagram') ?? '', /instagram\.com\/peagacriativo/);
  assert.match(map.get('threads') ?? '', /threads\.net\/@peagacriativo/);
  assert.equal(map.get('behance'), 'https://www.behance.net/Pdrolidg');
  assert.equal(map.get('tiktok'), 'https://www.tiktok.com/@peagacriativo');
});

test('all 7 creative tools are included', () => {
  assert.equal(TOOLS.length, 7);
});

test('wrapIndex wraps safely forward and backward', () => {
  assert.equal(wrapIndex(0, -1, 5), 4);
  assert.equal(wrapIndex(4, 1, 5), 0);
  assert.equal(wrapIndex(2, 1, 5), 3);
  assert.equal(wrapIndex(0, 1, 0), 0);
});

test('buildWhatsAppUrl encodes Portuguese and English brief messages', () => {
  const defaultPt = buildWhatsAppUrl({ lang: 'pt' });
  assert.match(defaultPt, /^https:\/\/wa\.me\/5519997066833\?text=/);
  assert.match(decodeURIComponent(defaultPt), /Ol\u00e1, Pedro/);

  const customEn = buildWhatsAppUrl({
    lang: 'en',
    name: 'Alex',
    service: 'Landing Pages',
    message: 'New brand launch',
  });
  const decodedEn = decodeURIComponent(customEn);
  assert.match(decodedEn, /Name: Alex/);
  assert.match(decodedEn, /Service: Landing Pages/);
  assert.match(decodedEn, /Project: New brand launch/);
});

test('formatProjectCount handles singular and plural in PT and EN', () => {
  assert.equal(formatProjectCount(1, 'pt'), '1 projeto');
  assert.equal(formatProjectCount(10, 'pt'), '10 projetos');
  assert.equal(formatProjectCount(1, 'en'), '1 project');
  assert.equal(formatProjectCount(6, 'en'), '6 projects');
});

test('bilingual mobile scroll prompt copy exists', () => {
  assert.equal(PROFILE_COPY.pt.mobileScrollPrompt, 'desça e veja meu trabalho!');
  assert.equal(PROFILE_COPY.en.mobileScrollPrompt, 'scroll down to see my work!');
});
