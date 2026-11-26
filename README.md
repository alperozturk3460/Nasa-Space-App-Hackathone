# AsiSpace — 3B Uzay Görevi ve Yörünge Simülasyonu

AsiSpace tamamen tarayıcı içinde çalışan (istemci tarafı React + Three.js + Draco WebAssembly) etkileşimli bir 3B uzay görevi simülasyonudur. Herhangi bir arka uç sunucusu, veritabanı veya gizli API anahtarı gerektirmez; AI Studio'ya bağlı kalmadan **Vercel** veya **Netlify** üzerinde ücretsiz, kalıcı tek bir web bağlantısıyla yayınlanabilir.

---

## AI Studio'dan Bağımsız Tek Linkle Web Yayını (GitHub + Vercel / Netlify)

Proje kökünde hazır `vercel.json`, `netlify.toml` ve `.nvmrc` yapılandırmaları bulunur. GitHub deponuza gönderdiğiniz her güncelleme canlı web sitenizi otomatik olarak yeniler.

### 1. Adım: Projeyi GitHub Deposuna Aktarın
- AI Studio üst menüsünden **GitHub'a Aktar (Push / Export to GitHub)** seçeneğini kullanarak yeni bir GitHub deposu oluşturun *(veya projeyi ZIP olarak indirip yeni bir GitHub deposuna yükleyin)*.
- Tüm 3B modeller ve dokular GitHub dosya limitlerinin altındadır; ek ayar gerekmez.

### 2. Adım: Ücretsiz Canlı Link Alın (Vercel veya Netlify)

#### Seçenek A — Vercel (Önerilen)
1. [vercel.com/new](https://vercel.com/new) adresine gidin ve **Continue with GitHub** ile giriş yapın.
2. Oluşturduğunuz AsiSpace GitHub deposunun yanındaki **Import** butonuna tıklayın.
3. Hiçbir ayar değiştirmenize gerek yoktur (`vercel.json` otomatik okunur):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Deploy** butonuna basın. Yaklaşık 1 dakika içinde herkesin tıklayıp açabileceği kalıcı bağlantınız hazır olur (ör. `https://asispace.vercel.app`).

#### Seçenek B — Netlify
1. [app.netlify.com/start](https://app.netlify.com/start) adresine gidin ve **GitHub** ile bağlanın.
2. AsiSpace deponuzu seçin (`netlify.toml` otomatik okunur: `npm run build` → `dist`, Node 22).
3. **Deploy site** butonuna basın. Kısa süre içinde `https://asispace.netlify.app` biçiminde kalıcı web linkiniz oluşur.

### 3. Adım: Otomatik Sosyal Önizleme ve Özel Alan Adı
- **WhatsApp / X / LinkedIn Önizleme Kartları**: Derleme sırasında Vercel (`VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`) ve Netlify (`URL` / `DEPLOY_PRIME_URL`) alan adları otomatik algılanır; `og:image`, `og:url` ve `canonical` etiketleri canlı adresinize göre doldurulur.
- **Özel Alan Adı (İsteğe Bağlı)**: Vercel veya Netlify proje ayarlarından kendi alan adınızı (`asispace.com` gibi) ekleyebilirsiniz. İsterseniz özel alan adınız için ortam değişkeni olarak `SITE_URL=https://alanadiniz.com` tanımlayabilirsiniz.

---

## Yerel Geliştirme

```bash
npm install
npm run dev
```

Üretim derlemesi ve tip kontrolü için:

```bash
npm run lint
npm run build
```
