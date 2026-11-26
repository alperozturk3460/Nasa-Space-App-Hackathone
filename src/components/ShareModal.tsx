import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Rocket,
  Share2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MissionScenarioId, WORLDS, WorldId } from '../data/missionData';
import { AppLang, getWorldName } from '../utils/i18n';
import { buildShareUrl } from '../utils/webShare';

interface ShareModalProps {
  open: boolean;
  lang: AppLang;
  scenarioId: MissionScenarioId;
  targetWorldId: WorldId;
  onClose: () => void;
}

type ShareModalTab = 'share' | 'deploy';

export function ShareModal({
  open,
  lang,
  scenarioId,
  targetWorldId,
  onClose,
}: ShareModalProps) {
  const isTr = lang === 'tr';
  const [activeTab, setActiveTab] = useState<ShareModalTab>('share');
  const [includeMission, setIncludeMission] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'url' | 'build' | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const world = WORLDS[scenarioId === 'solar_storm_l1' ? 'l1' : targetWorldId];
  const worldName = getWorldName(world, isTr);

  const shareUrl = useMemo(
    () =>
      buildShareUrl({
        includeMission,
        lang,
        scenarioId,
        targetWorldId,
      }),
    [includeMission, lang, scenarioId, targetWorldId]
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!copiedKey) return;
    const timer = window.setTimeout(() => setCopiedKey(null), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedKey]);

  if (!open) return null;

  const shareTitle = isTr
    ? 'AsiSpace — 3B Uzay Görevi ve Yörünge Simülasyonu'
    : 'AsiSpace — 3D Space Mission & Orbital Simulation';
  const shareDescription = isTr
    ? 'Tarayıcıdan doğrudan açılan 3B uzay aracı tasarımı, roket fırlatma ve Ay/Mars keşif simülasyonu.'
    : 'Browser-ready 3D spacecraft engineering, rocket launch, and Moon/Mars exploration simulation.';

  const copyText = async (text: string, key: 'url' | 'build') => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
    }
  };

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: shareTitle,
        text: shareDescription,
        url: shareUrl,
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${shareTitle} — ${shareUrl}`)}`;
  const buildSpecText = 'npm run build  ->  dist';

  const deploySteps = isTr
    ? [
        {
          num: '01',
          title: "Projeyi GitHub'a Aktar",
          detail:
            "Projeyi GitHub deponuza gönderin. vercel.json, netlify.toml ve .nvmrc dosyaları sıfır ayar için hazırlandı.",
        },
        {
          num: '02',
          title: 'Vercel veya Netlify ile Bağla',
          detail:
            'GitHub deponuzu Vercel veya Netlify hesabınızdan seçip Deploy butonuna basın; API anahtarı veya sunucu gerekmez.',
        },
        {
          num: '03',
          title: 'Kalıcı Tek Linkini Paylaş',
          detail:
            'Oluşan *.vercel.app veya *.netlify.app linki AI Studio olmadan doğrudan açılır; WhatsApp önizleme kartı yeni adresinize otomatik uyarlanır.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Push Project to GitHub',
          detail:
            'Export or push this repository to GitHub. Ready-made vercel.json, netlify.toml, and .nvmrc files are already included.',
        },
        {
          num: '02',
          title: 'Connect Vercel or Netlify',
          detail:
            'Import your GitHub repository in Vercel or Netlify and click Deploy. No backend server or API keys are required.',
        },
        {
          num: '03',
          title: 'Share Your Permanent Link',
          detail:
            'Your live *.vercel.app or *.netlify.app URL opens directly without AI Studio, with automatic OpenGraph and WhatsApp preview cards.',
        },
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="asispace-share-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-[#070b14] border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-800">
          <div className="min-w-0">
            <h2
              id="asispace-share-title"
              className="font-display text-lg font-bold text-slate-100"
            >
              {activeTab === 'share'
                ? isTr
                  ? 'Web Bağlantısını Paylaş'
                  : 'Share Web Link'
                : isTr
                ? 'AI Studio Olmadan Yayınla'
                : 'Publish Without AI Studio'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 flex flex-wrap items-center gap-1.5">
              <span>{isTr ? 'Herkese açık web erişimi' : 'Public web access'}</span>
              <span aria-hidden="true">·</span>
              <span>{isTr ? 'Giriş gerektirmez' : 'No sign-in required'}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isTr ? 'Paylaşım penceresini kapat' : 'Close share dialog'}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-800 bg-[#0b1222] text-slate-400 hover:text-white hover:border-slate-700 transition-colors duration-150 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="px-5 pt-4">
          <div
            role="tablist"
            aria-label={isTr ? 'Paylaşım ve Yayınlama Sekmeleri' : 'Share and Publish Tabs'}
            className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#0b1222] border border-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'share'}
              onClick={() => setActiveTab('share')}
              className={`min-h-[40px] px-3 py-2 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                activeTab === 'share'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isTr ? 'Bağlantıyı Paylaş' : 'Share Link'}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'deploy'}
              onClick={() => setActiveTab('deploy')}
              className={`min-h-[40px] px-3 py-2 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                activeTab === 'deploy'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Rocket className="w-3.5 h-3.5 shrink-0" />
              <span>{isTr ? 'Bağımsız Yayınla' : 'Publish Standalone'}</span>
            </button>
          </div>
        </div>

        {activeTab === 'share' ? (
          <div className="p-5 space-y-4">
            {/* Social & WhatsApp Link Preview Card */}
            <div className="rounded-lg border border-slate-800 bg-[#0b1222] overflow-hidden">
              <div className="relative aspect-video w-full bg-[#050811] overflow-hidden">
                {!imageFailed ? (
                  <img
                    src="/og-cover.jpg"
                    alt={
                      isTr
                        ? 'AsiSpace Dünya ve Mars yörünge görev önizlemesi'
                        : 'AsiSpace orbital mission preview between Earth and Mars'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#070b14] via-[#0b162c] to-[#1a0b16] text-slate-300">
                    <Globe className="w-8 h-8 text-cyan-400" />
                    <span className="font-display text-sm font-bold tracking-wide">AsiSpace</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <div className="text-[11px] font-mono-tabular text-cyan-300">
                    {isTr ? 'WhatsApp ve Sosyal Önizleme' : 'Social & WhatsApp Preview'}
                  </div>
                  <div className="font-display text-sm font-bold text-white leading-snug mt-0.5">
                    {shareTitle}
                  </div>
                </div>
              </div>
              <div className="px-3.5 py-2.5 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
                {shareDescription}
              </div>
            </div>

            {/* Optional Mission State Toggle */}
            <label className="flex items-center justify-between gap-3 py-1 cursor-pointer select-none">
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-200">
                  {isTr
                    ? 'Seçili hedef ve dili linke ekle'
                    : 'Include active destination & language'}
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  {worldName} · {isTr ? 'Türkçe' : 'English'}
                </div>
              </div>
              <input
                type="checkbox"
                checked={includeMission}
                onChange={(e) => setIncludeMission(e.target.checked)}
                className="w-4 h-4 accent-cyan-400 rounded cursor-pointer shrink-0"
              />
            </label>

            {/* Copyable Link Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                onFocus={(e) => e.currentTarget.select()}
                aria-label={isTr ? 'Paylaşılabilir web bağlantısı' : 'Shareable web link'}
                className="flex-1 min-w-0 min-h-[40px] rounded-lg bg-[#050811] border border-slate-800 px-3 text-xs font-mono-tabular text-slate-200 focus:outline-none focus:border-cyan-500 select-all"
              />
              <button
                type="button"
                onClick={() => copyText(shareUrl, 'url')}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  copiedKey === 'url'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                }`}
              >
                {copiedKey === 'url' ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>
                  {copiedKey === 'url'
                    ? isTr
                      ? 'Kopyalandı'
                      : 'Copied'
                    : isTr
                    ? 'Linki Kopyala'
                    : 'Copy Link'}
                </span>
              </button>
            </div>

            {/* Direct Web Share Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-800 bg-[#0b1222] hover:border-emerald-500/60 hover:text-emerald-200 text-xs font-medium text-slate-200 flex items-center gap-2 transition-colors duration-150 whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isTr ? 'WhatsApp ile Paylaş' : 'Share via WhatsApp'}</span>
              </a>

              {canNativeShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-800 bg-[#0b1222] hover:border-cyan-500/60 hover:text-cyan-200 text-xs font-medium text-slate-200 flex items-center gap-2 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isTr ? 'Cihazda Paylaş' : 'System Share'}</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'AsiSpace tamamen tarayıcı içinde çalışır. GitHub deponuzu Vercel veya Netlify hesabınıza bağlayarak AI Studio olmadan kendi kalıcı web adresinizi ücretsiz alabilirsiniz.'
                : 'AsiSpace runs entirely in the browser. Connect your GitHub repository to Vercel or Netlify for a free permanent standalone URL without AI Studio.'}
            </p>

            {/* 3-Step Standalone Publishing Guide */}
            <ol className="divide-y divide-slate-800 border-y border-slate-800">
              {deploySteps.map((step) => (
                <li key={step.num} className="py-3 flex items-start gap-3">
                  <span className="font-mono-tabular text-xs font-semibold text-cyan-400 pt-0.5 shrink-0">
                    {step.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-100">{step.title}</div>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Build Output Summary */}
            <div className="flex items-center justify-between gap-2 rounded-lg bg-[#050811] border border-slate-800 px-3 py-2">
              <div className="min-w-0">
                <div className="text-[11px] text-slate-400">
                  {isTr ? 'Otomatik Derleme Ayarı' : 'Automatic Build Config'}
                </div>
                <div className="text-xs font-mono-tabular text-slate-200 truncate">
                  {buildSpecText}
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText('npm run build', 'build')}
                className="min-h-[40px] px-3 py-1.5 rounded-md border border-slate-800 bg-[#0b1222] hover:border-cyan-500/60 text-xs font-medium text-slate-200 flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKey === 'build' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-cyan-400" />
                )}
                <span>
                  {copiedKey === 'build'
                    ? isTr
                      ? 'Kopyalandı'
                      : 'Copied'
                    : isTr
                    ? 'Komutu Kopyala'
                    : 'Copy Command'}
                </span>
              </button>
            </div>

            {/* Direct Platform Launch Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <a
                href="https://vercel.com/new"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap"
              >
                <span>{isTr ? 'Vercel ile Yayınla' : 'Deploy on Vercel'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://app.netlify.com/start"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-700 bg-[#0b1222] hover:border-cyan-500/60 hover:text-cyan-200 text-slate-100 text-xs font-semibold flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap"
              >
                <span>{isTr ? 'Netlify ile Yayınla' : 'Deploy on Netlify'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
