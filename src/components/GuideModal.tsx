import { X } from 'lucide-react';
import { AppLang } from '../utils/i18n';

interface GuideModalProps {
  lang: AppLang;
  open: boolean;
  onClose: () => void;
}

export function GuideModal({ lang, open, onClose }: GuideModalProps) {
  if (!open) return null;
  const isTr = lang === 'tr';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-2xl bg-[#090f1d] border border-slate-700 rounded-xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-100">
              {isTr ? 'AsiSpace NASA Bilim Saha Rehberi' : 'AsiSpace NASA Science Field Guide'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isTr
                ? 'Çok Aşamalı Uzay Mühendisliği ve Yörünge Mekaniği Referansı'
                : 'Multi-Scene Space Engineering & Orbital Mechanics Reference'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3 max-h-[75vh] overflow-y-auto mission-scroll text-xs text-slate-300 leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-lg bg-[#0d1527] border border-slate-800">
              <div className="font-display font-semibold text-cyan-300 text-sm">
                {isTr ? '1. Motor İtkisi ve Yakıt Kütlesi' : '1. Engine Thrust & Propellant Mass'}
              </div>
              <p className="mt-1.5">
                {isTr ? (
                  <>
                    Hangar’daki <span className="font-mono-tabular text-amber-300 font-bold">!</span>{' '}
                    bilgi düğmelerini kullanarak gerekli kalkış itkisini (nominal 2,500 kN) ve hedef
                    gezegen yakıt kütlesini kontrol edin. Yetersiz motor atmosferden kaçamaz ve
                    çakılır; eksik yakıt derin uzayda tükenir. Fazla yakıt ise kütleyi ve gerekli
                    itkiyi artırır!
                  </>
                ) : (
                  <>
                    Use the <span className="font-mono-tabular text-amber-300 font-bold">!</span>{' '}
                    info buttons in the Hangar to check required liftoff thrust (2,500 kN nominal)
                    and target planet propellant mass. Underpowered engines fail atmospheric escape
                    and crash; short fuel runs dry in deep space. Excess fuel increases mass and
                    raises required engine thrust!
                  </>
                )}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0d1527] border border-slate-800">
              <div className="font-display font-semibold text-amber-300 text-sm">
                {isTr ? '2. Güneş Akışı ve Nükleer RTG' : '2. Solar Flux vs. Nuclear RTG'}
              </div>
              <p className="mt-1.5">
                {isTr ? (
                  <>
                    Güneş ışığı mesafenin karesiyle zayıflar: Dünya/Ay’da %100, Mars’ta %43 ve
                    Jüpiter’de yalnızca <span className="font-mono-tabular text-rose-300">%4</span>.
                    Dış gezegen ve L1 görevleri için Nükleer Stirling RTG ve Kalın zırh gerekir.
                  </>
                ) : (
                  <>
                    Sunlight weakens with distance squared: 100% at Earth/Moon, 43% at Mars, and
                    just <span className="font-mono-tabular text-rose-300">4%</span> at Jupiter.
                    Outer missions require a Nuclear Stirling RTG and Thick shielding.
                  </>
                )}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0d1527] border border-slate-800">
              <div className="font-display font-semibold text-emerald-300 text-sm">
                {isTr
                  ? '3. Yörünge, De-Orbit ve Rover Rota Planlama'
                  : '3. Orbit, De-Orbit & Rover Pathfinding'}
              </div>
              <p className="mt-1.5">
                {isTr
                  ? 'De-orbit alçalmasını hazırladığınızda iniş aracınız dikey iner, rampasını açar ve 6 tekerlekli yüzey roverını konuşlandırır. Kraterler, çukurlar ve kayalar etrafından en kısa engelsiz rotayı çizmek için gezegen yüzeyinde herhangi bir noktaya tıklayın.'
                  : 'Arm de-orbit descent and your drop-spaceship will land vertically, lower its ramp, and deploy a 6-wheeled surface rover. Click any point on the planet to compute the shortest obstacle-free path around craters, pits, and rocks.'}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0d1527] border border-slate-800">
              <div className="font-display font-semibold text-sky-300 text-sm">
                {isTr ? '4. Kontroller ve Kısayollar' : '4. Controls & Shortcuts'}
              </div>
              <ul className="mt-1.5 space-y-1">
                <li>
                  <span className="font-mono-tabular text-white">
                    {isTr ? 'Kamera Yörüngesi:' : 'Camera Orbit:'}
                  </span>{' '}
                  {isTr ? 'Döndürmek için sürükle, yakınlaşmak için kaydır.' : 'Drag to orbit, scroll to zoom.'}
                </li>
                <li>
                  <span className="font-mono-tabular text-white">
                    {isTr ? 'Yörünge Aşaması:' : 'Orbit Stage:'}
                  </span>{' '}
                  {isTr ? 'Bölge seçmek için küreye tıkla, de-orbit için ' : 'Click globe to pin site, press '}
                  <span className="font-mono-tabular text-amber-300">SPACE</span>
                  {isTr ? ' tuşuna bas.' : ' to arm de-orbit.'}
                </li>
                <li>
                  <span className="font-mono-tabular text-white">
                    {isTr ? 'Rover Yüzey Sürüşü:' : 'Rover Surface Drive:'}
                  </span>{' '}
                  {isTr ? 'Rota için zemine tıkla veya ' : 'Click terrain to navigate, or use '}
                  <span className="font-mono-tabular text-emerald-300">WASD</span>{' '}
                  {isTr ? '/ Yön Tuşlarını kullan.' : '/ Arrows.'}
                </li>
                <li>
                  <span className="font-mono-tabular text-white">
                    {isTr ? 'HUD Gizle/Göster:' : 'HUD Toggle:'}
                  </span>{' '}
                  {isTr ? 'İstediğiniz an ' : 'Press '}
                  <span className="font-mono-tabular text-white">H</span>
                  {isTr ? ' tuşuna basın.' : ' anytime.'}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white cursor-pointer"
          >
            {isTr ? "AsiSpace'e Dön" : 'Back to AsiSpace'}
          </button>
        </div>
      </div>
    </div>
  );
}
