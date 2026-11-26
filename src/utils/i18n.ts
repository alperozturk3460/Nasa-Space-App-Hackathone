import {
  CraftClassId,
  EngineId,
  FlagId,
  FuelOptionId,
  LandingSiteSpec,
  MinxssTierId,
  MissionFailureInfo,
  OrbitOutcome,
  PowerSourceId,
  ShieldTierId,
  SuitPaletteId,
  VisorColorId,
  WorldId,
  WorldSpec,
} from '../data/missionData';

export type AppLang = 'tr' | 'en';

export const WORLD_NAMES_TR: Record<WorldId, string> = {
  moon: 'Ay (Shackleton)',
  earth: 'Dünya Yörüngesi',
  mars: 'Mars (Jezero)',
  asteroid: '16 Psyche Asteroiti',
  jupiter: 'Jüpiter · Europa',
  colony: 'Proxima b (New Eden)',
  l1: 'Güneş–Dünya L1 Noktası',
};

export function getWorldName(world: WorldSpec | WorldId, isTr: boolean, fallbackEn?: string): string {
  const id = typeof world === 'string' ? world : world.id;
  if (isTr) return WORLD_NAMES_TR[id] ?? (typeof world === 'string' ? fallbackEn ?? id : world.name);
  return typeof world === 'string' ? fallbackEn ?? id : world.name;
}

export const WORLD_CATEGORY_TR: Record<WorldId, string> = {
  moon: 'AY YÜZEYİ',
  earth: 'ALÇAK DÜNYA YÖRÜNGESİ',
  mars: 'KARASAL GEZEGEN',
  asteroid: 'ASTEROİT KUŞAĞI',
  jupiter: 'DIŞ GAZ DEVİ',
  colony: 'ÖTEGEZEGEN KOLONİSİ',
  l1: 'LAGRANGE HALO YÖRÜNGESİ',
};

export function getWorldCategory(world: WorldSpec, isTr: boolean): string {
  return isTr ? WORLD_CATEGORY_TR[world.id] ?? world.category : world.category;
}

export function getWorldTripDuration(world: WorldSpec, isTr: boolean): string {
  if (!isTr) return world.tripDuration;
  return world.tripDuration
    .replace('Days (Hohmann)', 'Gün (Hohmann)')
    .replace('Days (~2.5 Yr)', 'Gün (~2.5 Yıl)')
    .replace('Days (~2.7 Yr Hohmann)', 'Gün (~2.7 Yıl Hohmann)')
    .replace('Days (L1 Transfer)', 'Gün (L1 Transfer)')
    .replace('Minutes (Ascent)', 'Dakika (Yükseliş)')
    .replace('Months (Relativistic Cruise)', 'Ay (Göreli Seyir)');
}

export function getWorldFinalSummary(world: WorldSpec, isTr: boolean): string {
  if (!isTr) return world.finalSummary;
  const map: Record<WorldId, string> = {
    moon: 'Kraterli gri Ay regoliti üzerinde kararlı keşif operasyonu aktif.',
    earth: 'Dünya’nın mavi ufku altında gözlem ve iniş operasyonu doğrulandı.',
    mars: 'Pas kırmızısı Mars sırtları ve antik delta vadileri üzerinde keşif aktif.',
    asteroid: 'Ana Kuşak’taki metalik gezegenimsi yüzeyde mikro-yerçekimi keşfi aktif.',
    jupiter: 'Dev Jüpiter’in altında Europa’nın 1.315 m/s² buz kabuğunda kalın zırhla korunan keşif aktif.',
    colony: 'Turuncu ötegezegen arazisi ve aydınlatılmış mavi koloni biyo-kubbesi üzerinde keşif aktif.',
    l1: 'L1 Gözlem Sondası Halo Yörüngesine kilitlendi; güneş X-ışını akısı izleniyor.',
  };
  return map[world.id] ?? world.finalSummary;
}

export const RADIATION_HAZARD_TR: Record<WorldSpec['radiationHazard'], string> = {
  LOW: 'DÜŞÜK',
  MODERATE: 'ORTA',
  HIGH: 'YÜKSEK',
  EXTREME: 'AŞIRI',
};

export const FLAG_LABELS: Record<FlagId, { tr: string; en: string }> = {
  tr: { tr: 'Türkiye', en: 'Turkey' },
  us: { tr: 'ABD', en: 'USA' },
};

export const VISOR_NAMES_EN: Record<VisorColorId, string> = {
  gold_solar: 'Gold Solar Shield',
  cyan_plasma: 'Plasma Cyan Visor',
  crimson_ruby: 'Crimson Quartz Shield',
  iridium_violet: 'Iridium Violet',
  obsidian_stealth: 'Obsidian Carbon',
};

export const SUIT_PALETTE_NAMES_EN: Record<SuitPaletteId, string> = {
  nasa_white: 'Artemis Classic White',
  obsidian_ops: 'Deep Space Anthracite',
  ares_orange: 'Ares Orbital Orange',
  cobalt_horizon: 'Cobalt Horizon Blue',
  titan_olive: 'Titan Basalt Olive',
};

export const CRAFT_CLASS_NAMES_TR: Record<CraftClassId, string> = {
  light: 'Hafif Keşif Aracı (Mk-I)',
  standard: 'Standart Kaşif (Titan-II)',
  heavy: 'Ağır Derin Uzay (DeepForge)',
  l1_probe: 'L1 Gözlem Sondası (SOHO/DSCOVR)',
};

export const ENGINE_NAMES_TR: Record<EngineId, string> = {
  rl10_single: 'RL10-C Kriyo Tekli',
  merlin_trio: 'Merlin-1D Üçlü Dizi',
  j2x_twin: 'J-2X İkiz Gaz-Jeneratörlü',
  rs25_quad: 'RS-25D Dörtlü SLS Çekirdeği',
  f1b_penta: 'SLS F-1B Ağır Beşli',
};

export const FUEL_NAMES_TR: Record<FuelOptionId, string> = {
  fuel_critical: 'Yörünge-Altı Kısa Tank',
  fuel_short: 'Kompakt Gümüş Rezerv',
  fuel_nominal: 'NASA Nominal Kriyo Tankı',
  fuel_excess: 'Ağır Turuncu + İkiz Yan Tanklar',
};

export const POWER_NAMES_TR: Record<PowerSourceId, string> = {
  solar_array: 'Standart Fotovoltaik Kanatlar',
  nuclear_rtg: 'MMRTG Pu-238 Radyoizotop Dizisi',
  stirling_rtg: 'Gelişmiş Stirling İzotop Jeneratörü (ASRG)',
};

export const MINXSS_TR: Record<MinxssTierId, { name: string; subtitle: string }> = {
  minxss_1: {
    name: 'MinXSS-1 Yumuşak X-Işını Sensörü',
    subtitle: 'Tek Bant Silikon Sürüklenme Dedektörü (0.5–3.0 nm)',
  },
  minxss_2: {
    name: 'MinXSS-2 Çift Bant XUV Dizisi',
    subtitle: 'Yüksek Hızlı Yumuşak X-Işını + Piko-Manyetometre (0.1–1.2 nm)',
  },
  minxss_3: {
    name: 'MinXSS-3 Yüksek Hızlı CdTe Paketi',
    subtitle: 'Kriyo CdTe X-Işını + Lyman-Alfa CME Koronagrafı (0.05–2.5 nm)',
  },
};

export const SHIELD_TR: Record<ShieldTierId, { name: string; description: string }> = {
  thin: {
    name: 'Seviye-I İnce Kapton Folyo',
    description:
      'Hafif çok katmanlı Kapton folyo (+40 kg, $15M). Ay ve LEO için yeterlidir ancak L1 X-sınıfı proton fırtınalarında ciddi SEU kesintisi yaşar (%35 dayanım).',
  },
  medium: {
    name: 'Seviye-II Bor-Polietilen Kabuk',
    description:
      'Hidrojen zengini bor-polietilen kompozit (+140 kg, $60M). İkincil nötronları ve güneş protonlarını %86 fırtına dayanımıyla soğurur.',
  },
  thick: {
    name: 'Seviye-III Dereceli-Z Tungsten Zırh',
    description:
      'Ağır Tantal-Tungsten-HDPE radyasyon zırhı (+300 kg, $110M). Aşırı X15+ Carrington sınıfı güneş patlamalarına karşı %100 koruma sağlar.',
  },
};

export function translateAdvisory(text: string, isTr: boolean): string {
  if (!isTr) return text;
  if (text.startsWith('THRUST DEFICIT:')) {
    const nums = text.match(/([\d,]+)\s*kN\s*<\s*([\d,]+)\s*kN.*TWR\s*([\d.]+)/);
    if (nums) {
      return `İTKİ YETERSİZLİĞİ: ${nums[1]} kN < ${nums[2]} kN gerekli (TWR ${nums[3]}× < 1.25×)! Roket kalkışta çakılacak.`;
    }
    return 'İTKİ YETERSİZLİĞİ: Seçilen motor kalkış için yetersiz! Roket kalkışta düşecek.';
  }
  if (text.startsWith('TSIOLKOVSKY FUEL DEFICIT:')) {
    const nums = text.match(/([\d,]+)\s*kg\s*<\s*([\d,]+)\s*kg.*\(Δv\s*([\d.]+)\s*km\/s\)/);
    if (nums) {
      return `TSIOLKOVSKY YAKIT AÇIĞI: ${nums[1]} kg < ${nums[2]} kg gerekli (Δv ${nums[3]} km/s). Araç uzayda yakıtsız kalacak!`;
    }
    return 'TSIOLKOVSKY YAKIT AÇIĞI: Yakıt yetersiz, araç derin uzayda tükenecek!';
  }
  if (text.startsWith('SOLAR PANELS DISABLED FOR L1:')) {
    return "L1 İÇİN GÜNEŞ PANELLERİ KAPALI: Şiddetli güneş proton olayları PV kanatları bozar. Alternatif Güç Kaynağı (RTG) seçin!";
  }
  if (text.startsWith('Over pad gantry mass limit by')) {
    const m = text.match(/by\s+([\d,]+)\s*kg/);
    return `Rampa kütle limiti ${m ? m[1] : ''} kg aşıldı!`;
  }
  if (text.startsWith('Over NASA mission budget by')) {
    const m = text.match(/\$([\d,]+)M/);
    return `NASA görev bütçesi $${m ? m[1] : ''}M aşıldı! MinXSS Spektrometresi, Radyasyon Kalkanı veya RTG kademesini dengeleyin.`;
  }
  if (text.startsWith('Power deficit')) {
    const m = text.match(/\(([^)]+)\)\s*at\s*([\d]+)%/);
    return `%${m ? m[2] : ''} güneş ışığında güç açığı (${m ? m[1] : ''}). Nükleer Stirling RTG'ye geçin!`;
  }
  if (text.startsWith('SHIELDING WARNING:')) {
    return "KALKAN UYARISI: İnce Kapton folyo (%35 dayanım) L1'deki X-sınıfı güneş fırtınasında ciddi sensör kesintisi riski taşır.";
  }
  if (text.startsWith('SENSOR LATENCY CAUTION:')) {
    const m = text.match(/takes\s*([\d.]+)s/);
    return `SENSÖR GECİKMESİ UYARISI: MinXSS-1 patlamayı ${m ? m[1] : '14.2'}sn'de kilitler. 6sn altı uyarı için MinXSS-2 veya MinXSS-3 seçin.`;
  }
  if (text.startsWith('L1 Probe Certified:')) {
    const m = text.match(/Flare Lock\s*([\d.]+)s\s*·\s*Shield Integrity\s*([\d]+)%\s*·\s*Budget\s*\$([\d-]+)M/);
    if (m) {
      return `L1 Sondası Onaylı: Patlama Kilidi ${m[1]}sn · Kalkan Dayanımı %${m[2]} · Kalan Bütçe $${m[3]}M`;
    }
  }
  if (text.startsWith('Certified for')) {
    const m = text.match(/Certified for\s+([^:]+):\s*([\d,]+)\s*kN\s*·\s*Isp\s*(\d+)s\s*·\s*m₀\/mf\s*([\d.]+)×\s*·\s*TWR\s*([\d.]+)×/);
    if (m) {
      return `Görev Onaylı: ${m[2]} kN · Isp ${m[3]}s · m₀/mf ${m[4]}× · TWR ${m[5]}×`;
    }
  }
  return text;
}

export function translateSolarLabel(id: string, defaultText: string, isTr: boolean): string {
  if (!isTr) return defaultText;
  const map: Record<string, string> = {
    mercury: 'Merkür',
    venus: 'Venüs',
    earth: 'Dünya Yörüngesi',
    moon: 'Ay',
    iss: 'ISS (UUİ)',
    jwst: 'JWST (L2)',
    mars: 'Mars',
    asteroid: 'Psyche / Bennu',
    jupiter: 'Jüpiter / Europa',
    saturn: 'Satürn',
    uranus: 'Uranüs',
    neptune: 'Neptün',
    colony: 'Proxima b',
  };
  return map[id] ?? defaultText;
}

export function translateLaunchStageLabel(label: string, isTr: boolean): string {
  if (!isTr) return label;
  const map: Record<string, string> = {
    'PAD LC-39A · READY FOR IGNITION': 'RAMPA LC-39A · ATEŞLEMEYE HAZIR',
    'PRE-LAUNCH PAD HOLD · CARRIER SPACESHIP': 'FIRLATMA ÖNCESİ BEKLEME · TAŞIYICI UZAY ARACI',
    'TERMINAL COUNTDOWN (T-5..0)': 'SON GERİ SAYIM (T-5..0)',
    'LIFTOFF & MAX-Q PITCHOVER': 'KALKIŞ & MAX-Q YUNUSLAMA MANEVRASI',
    'LIFTOFF STRUGGLE · INSUFFICIENT THRUST': 'KALKIŞ ZORLANMASI · YETERSİZ İTKİ',
    'BECO · SRB BOOSTER SEPARATION (45 km)': 'BECO · YAN İTİCİ (SRB) AYRILMASI (45 km)',
    'CARRIER FORWARD CRUISE TOWARD TARGET PLANET': 'HEDEF GEZEGENE DOĞRU TAŞIYICI İLERİ SEYİR',
    'IN-FLIGHT DEPLOYMENT · DROP-SPACESHIP LAUNCHING': 'UÇUŞTA KONUŞLANDIRMA · İNİŞ ARACI AYRILIYOR',
    'SHALLOW SUBORBITAL DECAY · FALLING AROUND EARTH': 'YÖRÜNGE ALTI DÜŞÜŞ · DÜNYA ÇEVRESİNDE İRTİFA KAYBI',
    'EARTH IMPACT & VEHICLE SHATTERED — MISSION FAILED': 'DÜNYAYA ÇARPMA VE ARAÇ PARÇALANDI — GÖREV BAŞARISIZ',
  };
  return map[label] ?? label;
}

export function translateManeuverLabel(label: string, isTr: boolean): string {
  if (!isTr) return label;
  const map: Record<string, string> = {
    'HLS POWERED DESCENT': 'HLS İTKİLİ ALÇALMA',
    'BELLY FLOP SKYDIVE': 'YATAY BELLY-FLOP DALIŞI',
    'FLIP & BURN MANEUVER': 'DİKLEŞME & ATEŞLEME MANEVRASI',
    'TOUCHDOWN HOVER FLARE': 'KONMA ÖNCESİ ASILI FRENLEME',
    'VERTICAL RETRO-DESCENT': 'DİKEY RETRO-ALÇALMA',
    'TERMINAL RETRO-BURN': 'SON RETRO-FRENLEME ATEŞLEMESİ',
    'VACUUM TOUCHDOWN FLARE': 'VAKUM KONMA FRENLEMESİ',
    'VERTICAL TERMINAL FLARE': 'DİKEY SON FRENLEME',
    'TOUCHDOWN CONFIRMED': 'YÜZEYE KONMA ONAYLANDI',
    'LANDED & SECURED': 'İNİŞ TAMAMLANDI & SABİTLENDİ',
  };
  return map[label] ?? label;
}

export function translateLandingSite(site: LandingSiteSpec, isTr: boolean): LandingSiteSpec {
  if (!isTr) return site;
  const map: Record<string, Partial<LandingSiteSpec>> = {
    shackleton_rim: {
      name: 'Shackleton Krater Kenarı',
      terrainType: 'Güneşli Sırt · Su Buzu Sınırı',
      scienceValue: 'Kutup Buzu ve Sürekli Güneş Işığı',
      description: 'Dikey iniş ve rover sürüşü için ideal düz, yüksek aydınlatmalı sırt.',
    },
    mare_tranquillitatis: {
      name: 'Sessizlik Denizi (Mare Tranquillitatis)',
      terrainType: 'Pürüzsüz Bazalt Düzlüğü',
      scienceValue: 'Antik Volkanik Regolit',
      description: 'Minimum kaya engeli bulunan geniş, düşük eğimli bazalt tabanı.',
    },
    tycho_central: {
      name: 'Tycho Merkez Zirvesi',
      terrainType: 'Krater Yükseltisi · Dik Teras',
      scienceValue: 'Derin Ay Kabuğu Püskürtüsü',
      description: 'Hassas hedef üstü de-orbit hizalaması gerektiren engebeli yayla.',
    },
    atlantic_drone_pad: {
      name: 'Atlantik Otonom İniş Platformu',
      terrainType: 'Otonom Okyanus İniş Güvertesi',
      scienceValue: 'Yörüngeye Yeniden Giriş ve Kurtarma',
      description: 'Dikey itkili iniş için stabilize edilmiş açık deniz kurtarma platformu.',
    },
    kennedy_coastal: {
      name: 'Cape Canaveral İniş Bölgesi 1',
      terrainType: 'Beton Kıyı Pisti',
      scienceValue: 'Hassas RTLS Geri Dönüş İnişi',
      description: 'Tam telemetri takibine sahip birincil kıyı kurtarma alanı.',
    },
    pacific_atoll: {
      name: 'Ekvatoral Atol Test Sahası',
      terrainType: 'Mercan Adası Pisti',
      scienceValue: 'Yanal Menzilli Aeroyakalama',
      description: 'Yüksek enerjili de-orbit hassasiyetini test eden uzak ekvator pisti.',
    },
    jezero_delta: {
      name: 'Jezero Krateri Deltası',
      terrainType: 'Antik Nehir Deltası Havzası',
      scienceValue: 'Biyo-İz Kil Mineralleri',
      description: 'Rover bilimi için düz tortu ovalarına sahip NASA Perseverance iniş bölgesi.',
    },
    elysium_planitia: {
      name: 'Elysium Düzlüğü (Planitia)',
      terrainType: 'Geniş Volkanik Ova',
      scienceValue: 'Sismik ve Yüzey Altı Buzu',
      description: 'Maksimum iniş güvenliği sunan son derece pürüzsüz ekvator ovası.',
    },
    valles_rim: {
      name: 'Valles Marineris Kenarı',
      terrainType: 'Kanyon Platosu Kenarı',
      scienceValue: 'Açığa Çıkmış Kabuk Katmanları',
      description: 'Daha sert alçalma rüzgarlarına sahip yüksek değerli jeolojik kanyon terası.',
    },
    nightingale_crater: {
      name: 'Nightingale Krater Tabanı',
      terrainType: 'İnce Karbonlu Regolit',
      scienceValue: 'İlkel Güneş Bulutsusu Organikleri',
      description: 'Yumuşak itici inişi için uygun korunaklı mikro-yerçekimi havzası.',
    },
    psyche_ridge: {
      name: 'Psyche Nikel-Demir Sırtı',
      terrainType: 'Metalik Çekirdek Yüzeyi',
      scienceValue: 'Gezegenimsi Metalik Çekirdek',
      description: 'Manyetik rover sabitlenmesi için ideal yoğun demir-nikel çıkıntısı.',
    },
    equatorial_boulder: {
      name: 'Ekvatoral Kaya Alanı',
      terrainType: 'Parçalanmış Moloz Yığını',
      scienceValue: 'Çarpma Breşi Çeşitliliği',
      description: 'Dikkatli mikro-yerçekimi alçalması gerektiren engebeli moloz yüzeyi.',
    },
    conamara_chaos: {
      name: 'Conamara Kaos Buz Sahanlığı',
      terrainType: 'Yeniden Donmuş Okyanus Buzu',
      scienceValue: 'Yüzey Altı Tuzlu Su Püskürmeleri',
      description: 'Dev Jüpiter’in hemen altında görece düz kriyojenik buz tabakası.',
    },
    pwyll_ejecta: {
      name: 'Pwyll Krateri Buz Ovası',
      terrainType: 'Taze Su-Buzu Örtüsü',
      scienceValue: 'Saf Yüzey Altı Buz Örneği',
      description: 'Yakın dönem çarpma kazısıyla açığa çıkmış parlak taze buz tabakası.',
    },
    thrace_lineae: {
      name: 'Thrace Macula Kırığı',
      terrainType: 'Tektonik Çift Sırt',
      scienceValue: 'Aktif Hidratlı Tuz Menfezi',
      description: 'Aşırı radyasyona ve sırt kabartısına sahip koyu kızıl tektonik yarık.',
    },
    new_eden_pad: {
      name: 'New Eden Biyo-Kubbe Pisti',
      terrainType: 'Düzleştirilmiş Karakol Alanı',
      scienceValue: 'Koloni İkmali ve Rover Bağlantısı',
      description: 'Mavi jeodezik koloni biyo-kubbesinin yanındaki temizlenmiş iniş bölgesi.',
    },
    terminator_valley: {
      name: 'Alacakaranlık Sınır Vadisi',
      terrainType: 'Bazaltik Sıvı-Su Kuşağı',
      scienceValue: 'Yaşanabilir Ilıman Bölge',
      description: 'Kavurucu gündüz ile donmuş gece arasındaki ılıman alacakaranlık kuşağı.',
    },
    flare_caldera: {
      name: 'Proxima Volkanik Kalderası',
      terrainType: 'Gelgit Esnemeli Bazalt Kenarı',
      scienceValue: 'Jeotermal Ötegezegen Çekirdeği',
      description: 'Yoğun Proxima Centauri patlamalarına maruz kalan aktif bazaltik yayla.',
    },
    l1_halo_north: {
      name: 'L1 Kuzey Halo Koridoru (SOHO)',
      terrainType: 'Ekliptik Dışı Halo Yörüngesi · Sıfır Radyo Paraziti',
      scienceValue: 'Kesintisiz 7/24 Güneş Koronası Görüş Hattı',
      description: 'Kesintisiz Dünya telemetrisi için güneş dışlama bölgesinden kaçınan 250.000 km genlikli optimal halo döngüsü.',
    },
    l1_lissajous_core: {
      name: 'L1 Yarı-Periyodik Lissajous Düğümü (DSCOVR)',
      terrainType: 'Düşük-Δv Eyer Denge Koridoru',
      scienceValue: 'Doğrudan CME Şok Dalgası & IMF Bz Örneklemesi',
      description: 'Güneş–Dünya kütleçekim eyer noktasında minimum istasyon-koruma Δv bütçesi.',
    },
    l1_sunward_apex: {
      name: 'L1 Güneşe Dönük İleri Tepe Noktası',
      terrainType: 'Yüksek Akılı Üst Akım Şok Gözlem Noktası',
      scienceValue: 'Maksimum Ön-Uyarı Süreli X-Işını & Proton Tespiti',
      description: 'En hızlı patlama uyarı süresi için L1 halo döngüsünün güneşe en yakın ucunda konumlanır.',
    },
  };
  const patch = map[site.id];
  return patch ? { ...site, ...patch } : site;
}

export function translateRisk(risk: LandingSiteSpec['risk'], isTr: boolean): string {
  if (!isTr) return risk;
  if (risk === 'LOW') return 'DÜŞÜK';
  if (risk === 'MODERATE') return 'ORTA';
  return 'YÜKSEK';
}

export function translateOrbitOutcome(
  outcome: OrbitOutcome,
  world: WorldSpec,
  isTr: boolean
): OrbitOutcome {
  if (!isTr) return outcome;
  const worldName = getWorldName(world, true);
  if (!outcome.success) {
    if (outcome.title.includes('No Atmosphere')) {
      return {
        ...outcome,
        title: 'Aerofrenleme Başarısız — Atmosfer Yok',
        explanation: `${worldName} aracınızı yavaşlatacak bir atmosfere sahip değil. Atmosferik sürükleme olmadan araç hiperbolik kaçış yörüngesine savruldu! Retro-Ateşleme veya Kütleçekim Sapanı kullanın.`,
      };
    }
    if (outcome.title.includes('Burn-Up')) {
      return {
        ...outcome,
        title: 'Atmosferik Girişte Yanma',
        explanation: `Yaklaşma açısı ${worldName} yerçekimi kuyusuna çok dik girdi ve aşırı ısınmaya yol açtı.`,
      };
    }
    if (outcome.title.includes('Too Steep')) {
      return {
        ...outcome,
        title: 'Çarpma Yörüngesi — Çok Dik',
        explanation: `Yaklaşma açısı ${worldName} yüzeyine doğru çok dik indi.`,
      };
    }
    if (outcome.title.includes('Too Shallow')) {
      return {
        ...outcome,
        title: 'Yörünge Kaçırıldı — Çok Sığ Açı',
        explanation: `Yaklaşma açısı çok sığ kaldığı için ${worldName} kütleçekimi aracı yörüngeye yakalayamadı.`,
      };
    }
    if (outcome.title.includes('Periapsis')) {
      return {
        ...outcome,
        title: 'Periapsis Ateşleme Penceresi Kaçırıldı',
        explanation:
          'Oberth Etkisi gereği yakalama ateşlemeleri en yakın geçişte (periapsis) en verimlidir. Pencere dışında ateşleme yakalamayı kaçırdı.',
      };
    }
    if (outcome.title.includes('Propellant Exhausted')) {
      return {
        ...outcome,
        title: 'Yakalama Öncesi Yakıt Tükendi',
        explanation: `Bu manevra ${outcome.requiredDeltaV.toLocaleString()} m/s Δv gerektiriyor ancak aracınızda yeterli Δv yok. ${
          world.hasAtmosphere
            ? 'Yakıt tasarrufu için Aerofrenleme deneyin'
            : 'Kütleçekim Sapanı veya Ağır LH2/LOX araç deneyin'
        }!`,
      };
    }
    return outcome;
  }

  return {
    ...outcome,
    title: `Kararlı ${worldName} Yörüngesi Sağlandı`,
    explanation: `Yakalama manevrası ${outcome.requiredDeltaV.toLocaleString()} m/s Δv ile başarıyla icra edildi (v_orb = ${
      world.orbitMetrics.orbitalVelocityKms
    } km/s). ${outcome.remainingDeltaV.toLocaleString()} m/s yedek Δv kaldı.`,
  };
}

export function translateMissionFailure(
  failure: MissionFailureInfo,
  isTr: boolean
): MissionFailureInfo {
  if (!isTr) return failure;
  if (failure.reason === 'underpowered_engine') {
    return {
      ...failure,
      title: 'MISSION FAILED',
      subtitle: 'DÜNYAYA ÇARPMA — ROKET İNİŞTE PATLADI',
      detail: failure.detail
        .replace('Selected engine produced', 'Seçilen motor')
        .replace(', below the NASA required', ' üretti; NASA gereksinimi olan')
        .replace(
          'The rocket entered a shallow suborbital arc around Earth, lost altitude, and exploded upon touching the surface.',
          'değerinin altında kaldı. Roket Dünya çevresinde sığ bir yörünge altı yaya girdi, irtifa kaybetti ve yüzeye çarpınca patladı.'
        ),
    };
  }
  return {
    ...failure,
    title: 'MISSION FAILED',
    subtitle: 'YAKIT TÜKENDİ — ARAÇ DERİN UZAYDA KAYBOLDU',
    detail: failure.detail
      .replace('Your spacecraft carried', 'Uzay aracınız')
      .replace('of cryo propellant, short of the NASA Tsiolkovsky required', 'kriyojenik yakıt taşıyordu; bu miktar NASA Tsiolkovsky gereksinimi olan')
      .replace(
        'Fuel exhausted mid-transit and the vehicle drifted off-course into deep space.',
        'değerinin altında kaldı. Yakıt transfer ortasında tükendi ve araç rotadan çıkarak derin uzayda sürüklendi.'
      ),
  };
}

export function translateRoverSystemLog(log: string, isTr: boolean): string {
  if (isTr) return log;
  if (log.startsWith('Hazır.')) return 'Standby. Start autonomous mission or click terrain.';
  if (log.startsWith('Sistem aktif. Yüzeye')) return 'System online. Click surface or start mission.';
  if (log.startsWith('Sistem aktif.')) return 'System online. Select target or start mission.';
  if (log.startsWith('Görev Başladı:')) {
    const m = log.match(/(\d+)/);
    return `Mission Started: Collecting ${m ? m[1] : ''} samples autonomously.`;
  }
  if (log.startsWith('Sistem Sıfırlandı')) return 'System Reset. Free drive active.';
  if (log.startsWith('GÖREV BAŞARIYLA TAMAMLANDI')) return 'AUTONOMOUS MISSION COMPLETE!';
  if (log.startsWith('Otonom Rota:')) {
    return log.replace('Otonom Rota:', 'Autonomous Route:');
  }
  if (log.startsWith('Menzilde (13 m)')) return 'No rock specimen within 13 m ChemCam range.';
  if (log.startsWith('Rota Onaylandı: ')) {
    return log
      .replace('Rota Onaylandı: ', 'Route Confirmed: En route to ')
      .replace(' hedefine ilerleniyor...', '...');
  }
  if (log.startsWith('Rota Onaylandı.')) return 'Route Confirmed. Proceeding.';
  if (log.startsWith('Örnek Analiz Ediliyor:')) {
    return log.replace('Örnek Analiz Ediliyor:', 'Scanning Sample:');
  }
  if (log.startsWith('Örnek Toplandı!')) {
    return log
      .replace('Örnek Toplandı!', 'Sample Collected!')
      .replace(' analizi tamamlandı.', ' analysis complete.');
  }
  if (log.startsWith('Hedefe Ulaşıldı')) return 'Destination Reached.';
  if (log.startsWith('Görev İptal Edildi')) return 'Mission Cancelled. Manual Control.';
  if (log.startsWith('DURUM: GÜÇ TÜKENDİ!')) {
    return 'STATUS: POWER DEPLETED! MMRTG nuclear source recharging...';
  }
  return log;
}

export function translateObstacleNotice(notice: string | null, isTr: boolean): string | null {
  if (!notice || !isTr) return notice;
  if (notice === 'No rock specimen within 13 m ChemCam range') {
    return '13 m ChemCam menzilinde kaya örneği yok';
  }
  if (notice.startsWith('Driving to ') && notice.endsWith(' for ChemCam Scan...')) {
    const target = notice.slice('Driving to '.length, -' for ChemCam Scan...'.length);
    return `ChemCam Taraması için ${target} hedefine sürülüyor...`;
  }
  if (notice.startsWith('Sample Logged: ')) {
    return notice.replace('Sample Logged: ', 'Örnek Kaydedildi: ');
  }
  if (notice === 'Destination Reached') return 'Hedefe Ulaşıldı';
  return notice;
}

export function translateSpectrometerSummary(summary: string, isTr: boolean): string {
  if (isTr) return summary;
  if (summary === 'Tarama bekleniyor...') return 'Awaiting laser scan...';
  if (summary === 'Analiz bekleniyor...') return 'Awaiting analysis...';
  return summary;
}
