import { MissionScenarioId, WORLDS, WorldId } from '../data/missionData';
import { AppLang } from './i18n';

const LANG_STORAGE_KEY = 'asispace_lang';

const VALID_WORLDS = new Set<WorldId>(Object.keys(WORLDS) as WorldId[]);

function isAppLang(value: string | null): value is AppLang {
  return value === 'tr' || value === 'en';
}

export function detectInitialLanguage(): AppLang {
  if (typeof window === 'undefined') return 'en';

  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang')?.toLowerCase() ?? null;
    if (isAppLang(urlLang)) {
      return urlLang;
    }

    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isAppLang(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage/URL access failures in restricted browsing contexts
  }

  try {
    const candidates =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    const primary = (candidates[0] || '').toLowerCase();
    return primary.startsWith('tr') ? 'tr' : 'en';
  } catch {
    return 'en';
  }
}

export function persistLanguagePreference(lang: AppLang): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export interface InitialMissionQuery {
  scenarioId: MissionScenarioId;
  targetWorldId: WorldId;
}

export function parseInitialMissionParams(): InitialMissionQuery {
  if (typeof window === 'undefined') {
    return { scenarioId: 'planetary_pioneer', targetWorldId: 'moon' };
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const rawScenario = params.get('scenario');
    const rawWorld = params.get('world') as WorldId | null;

    if (rawScenario === 'solar_storm_l1' || rawWorld === 'l1') {
      return { scenarioId: 'solar_storm_l1', targetWorldId: 'l1' };
    }

    if (rawWorld && VALID_WORLDS.has(rawWorld)) {
      return { scenarioId: 'planetary_pioneer', targetWorldId: rawWorld };
    }
  } catch {
    // Ignore malformed query strings
  }

  return { scenarioId: 'planetary_pioneer', targetWorldId: 'moon' };
}

export function buildShareUrl(options: {
  includeMission: boolean;
  lang: AppLang;
  scenarioId: MissionScenarioId;
  targetWorldId: WorldId;
}): string {
  if (typeof window === 'undefined') return '';
  const base = `${window.location.origin}${window.location.pathname}`;
  if (!options.includeMission) {
    return base;
  }

  const params = new URLSearchParams();
  params.set('lang', options.lang);
  params.set('scenario', options.scenarioId);
  if (options.scenarioId !== 'solar_storm_l1') {
    params.set('world', options.targetWorldId);
  }
  return `${base}?${params.toString()}`;
}

function setMetaContent(selector: string, value: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', value);
  }
}

export function syncDocumentSeo(lang: AppLang): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const isTr = lang === 'tr';
  const title = isTr
    ? 'AsiSpace — 3B Uzay Görevi ve Yörünge Simülasyonu'
    : 'AsiSpace — 3D Space Mission & Orbital Simulation';
  const description = isTr
    ? 'AsiSpace ile uzay aracı tasarla, roket fırlat, Hohmann transferi hesapla, Ay ve Mars yüzeylerini 3B keşfet.'
    : 'Design spacecraft, launch rockets, simulate Hohmann transfers, and explore Moon & Mars with AsiSpace 3D space mission control.';

  document.documentElement.lang = lang;
  document.title = title;

  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);

  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
  const ogImageUrl = `${window.location.origin}/og-cover.jpg`;

  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:image"]', ogImageUrl);
  setMetaContent('meta[name="twitter:image"]', ogImageUrl);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }
}
