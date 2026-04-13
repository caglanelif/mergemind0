# mergeMind - Detayli Gorev Listesi

## Proje Bilgileri

| Bilgi | Deger |
|-------|-------|
| Proje Adi | mergeMind |
| Proje Yolu | `c:\Yeni klasor\mergeMind` |
| Teknoloji | Vite + React 19 + Framer Motion + CSS Modules + Prism.js |
| Font | JetBrains Mono (Google Fonts) |
| Tema | Dark mode only |
| Dil | Turkce |
| Hedef Tarayici | Chrome |
| Backend | Yok (%100 client-side) |
| Deploy | Statik hosting (Docker/Kubernetes gereksiz) |

## Renk Paleti

```
Ana Vurgu:      #E66414  (turuncu)
Acik Turuncu:   #FF924D  (hover/secondary)
Acik Mavi:      #9AD3DA  (bilgi/secondary UI)
Turkuaz:        #00A8A8  (basari/linkler)
Koyu Petrol:    #03444A  (arka plan/sidebar)
En Koyu:        #021E22  (body bg)
Koyu Yuzey:     #052F35  (kart bg)
Border:         #0A5A63  (kenarliklar)
Acik Metin:     #F0F7F8  (birincil metin)
Soluk Metin:    #9AD3DA  (ikincil metin)
```

## Logo

Dosya: `public/logo.png`
Aciklama: Turuncu ve turkuaz noktalardan olusan "M" harfi formunda bir dal/merge gorseli.

## Komut Listesi (13 Adet)

| # | Komut | Kategori | Animasyon Turu |
|---|-------|----------|----------------|
| 1 | git init | Baslatma | Bos klasorde .git olusma |
| 2 | git add | Staging | Working dir -> staging |
| 3 | git commit | Kayit | Staging -> commit node |
| 4 | git push | Paylasim | Local -> remote transfer |
| 5 | git pull | Paylasim | Remote -> local transfer |
| 6 | git clone | Paylasim | Repo kopyalama |
| 7 | git branch | Dallanma | Yeni dal cizgisi |
| 8 | git merge | Dallanma | Dallarin birlesmesi |
| 9 | git status | Bilgi | Renkli durum etiketleri |
| 10 | git log | Bilgi | Commit zinciri |
| 11 | git diff | Bilgi | Yan yana karsilastirma |
| 12 | git stash | Gecici | Dosyalar -> stash kutusu |
| 13 | git checkout | Navigasyon | HEAD pointer hareketi |

---

# ASAMA 1: Proje Iskeleti ve Konfigurasyon

**Git commit:** `chore: initialize vite react project with dependencies`

## 1.1 Vite Projesi Olusturma
- [ ] `npm create vite@latest` komutunun `--help` ciktisini kontrol et
- [ ] `npm create vite@latest ./ -- --template react` ile projeyi olustur
- [ ] `npm install` ile temel bagimliliklari kur
- [ ] `npm run dev` ile projenin hatasiz calistigini dogrula

## 1.2 Ek Bagimliliklarin Kurulumu
- [ ] `npm install react-router-dom` -- sayfa yonetimi
- [ ] `npm install framer-motion` -- animasyon kutuphanesi
- [ ] `npm install prismjs` -- syntax highlighting

## 1.3 Scaffold Temizligi
- [ ] `src/App.css` dosyasini sil
- [ ] `src/assets/` klasorunu sil (varsayilan react.svg)
- [ ] `src/App.jsx` icerigini temizle (sadece bos bir div birak)
- [ ] `src/index.css` icerigini temizle (sonraki asamada yazilacak)

## 1.4 Vite Konfigurasyon Dosyasi
- [ ] `vite.config.js` duzenleme -- path alias tanimlari:
  ```js
  resolve: {
    alias: {
      '@shared': '/src/shared',
      '@widgets': '/src/widgets',
      '@features': '/src/features',
      '@pages': '/src/pages',
      '@entities': '/src/entities',
      '@context': '/src/context',
      '@app': '/src/app',
    }
  }
  ```

## 1.5 Proje Klasor Yapisi Olusturma
- [ ] `src/app/` klasoru
- [ ] `src/shared/` klasoru
- [ ] `src/shared/styles/` klasoru
- [ ] `src/shared/ui/` klasoru
- [ ] `src/shared/layouts/` klasoru
- [ ] `src/shared/hooks/` klasoru
- [ ] `src/shared/utils/` klasoru
- [ ] `src/widgets/` klasoru
- [ ] `src/widgets/Navbar/` klasoru
- [ ] `src/widgets/Sidebar/` klasoru
- [ ] `src/widgets/Playground/` klasoru
- [ ] `src/widgets/SyntaxPanel/` klasoru
- [ ] `src/widgets/ExplanationPanel/` klasoru
- [ ] `src/widgets/Footer/` klasoru
- [ ] `src/features/` klasoru
- [ ] `src/features/git-init/` klasoru
- [ ] `src/features/git-add/` klasoru
- [ ] `src/features/git-commit/` klasoru
- [ ] `src/features/git-push/` klasoru
- [ ] `src/features/git-pull/` klasoru
- [ ] `src/features/git-clone/` klasoru
- [ ] `src/features/git-branch/` klasoru
- [ ] `src/features/git-merge/` klasoru
- [ ] `src/features/git-status/` klasoru
- [ ] `src/features/git-log/` klasoru
- [ ] `src/features/git-diff/` klasoru
- [ ] `src/features/git-stash/` klasoru
- [ ] `src/features/git-checkout/` klasoru
- [ ] `src/entities/` klasoru
- [ ] `src/entities/File/` klasoru
- [ ] `src/entities/Commit/` klasoru
- [ ] `src/entities/Branch/` klasoru
- [ ] `src/entities/Repository/` klasoru
- [ ] `src/context/` klasoru
- [ ] `src/pages/HomePage/` klasoru
- [ ] `src/pages/LearnPage/` klasoru

## 1.6 Logo ve Statik Dosyalar
- [ ] `public/logo.png` dosyasinin yerinde oldugundan emin ol
- [ ] `public/favicon.svg` icin placeholder olustur (sonra logo'dan turetilecek)

## 1.7 Proje Dokumantasyonu
- [ ] `README.md` guncelle:
  - Proje adi ve aciklamasi (Turkce)
  - Teknoloji stack listesi
  - Kurulum adimlari (`npm install`, `npm run dev`)
  - Klasor yapisi aciklamasi
  - Licence bilgisi

## 1.8 Git Konfigurasyon
- [ ] `.gitignore` dosyasini kontrol et (node_modules, dist, .env, .DS_Store)
- [ ] `git init` (eger henuz yapilmadiysa)
- [ ] Ilk commit

### Kabul Kriterleri
- `npm run dev` hatasiz calisir
- `http://localhost:5173` adresinde bos sayfa gorunur
- Tum klasor yapisi olusturulmus
- Path alias'lar `vite.config.js`'de tanimli
- `package.json`'da 3 ek bagimlilik (`react-router-dom`, `framer-motion`, `prismjs`) mevcut

---

# ASAMA 2: Design System - Global Stiller ve Tokenlar

**Git commit:** `style: add design tokens, JetBrains Mono font, and global reset`

## 2.1 CSS Reset ve Global Stiller
- [ ] `src/index.css` dosyasini yaz:
  - Import satirlari (variables.css, typography.css, animations.css)
  - `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }`
  - `html { font-size: 16px; scroll-behavior: smooth; }`
  - `body` -- arka plan rengi `var(--color-darker)`, metin rengi `var(--color-text-primary)`, font-family `var(--font-primary)`
  - `a` -- renk `var(--color-accent)`, text-decoration none
  - `button` -- cursor pointer, font-family inherit
  - `img` -- max-width 100%, display block
  - `ul, ol` -- list-style none
  - `::selection` -- arka plan rengi `var(--color-primary)`, metin rengi beyaz
  - Scrollbar stillendirme (webkit): koyu tema uyumlu, ince scrollbar

## 2.2 CSS Custom Properties (Design Tokens)
- [ ] `src/shared/styles/variables.css` dosyasini yaz:
  ```
  :root icerigi:

  /* Renkler - Ana Palet */
  --color-primary: #E66414
  --color-primary-light: #FF924D
  --color-secondary: #9AD3DA
  --color-accent: #00A8A8
  --color-dark: #03444A

  /* Renkler - Turetilmis Tonlar */
  --color-darker: #021E22
  --color-surface: #052F35
  --color-surface-light: #073E46
  --color-border: #0A5A63
  --color-border-light: #0D6E79

  /* Metin Renkleri */
  --color-text-primary: #F0F7F8
  --color-text-secondary: #9AD3DA
  --color-text-muted: #5A8A90
  --color-text-inverse: #021E22

  /* Durum Renkleri */
  --color-success: #00A8A8
  --color-warning: #FF924D
  --color-error: #E66414
  --color-info: #9AD3DA

  /* Dosya Durum Renkleri (Git) */
  --color-modified: #FF924D
  --color-staged: #00A8A8
  --color-untracked: #9AD3DA
  --color-deleted: #E66414
  --color-conflict: #E66414

  /* Spacing */
  --space-xs: 4px
  --space-sm: 8px
  --space-md: 16px
  --space-lg: 24px
  --space-xl: 32px
  --space-2xl: 48px
  --space-3xl: 64px

  /* Border Radius */
  --radius-sm: 4px
  --radius-md: 8px
  --radius-lg: 12px
  --radius-xl: 16px
  --radius-full: 9999px

  /* Shadow */
  --shadow-sm: 0 1px 2px rgba(2, 30, 34, 0.3)
  --shadow-md: 0 4px 8px rgba(2, 30, 34, 0.4)
  --shadow-lg: 0 8px 24px rgba(2, 30, 34, 0.5)
  --shadow-xl: 0 16px 48px rgba(2, 30, 34, 0.6)

  /* Z-Index */
  --z-dropdown: 100
  --z-sticky: 200
  --z-navbar: 300
  --z-sidebar: 400
  --z-modal: 500
  --z-tooltip: 600

  /* Gecis Sureleri */
  --transition-fast: 150ms ease
  --transition-normal: 250ms ease
  --transition-slow: 400ms ease

  /* Layout */
  --navbar-height: 64px
  --sidebar-width: 260px
  --content-max-width: 1400px
  --monitor-min-height: 300px
  ```

## 2.3 Tipografi
- [ ] `src/shared/styles/typography.css` dosyasini yaz:
  - Google Fonts import: `@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');`
  - `--font-primary: 'JetBrains Mono', monospace` tanimlamasi
  - Baslik stilleri (h1-h6): boyutlar, agirliklar, satir yukseklikleri
    - h1: 2.5rem, weight 700
    - h2: 2rem, weight 600
    - h3: 1.5rem, weight 600
    - h4: 1.25rem, weight 500
    - h5: 1rem, weight 500
    - h6: 0.875rem, weight 500
  - Paragraf: 1rem, line-height 1.7
  - Small text: 0.875rem
  - Code inline: arka plan `var(--color-surface)`, padding 2px 6px, border-radius sm

## 2.4 Animasyon Keyframe Tanimlari
- [ ] `src/shared/styles/animations.css` dosyasini yaz:
  ```
  @keyframes fadeIn       -- opacity 0 -> 1
  @keyframes fadeOut      -- opacity 1 -> 0
  @keyframes slideUp      -- translateY(20px) opacity(0) -> translateY(0) opacity(1)
  @keyframes slideDown    -- translateY(-20px) opacity(0) -> translateY(0) opacity(1)
  @keyframes slideInLeft  -- translateX(-20px) opacity(0) -> translateX(0) opacity(1)
  @keyframes slideInRight -- translateX(20px) opacity(0) -> translateX(0) opacity(1)
  @keyframes scaleIn      -- scale(0.95) opacity(0) -> scale(1) opacity(1)
  @keyframes pulse        -- opacity 1 -> 0.7 -> 1
  @keyframes spin         -- rotate(0deg) -> rotate(360deg)
  ```

### Kabul Kriterleri
- Sayfa koyu arka planla (`#021E22`) render ediliyor
- JetBrains Mono fontu yukleniyor ve uygulanmis
- Chrome DevTools'ta tum CSS custom properties gorunuyor
- Scrollbar koyu tema uyumlu gorunuyor
- `::selection` turuncu arka planla calisiyor

---

# ASAMA 3: Routing ve Layout Iskeleti

**Git commit:** `feat: add routing and layout components`

## 3.1 React Router Tanimlari
- [ ] `src/app/router.jsx` dosyasini yaz:
  - `createBrowserRouter` kullan
  - Route tanimlari:
    - `/` -- MainLayout icinde HomePage
    - `/learn` -- LearnLayout icinde LearnPage (varsayilan komut: git-init)
    - `/learn/:commandId` -- LearnLayout icinde LearnPage (secilen komut)
    - `*` -- 404 sayfasi (basit bir "Sayfa bulunamadi" mesaji)

## 3.2 Provider Sarmalayici
- [ ] `src/app/providers.jsx` dosyasini yaz:
  - Ileride eklenecek context provider'lari saran wrapper component
  - Simdilik sadece children'i render etsin
  - Yapisi: `function Providers({ children }) { return <>{children}</>; }`

## 3.3 Ana Giris Dosyalari
- [ ] `src/main.jsx` guncelle:
  - React 19 `createRoot` kullan
  - `StrictMode` sarmala
  - `index.css` import et
  - `App` componentini render et
- [ ] `src/App.jsx` guncelle:
  - `RouterProvider` ile router'i mount et
  - `Providers` ile sar

## 3.4 Ana Sayfa Layout
- [ ] `src/shared/layouts/MainLayout.jsx`:
  - Yapisi: `<header>` (Navbar alani) + `<main>` (icerik) + `<footer>` (Footer alani)
  - React Router `<Outlet />` ile cocuk sayfa render
  - Tam ekran yukseklik: `min-height: 100vh`
- [ ] `src/shared/layouts/MainLayout.module.css`:
  - `.layout` -- display flex, flex-direction column, min-height 100vh
  - `.main` -- flex 1, icerik alani

## 3.5 Ogrenme Sayfasi Layout
- [ ] `src/shared/layouts/LearnLayout.jsx`:
  - Yapisi: `<header>` (Navbar) + `<div class="content">` (`<aside>` Sidebar + `<main>` Icerik) + `<footer>`
  - Sidebar + icerik alani CSS Grid veya Flexbox ile yan yana
- [ ] `src/shared/layouts/LearnLayout.module.css`:
  - `.layout` -- display flex, flex-direction column, min-height 100vh
  - `.content` -- display grid, grid-template-columns: var(--sidebar-width) 1fr
  - `.aside` -- sidebar alani, arka plan `var(--color-dark)`, sabit genislik
  - `.main` -- icerik alani, overflow-y auto, padding
  - Responsive: 768px altinda sidebar gizle, hamburger menu goster

## 3.6 Sayfa Componentleri (Placeholder)
- [ ] `src/pages/HomePage/HomePage.jsx`:
  - Basit bir placeholder: baslik "mergeMind" + alt baslik "Git Ogrenme Platformu"
  - "Ogrenmeye Basla" butonu (link olarak `/learn` adresine yonlendir)
- [ ] `src/pages/HomePage/HomePage.module.css`:
  - Placeholder stilleri
- [ ] `src/pages/LearnPage/LearnPage.jsx`:
  - URL'den `commandId` parametresini oku (`useParams`)
  - Placeholder: "Secilen komut: {commandId}" metni
- [ ] `src/pages/LearnPage/LearnPage.module.css`:
  - Placeholder stilleri

### Kabul Kriterleri
- `http://localhost:5173/` adresinde ana sayfa gorunuyor
- `http://localhost:5173/learn` adresinde ogrenme sayfasi layout'u gorunuyor
- `http://localhost:5173/learn/git-add` adresinde URL parametresi okunuyor
- Olmayan bir adres girildiginde 404 mesaji gorunuyor
- Layout'lar dogru grid/flex yapiyla render ediliyor
- Sidebar alani ve icerik alani yan yana gorunuyor

---

# ASAMA 4: Paylasilan UI Componentleri

**Git commit:** `feat: add shared UI components (Button, CodeBlock, MonitorFrame, SearchBar)`

## 4.1 Button Componenti
- [ ] `src/shared/ui/Button/Button.jsx`:
  - Props: `variant` (primary/secondary/ghost), `size` (sm/md/lg), `children`, `onClick`, `disabled`, `fullWidth`, `icon`
  - variant stilleri:
    - primary: arka plan `var(--color-primary)`, hover `var(--color-primary-light)`, metin beyaz
    - secondary: arka plan `var(--color-surface)`, hover `var(--color-surface-light)`, border `var(--color-border)`, metin `var(--color-text-primary)`
    - ghost: arka plan transparent, hover `var(--color-surface)`, metin `var(--color-text-secondary)`
  - size stilleri:
    - sm: padding 6px 12px, font-size 0.75rem
    - md: padding 10px 20px, font-size 0.875rem
    - lg: padding 14px 28px, font-size 1rem
  - Disabled durumu: opacity 0.5, cursor not-allowed
  - Hover transition: `var(--transition-fast)`
- [ ] `src/shared/ui/Button/Button.module.css`
- [ ] `src/shared/ui/Button/index.js` -- barrel export

## 4.2 CodeBlock Componenti
- [ ] `src/shared/ui/CodeBlock/CodeBlock.jsx`:
  - Props: `code`, `language` (bash/js/text), `title`, `showLineNumbers`, `copyable`
  - Prism.js entegrasyonu: `useEffect` icinde `Prism.highlightElement`
  - Kopyala butonu: tiklayinca kodu clipboard'a kopyala, "Kopyalandi!" geri bildirimi
  - Satir numaralari (opsiyonel)
  - Arka plan: `var(--color-surface)`, border: `var(--color-border)`
  - Baslik cubugu: varsa goster (dosya adi veya komut adi)
- [ ] `src/shared/ui/CodeBlock/CodeBlock.module.css`:
  - `.container` -- border-radius var(--radius-md), overflow hidden
  - `.header` -- arka plan biraz daha koyu, padding, border-bottom
  - `.code` -- padding var(--space-md), font-size 0.875rem, line-height 1.6
  - `.copyButton` -- sag ust kosede, kucuk ikon butonu
  - `.lineNumbers` -- sol tarafta soluk renkli satir numaralari
  - Prism.js tema override: koyu tema renklerine uyumlu (keyword: turuncu, string: turkuaz, comment: soluk)
- [ ] `src/shared/ui/CodeBlock/index.js` -- barrel export
- [ ] Prism.js tema import: `prismjs/themes/prism-tomorrow.css` veya custom tema

## 4.3 MonitorFrame Componenti
- [ ] `src/shared/ui/MonitorFrame/MonitorFrame.jsx`:
  - Props: `title`, `icon`, `children`, `variant` (local/remote), `headerColor`
  - Yapisi:
    - Baslik cubugu: 3 renkli nokta (kirmizi/sari/yesil) + baslik metni + ikon
    - Icerik alani: children render
  - variant'a gore:
    - local: baslik "Yerel Depo", ikon klasor
    - remote: baslik "GitHub", ikon bulut/github
- [ ] `src/shared/ui/MonitorFrame/MonitorFrame.module.css`:
  - `.frame` -- border var(--color-border), border-radius var(--radius-lg), overflow hidden, arka plan var(--color-surface)
  - `.header` -- arka plan var(--color-dark), padding, display flex, align-items center
  - `.dots` -- 3 adet 12px yuvarlak (kirmizi #FF5F56, sari #FFBD2E, yesil #27C93F)
  - `.title` -- font-size 0.8rem, color var(--color-text-secondary)
  - `.content` -- padding var(--space-md), min-height var(--monitor-min-height)
- [ ] `src/shared/ui/MonitorFrame/index.js` -- barrel export

## 4.4 SearchBar Componenti
- [ ] `src/shared/ui/SearchBar/SearchBar.jsx`:
  - Props: `value`, `onChange`, `placeholder`, `onClear`
  - Sol tarafta arama ikonu (SVG)
  - Metin girildiginde sag tarafta temizle (X) butonu
  - Input: arka plan var(--color-surface), border var(--color-border), focus'ta border var(--color-accent)
- [ ] `src/shared/ui/SearchBar/SearchBar.module.css`:
  - `.container` -- position relative, display flex, align-items center
  - `.icon` -- position absolute, left 12px, color var(--color-text-muted)
  - `.input` -- width 100%, padding 10px 36px 10px 40px, border-radius var(--radius-md)
  - `.clearButton` -- position absolute, right 8px
  - Focus state: border-color var(--color-accent), box-shadow subtle
- [ ] `src/shared/ui/SearchBar/index.js` -- barrel export

### Kabul Kriterleri
- Her component bagimsiz olarak import edilip render edilebilir
- Button 3 variant ve 3 boyutta dogru gorunuyor
- CodeBlock Prism.js ile bash kodunu renkli gosteriyor
- MonitorFrame baslik cubugu ve icerik alani dogru
- SearchBar yazma, temizleme ve focus durumlari calisiyor
- Tum stiller CSS Modules ile izole

---

# ASAMA 5: Widget Componentleri

**Git commit:** `feat: add navbar, command sidebar, and footer widgets`

## 5.1 Navbar Widget
- [ ] `src/widgets/Navbar/Navbar.jsx`:
  - Sol: Logo gorseli (`public/logo.png`, 36px yukseklik) + "mergeMind" yazi
  - Orta/Sag: SearchBar componenti (sadece LearnPage'de gorunsun, prop ile kontrol)
  - Sticky header: `position: sticky; top: 0;`
  - Arka plan: `var(--color-darker)` + `backdrop-filter: blur(8px)` (hafif seffaflik)
  - Alt border: `1px solid var(--color-border)`
- [ ] `src/widgets/Navbar/Navbar.module.css`:
  - `.navbar` -- height var(--navbar-height), display flex, align-items center, padding 0 var(--space-lg), z-index var(--z-navbar)
  - `.logo` -- display flex, align-items center, gap var(--space-sm), text-decoration none
  - `.logoImage` -- height 36px
  - `.logoText` -- font-size 1.25rem, font-weight 700, color var(--color-text-primary)
  - `.search` -- max-width 300px, margin-left auto
- [ ] `src/widgets/Navbar/index.js` -- barrel export

## 5.2 Command Sidebar Widget
- [ ] `src/widgets/Sidebar/CommandSidebar.jsx`:
  - Komut listesini `features/index.js`'den al
  - Kategorilere gore grupla:
    - "Baslatma": git init
    - "Temel": git add, git commit, git status, git log
    - "Paylasim": git push, git pull, git clone
    - "Dallanma": git branch, git merge, git checkout
    - "Diger": git diff, git stash
  - Her kategori basligi + altinda CommandItem listesi
  - SearchBar ile filtreleme (sidebar ustunde arama alani)
  - Aktif komut URL'den alinir (`useParams`)
  - Scroll: `overflow-y: auto`, ozel scrollbar stili
- [ ] `src/widgets/Sidebar/CommandSidebar.module.css`:
  - `.sidebar` -- width var(--sidebar-width), height calc(100vh - var(--navbar-height)), position sticky, top var(--navbar-height), overflow-y auto, arka plan var(--color-dark), border-right 1px solid var(--color-border)
  - `.category` -- margin-bottom var(--space-md)
  - `.categoryTitle` -- font-size 0.7rem, text-transform uppercase, letter-spacing 1px, color var(--color-text-muted), padding var(--space-sm) var(--space-md)
  - `.searchWrapper` -- padding var(--space-md)
- [ ] `src/widgets/Sidebar/CommandItem.jsx`:
  - Props: `command` (obje), `isActive` (boolean)
  - Icerik: komut adi ("git add", "git commit" vb.)
  - Active state: sol kenar cizgisi `var(--color-primary)`, arka plan `var(--color-surface)`
  - Hover: arka plan `var(--color-surface)` opacity 0.5
  - React Router `<NavLink>` veya `<Link>` kullan
  - Framer Motion: mount aninda `fadeIn` + `slideInLeft`
- [ ] `src/widgets/Sidebar/CommandItem.module.css`:
  - `.item` -- padding var(--space-sm) var(--space-md), cursor pointer, transition var(--transition-fast), border-left 3px solid transparent
  - `.item:hover` -- arka plan var(--color-surface), opacity 0.7
  - `.active` -- border-left-color var(--color-primary), arka plan var(--color-surface), color var(--color-text-primary)
  - `.name` -- font-size 0.875rem
- [ ] `src/widgets/Sidebar/index.js` -- barrel export

## 5.3 Footer Widget
- [ ] `src/widgets/Footer/Footer.jsx`:
  - Icerik:
    - "(c) 2026 mergeMind" telif hakki
    - "Git ogrenme platformu" alt metin
    - GitHub linki (opsiyonel, ikon ile)
  - Minimal tasarim, merkezde hizali
- [ ] `src/widgets/Footer/Footer.module.css`:
  - `.footer` -- arka plan var(--color-darker), border-top 1px solid var(--color-border), padding var(--space-xl) var(--space-lg), text-align center
  - `.text` -- font-size 0.75rem, color var(--color-text-muted)
- [ ] `src/widgets/Footer/index.js` -- barrel export

## 5.4 Layout Entegrasyonu
- [ ] MainLayout'a Navbar ve Footer'i entegre et
- [ ] LearnLayout'a Navbar, CommandSidebar ve Footer'i entegre et
- [ ] LearnLayout'ta sidebar + icerik grid layout'unu uygula

### Kabul Kriterleri
- Navbar sticky, logo gorunuyor, arama cubugu calisir
- Sidebar'da 13 komut 5 kategoride listeleniyor
- Aktif komut gorsel olarak vurgulaniyor (sol kenar cizgisi + arka plan)
- Sidebar'da arama ile komut filtreleme calisiyor
- Footer tum sayfalarda gorunuyor
- Sidebar scroll'u bagimsiz calisiyor (sticky)

---

# ASAMA 6: Context ve Data Katmani

**Git commit:** `feat: add git context and command data files`

## 6.1 Sabitler ve Yardimci Fonksiyonlar
- [ ] `src/shared/utils/constants.js`:
  - Dosya durumlari enum: `FILE_STATUS = { MODIFIED, STAGED, UNTRACKED, DELETED, COMMITTED, CONFLICTED }`
  - Komut kategorileri: `COMMAND_CATEGORIES = { BASLATMA, TEMEL, PAYLASIM, DALLANMA, DIGER }`
  - Animasyon sureleri: `ANIMATION_DURATION = { FAST: 0.3, NORMAL: 0.5, SLOW: 0.8 }`
  - Playground turleri: `PLAYGROUND_TYPE = { LOCAL_TO_STAGING, STAGING_TO_COMMIT, LOCAL_TO_REMOTE, REMOTE_TO_LOCAL, BRANCH_VISUAL, STATUS_VIEW, LOG_VIEW, DIFF_VIEW, STASH_VIEW }`
- [ ] `src/shared/utils/helpers.js`:
  - `getCommandById(id)` -- ID ile komut bul
  - `getCommandsByCategory(category)` -- Kategoriye gore komutlari filtrele
  - `filterCommands(query)` -- Arama terimiyle komutlari filtrele

## 6.2 Git Context
- [ ] `src/context/GitContext.jsx`:
  - State:
    - `activeCommand` -- secili komut objesi (null veya komut verisi)
    - `files` -- mevcut dosya listesi ve durumlari
    - `isAnimating` -- animasyon calisip calismadigini belirten flag
    - `animationStep` -- animasyonun hangi adimda oldugu (0, 1, 2...)
  - Actions:
    - `setActiveCommand(command)` -- aktif komutu degistir
    - `executeCommand()` -- komutu calistir (animasyonu baslat)
    - `resetPlayground()` -- playground'u baslangic durumuna dondur
    - `setAnimating(bool)` -- animasyon durumunu ayarla
  - Provider: `GitProvider` componenti
  - Hook: `useGit()` custom hook

## 6.3 Provider Entegrasyonu
- [ ] `src/app/providers.jsx` guncelle: `GitProvider` ekle

## 6.4 Komut Data Dosyalari (13 adet)

Her dosya asagidaki yapida olacak:
```
{
  id, name, category, syntax: { title, usage[], language },
  playground: { type, localFiles[], remoteFiles[], action: { buttonLabel, description, resultState } },
  explanation: { title, description, tips[], warnings[] }
}
```

- [ ] `src/features/git-init/data.js`:
  - playground type: ozel (bos klasor -> .git olusma)
  - Syntax: `git init`, `git init <proje-adi>`
  - Aciklama: Yeni bir Git deposu baslatir

- [ ] `src/features/git-add/data.js`:
  - playground type: LOCAL_TO_STAGING
  - localFiles: 3 ornek dosya (modified/untracked durumda)
  - action: tum dosyalari staged durumuna gecir
  - Syntax: `git add <dosya>`, `git add .`, `git add -A`
  - Aciklama: Degisiklikleri staging area'ya ekler

- [ ] `src/features/git-commit/data.js`:
  - playground type: STAGING_TO_COMMIT
  - localFiles: staged durumda dosyalar
  - action: commit node olustur
  - Syntax: `git commit -m "mesaj"`, `git commit -am "mesaj"`
  - Aciklama: Staged degisikliklerden bir kayit olusturur

- [ ] `src/features/git-push/data.js`:
  - playground type: LOCAL_TO_REMOTE
  - localFiles: committed dosyalar
  - action: remote'a transfer
  - Syntax: `git push origin main`, `git push -u origin main`
  - Aciklama: Yerel commitleri uzak depoya yollar

- [ ] `src/features/git-pull/data.js`:
  - playground type: REMOTE_TO_LOCAL
  - remoteFiles: remote'daki dosyalar
  - action: local'e cek
  - Syntax: `git pull origin main`, `git pull --rebase`
  - Aciklama: Uzak depodaki degisiklikleri indirir ve birlestirir

- [ ] `src/features/git-clone/data.js`:
  - playground type: REMOTE_TO_LOCAL
  - remoteFiles: tam repo icerik
  - action: local'e kopyala
  - Syntax: `git clone <url>`, `git clone <url> <klasor>`
  - Aciklama: Uzak bir depoyu yerel makineye kopyalar

- [ ] `src/features/git-branch/data.js`:
  - playground type: BRANCH_VISUAL
  - Mevcut dallar gosterimi + yeni dal olusturma
  - Syntax: `git branch`, `git branch <dal-adi>`, `git branch -d <dal-adi>`
  - Aciklama: Dal olusturur, listeler veya siler

- [ ] `src/features/git-merge/data.js`:
  - playground type: BRANCH_VISUAL
  - Iki dal birlestirme gorseli
  - Syntax: `git merge <dal-adi>`, `git merge --no-ff <dal-adi>`
  - Aciklama: Baska bir dali mevcut dala birlestirir

- [ ] `src/features/git-status/data.js`:
  - playground type: STATUS_VIEW
  - Dosyalarin renkli durum etiketleri
  - Syntax: `git status`, `git status -s`
  - Aciklama: Calisma dizininin durumunu gosterir

- [ ] `src/features/git-log/data.js`:
  - playground type: LOG_VIEW
  - Commit gecmisi zinciri gosterimi
  - Syntax: `git log`, `git log --oneline`, `git log --graph`
  - Aciklama: Commit gecmisini gosterir

- [ ] `src/features/git-diff/data.js`:
  - playground type: DIFF_VIEW
  - Yan yana dosya farklari
  - Syntax: `git diff`, `git diff --staged`, `git diff <dosya>`
  - Aciklama: Degisikliklerin farkini gosterir

- [ ] `src/features/git-stash/data.js`:
  - playground type: STASH_VIEW
  - Dosyalar -> stash kutusu animasyonu
  - Syntax: `git stash`, `git stash pop`, `git stash list`
  - Aciklama: Degisiklikleri gecici olarak saklar

- [ ] `src/features/git-checkout/data.js`:
  - playground type: BRANCH_VISUAL
  - HEAD pointer baska dala hareket
  - Syntax: `git checkout <dal>`, `git checkout -b <yeni-dal>`, `git checkout -- <dosya>`
  - Aciklama: Dal degistirir veya dosyalari geri yukler

## 6.5 Barrel Export Dosyalari
- [ ] Her feature klasorunde `index.js`:
  ```js
  export { default as data } from './data';
  ```
- [ ] `src/features/index.js` -- Tum komutlari toplayan ana barrel:
  ```js
  import gitInit from './git-init/data';
  import gitAdd from './git-add/data';
  // ... diger komutlar
  export const commands = [gitInit, gitAdd, ...];
  export const getCommandById = (id) => commands.find(c => c.id === id);
  ```

## 6.6 Sidebar-Context Entegrasyonu
- [ ] Sidebar'da komut tiklandiginda `setActiveCommand` cagir
- [ ] URL degisimini dinle, context'i guncelle (`useEffect` + `useParams`)
- [ ] LearnPage'de aktif komutu goster (placeholder olarak komut adi ve aciklamasi)

### Kabul Kriterleri
- 13 komut data dosyasi mevcut ve dogru formatta
- Sidebar'dan komut tiklandiginda URL `/learn/git-add` formatinda degisiyor
- Context'teki `activeCommand` dogru komut verisini tutuyor
- LearnPage'de secili komutun adi ve aciklamasi gorunuyor
- Sayfa yenilendiginde URL'den komut dogru yukleniyor

---

# ASAMA 7: Playground Alani

**Git commit:** `feat: add playground with monitors and entity components`

## 7.1 Entity Componentleri

### FileItem Entity
- [ ] `src/entities/File/FileItem.jsx`:
  - Props: `name`, `status`, `isSelected`, `onClick`
  - Icerik: dosya ikonu (SVG) + dosya adi + durum etiketi
  - Durum renkleri:
    - modified: `var(--color-modified)` turuncu
    - staged: `var(--color-staged)` turkuaz
    - untracked: `var(--color-untracked)` acik mavi
    - deleted: `var(--color-deleted)` kirmizi
    - committed: `var(--color-success)` yesil
  - Secili durumda: arka plan vurgusu
- [ ] `src/entities/File/FileItem.module.css`
- [ ] `src/entities/File/index.js`

### CommitBadge Entity
- [ ] `src/entities/Commit/CommitBadge.jsx`:
  - Props: `hash`, `message`, `author`, `timestamp`
  - Gorsel: yuvarlak commit ikonu + hash (kisaltilmis 7 karakter) + mesaj
  - Renk: `var(--color-accent)`
- [ ] `src/entities/Commit/CommitBadge.module.css`
- [ ] `src/entities/Commit/index.js`

### BranchLine Entity
- [ ] `src/entities/Branch/BranchLine.jsx`:
  - Props: `name`, `isActive`, `commits[]`
  - Gorsel: dal adi + commit noktalarinin dizisi (yatay veya dikey cizgi)
  - Active dal: kalın cizgi, vurgulu renk
- [ ] `src/entities/Branch/BranchLine.module.css`
- [ ] `src/entities/Branch/index.js`

### RepoCard Entity
- [ ] `src/entities/Repository/RepoCard.jsx`:
  - Props: `name`, `description`, `files[]`, `branches[]`
  - GitHub repo karti gorunumu: repo adi, dosya sayisi, dal sayisi
- [ ] `src/entities/Repository/RepoCard.module.css`
- [ ] `src/entities/Repository/index.js`

## 7.2 Playground Widget

### PlaygroundArea
- [ ] `src/widgets/Playground/PlaygroundArea.jsx`:
  - Layout: Sol monitor + Ok isareti/gecis alani + Sag monitor
  - Alt kisimda: ActionButton
  - Secili komutun `playground.type` degerine gore hangi monitorde ne gosterilecegini belirle
  - Farkli playground turleri icin farkli monitor kombinasyonlari:
    - LOCAL_TO_STAGING: LocalMonitor(working dir) -> LocalMonitor(staging)
    - STAGING_TO_COMMIT: LocalMonitor(staging) -> CommitBadge olusma
    - LOCAL_TO_REMOTE: LocalMonitor -> RemoteMonitor
    - REMOTE_TO_LOCAL: RemoteMonitor -> LocalMonitor
    - BRANCH_VISUAL: Iki monitor yerine tek genis dallanma gorunumu
    - STATUS_VIEW: Tek genis monitor (dosya durumlari)
    - LOG_VIEW: Tek genis monitor (commit gecmisi)
    - DIFF_VIEW: Yan yana iki monitor (eski vs yeni)
    - STASH_VIEW: LocalMonitor -> Stash kutusu
- [ ] `src/widgets/Playground/PlaygroundArea.module.css`:
  - `.playground` -- display flex veya grid, gap var(--space-lg), align-items stretch
  - `.monitors` -- display grid, grid-template-columns 1fr 1fr, gap var(--space-lg)
  - `.singleMonitor` -- grid-template-columns 1fr (tek monitor senaryolari icin)
  - `.arrow` -- gecis oku/animasyon alani, flex-shrink 0
  - Responsive: 768px altinda monitorler alt alta

### LocalMonitor
- [ ] `src/widgets/Playground/LocalMonitor.jsx`:
  - MonitorFrame icinde dosya listesi render
  - Baslik: "Yerel Depo" veya "Staging Area" (playground type'a gore)
  - Her dosya icin FileItem render
  - Dosya secme/secmeme islevi (eger komut gerektiriyorsa)
- [ ] `src/widgets/Playground/LocalMonitor.module.css`

### RemoteMonitor
- [ ] `src/widgets/Playground/RemoteMonitor.jsx`:
  - MonitorFrame icinde GitHub repo gorunumu
  - Baslik: "GitHub" veya "Uzak Depo"
  - RepoCard veya dosya listesi render (komuta gore)
- [ ] `src/widgets/Playground/RemoteMonitor.module.css`

### ActionButton
- [ ] `src/widgets/Playground/ActionButton.jsx`:
  - Secili komutun `playground.action.buttonLabel` metnini goster
  - Tiklandiginda `executeCommand()` cagir
  - Animasyon sirasinda disable ol, loading state goster
  - "Sifirla" butonu: playground'u baslangic durumuna dondur
  - Stil: buyuk, vurgulu, primary variant
- [ ] `src/widgets/Playground/ActionButton.module.css`
- [ ] `src/widgets/Playground/index.js` -- barrel export

## 7.3 LearnPage Entegrasyonu
- [ ] LearnPage'e PlaygroundArea'yi entegre et
- [ ] Secili komut verilerine gore playground'u render et
- [ ] Statik durum: monitorler icerik gosteriyor, buton tiklanabilir

### Kabul Kriterleri
- 4 entity componenti dogru render ediliyor (FileItem, CommitBadge, BranchLine, RepoCard)
- Playground'da iki monitor yan yana gorunuyor
- Monitor baslik cubuklari dogru (3 renkli nokta + baslik)
- Action butonu secili komutun etiketini gosteriyor
- Farkli komutlar secildiginde monitor icerikleri degisiyor
- Dosya durumlari dogru renklerle gosteriliyor

---

# ASAMA 8: Animasyonlar

**Git commit:** `feat: add framer motion animations for git simulations`

## 8.1 Animasyon Hook
- [ ] `src/shared/hooks/useAnimationSequence.js`:
  - Animasyon adimlarini sirayla calistiran custom hook
  - API: `{ start, stop, reset, currentStep, isPlaying }`
  - Her adim icin callback ve gecikme suresi (ms)
  - Animasyon bittiginde `onComplete` callback

## 8.2 Komut Animasyonlari

### git init
- [ ] `src/features/git-init/animation.js`:
  - Adim 1: Bos klasor gorseli gorunur
  - Adim 2: `.git` klasoru fade-in ile belirir
  - Adim 3: "Depo baslatildi" mesaji

### git add
- [ ] `src/features/git-add/animation.js`:
  - Adim 1: Dosyalar working directory'de (modified renkte)
  - Adim 2: Dosyalar saga dogru kayar (translateX animasyonu)
  - Adim 3: Dosyalar staging area'da belirir (staged renkte)
  - Framer Motion: `layoutId` ile dosyalarin pozisyon degistirmesi

### git commit
- [ ] `src/features/git-commit/animation.js`:
  - Adim 1: Staging'deki dosyalar gorunur
  - Adim 2: Dosyalar kuculur ve commit node'una donusur (scale animasyonu)
  - Adim 3: Commit badge belirir (hash + mesaj)

### git push
- [ ] `src/features/git-push/animation.js`:
  - Adim 1: Local monitorde commit gorunur
  - Adim 2: Commit sol monitordan sag monitore transfer olur
  - Adim 3: Remote monitorde commit belirir

### git pull
- [ ] `src/features/git-pull/animation.js`:
  - Adim 1: Remote monitorde yeni commitler gorunur
  - Adim 2: Commitler sag monitordan sol monitore transfer olur
  - Adim 3: Local monitorde commitler belirir

### git clone
- [ ] `src/features/git-clone/animation.js`:
  - Adim 1: Remote monitorde tam repo gorunur, local bos
  - Adim 2: Repo iceriginin kopyalanma animasyonu
  - Adim 3: Local monitorde ayni repo belirir

### git branch
- [ ] `src/features/git-branch/animation.js`:
  - Adim 1: Tek dal (main) gorsel olarak gorunur
  - Adim 2: Dallanma noktasindan yeni dal cikar
  - Adim 3: Yeni dal adi belirir

### git merge
- [ ] `src/features/git-merge/animation.js`:
  - Adim 1: Iki ayri dal gorunur
  - Adim 2: Dallar birbirine dogru hareket eder
  - Adim 3: Birlesme noktasinda merge commit olusur

### git status
- [ ] `src/features/git-status/animation.js`:
  - Dosyalarin yaninda durum etiketleri sirayla belirir
  - Her etiket farkli renkte (modified, staged, untracked)
  - Animasyon: staggered fadeIn

### git log
- [ ] `src/features/git-log/animation.js`:
  - Commit gecmisi zinciri yukaridan asagi sirayla belirir
  - Her commit node'u staggered olarak gorunur
  - Commitler arasi cizgiler animasyonlu cikilir

### git diff
- [ ] `src/features/git-diff/animation.js`:
  - Adim 1: Orijinal dosya sol monitorde
  - Adim 2: Degistirilmis dosya sag monitorde
  - Adim 3: Farkli satirlar renkli vurgulanir (yesil: eklenen, kirmizi: silinen)

### git stash
- [ ] `src/features/git-stash/animation.js`:
  - Adim 1: Working directory'de degisiklikler var
  - Adim 2: Dosyalar "stash kutusu"na dogru hareket eder
  - Adim 3: Working directory temizlenir, stash kutusu dolu gorunur

### git checkout
- [ ] `src/features/git-checkout/animation.js`:
  - Adim 1: HEAD pointer mevcut dalda
  - Adim 2: HEAD pointer hedef dala hareket eder
  - Adim 3: Working directory icerigi degisir (dosyalar yenilenir)

## 8.3 Animasyon Ilkeleri (Tum animasyonlar icin gecerli)
- [ ] Spring konfigurasyonu: `{ stiffness: 300, damping: 25 }`
- [ ] Ease-out timing: `{ duration: 0.4, ease: [0, 0, 0.2, 1] }`
- [ ] Opacity gecisleri: 0.3-0.5 saniye
- [ ] Stagger efekti: her eleman arasi 0.08-0.12 saniye gecikme
- [ ] `AnimatePresence` ile giris/cikis yonetimi
- [ ] `layoutId` ile pozisyon degisimi animasyonlari
- [ ] Bloom/glow efekti KULLANILMAYACAK
- [ ] Box-shadow animasyonu KULLANILMAYACAK (performans)

## 8.4 Playground Animasyon Entegrasyonu
- [ ] PlaygroundArea'da `useAnimationSequence` hook'unu bagla
- [ ] Action buton tiklandiginda secili komutun animasyonunu baslat
- [ ] Animasyon sirasinda butonu disable et
- [ ] Animasyon bittiginde "tamamlandi" durumu goster
- [ ] Sifirla butonuyla playground'u baslangic durumuna dondur

### Kabul Kriterleri
- 13 komutun animasyonu calisiyor
- Animasyonlar 60fps hedefinde akici
- Buton tiklandiktan sonra animasyon sirayla calisip tamamlaniyor
- Sifirla butonu playground'u baslangic haline donduruyor
- Animasyonlar arasi gecisler yumusak
- Bloom/glow efekti KULLANILMAMIS

---

# ASAMA 9: Aciklama Panelleri ✅ TAMAMLANDI

**Git commit:** `feat: add syntax panel and explanation section`

## 9.1 SyntaxPanel Widget
- [x] `src/widgets/SyntaxPanel/SyntaxPanel.jsx`:
  - Terminal gorunumlu koyu arka planli panel (kirmizi/sari/yesil noktalar, bash badge)
  - Renkli terminal ciktisi satirlari (komut yesil, sonuc sari, bilgi mavi)
  - Yanip sonen cursor animasyonu
  - Kullanim sekilleri tablosu (hover efektli kartlar)
  - Framer Motion: panel acilirken fadeIn + staggered satir animasyonlari
- [x] `src/widgets/SyntaxPanel/SyntaxPanel.module.css`:
  - Terminal basligi: 3 renkli nokta + baslik + bash etiketi
  - Koyu tema terminal govdesi (#1A1A2E arka plan)
  - Kullanim kartlari: hover'da turuncu border, inline code vurgulama
- [x] `src/widgets/SyntaxPanel/index.js`

## 9.2 ExplanationPanel Widget
- [x] `src/widgets/ExplanationPanel/ExplanationPanel.jsx`:
  - Makale tarzi ogretici aciklama paneli
  - Bolumler:
    - Baslik: kitap ikonu + `explanation.title` + kategori badge
    - Paragraflar: `explanation.paragraphs[]` (backtick -> inline code donusumu)
    - Ipuclari: 💡 ikonlu turkuaz arka planli liste
    - Uyarilar: ⚠️ ikonlu turuncu arka planli liste
  - renderFormattedText() ile backtick icerikler otomatik <code> etiketine donusuyor
- [x] `src/widgets/ExplanationPanel/ExplanationPanel.module.css`:
  - Baslik alani: ikon + baslik + kategori badge
  - Paragraflar: text-align justify, line-height 1.8
  - Ipuclari: rgba(0,168,168,0.05) arka plan, ok isaretli maddeler
  - Uyarilar: rgba(230,100,20,0.04) arka plan, unlem isaretli maddeler
  - Inline code: turuncu vurgulu, border'li highlight
- [x] `src/widgets/ExplanationPanel/index.js`

## 9.3 Git Komut Verileri (Arastirmaya Dayali)
- [x] `src/data/gitCommandsData.js`:
  - 13 git komutu icin arastirma yapildi (git-scm.com, kernel.org, atlassian.com kaynaklari)
  - Her komut icin: terminal ornekleri, kullanim sekilleri, 4 paragraf aciklama, ipuclari, uyarilar
  - Komutlar: git-init, git-add, git-commit, git-push, git-pull, git-clone, git-branch, git-merge, git-status, git-log, git-diff, git-stash, git-checkout

## 9.4 LearnPage Tam Entegrasyon
- [x] LearnPage layout'unu guncellendi:
  - "Bu komutun detaylari burada gorunecek" placeholder metni KALDIRILDI
  - Ust kisim: SyntaxPanel (terminal gorunumu)
  - Orta kisim: PlaygroundArea (mevcut)
  - Alt kisim: ExplanationPanel (makale tarzi)
  - Her bolum arasi uygun bosluk (gap var(--space-xl))
- [x] Komut degistiginde tum paneller dinamik olarak guncelleniyor
- [x] Panel gecis animasyonlari (Framer Motion key prop ile icerik degisimi)

### Kabul Kriterleri ✅
- SyntaxPanel terminal gorunumunde secili komutun syntax'ini dogru gosteriyor
- Terminal ciktisi renkli satirlarla canli gorunuyor
- Kullanim sekilleri tablo formatinda hover efektiyle listeleniyor
- ExplanationPanel makale tarzi aciklama, ipucu ve uyarilari gosteriyor
- Inline code backtick'ler otomatik <code> etiketine donusuyor
- Komut degistiginde tum paneller guncelleniyor (sidebar'dan test edildi)
- Panel gecisleri animasyonlu (fadeIn + staggered)

---

# ASAMA 10: Ana Sayfa ve Son Dokunuslar

**Git commit:** `feat: add landing page and final polish`

## 10.1 Ana Sayfa (Hero Section)
- [ ] `src/pages/HomePage/HomePage.jsx` tam implement:
  - **Hero Bolumu:**
    - Logo gorseli (buyuk, ortalanmis)
    - Ana baslik: "Git'i Gorsel Olarak Ogren"
    - Alt baslik: "Interaktif animasyonlarla Git komutlarini anlaman icin tasarlandi"
    - CTA butonu: "Ogrenmeye Basla" -> `/learn/git-init` linkine yonlendirme
    - Arka plan: hafif gradient (color-darker -> color-dark)
  - **Ozellikler Bolumu:**
    - 3 veya 4 ozellik karti:
      - "Interaktif Ogrenme" -- Komutlari gorsel olarak simule et
      - "Adim Adim Rehber" -- Baslangictan ileri seviyeye
      - "Aninda Geri Bildirim" -- Animasyonlarla aninda sonuc gor
    - Her kart: ikon + baslik + kisa aciklama
    - Kart stili: arka plan var(--color-surface), border var(--color-border), hover'da hafif yukarı kayma
  - **Onizleme Alani (opsiyonel):**
    - Kucuk bir playground/monitor onizlemesi
    - veya komut listesi onizlemesi
- [ ] `src/pages/HomePage/HomePage.module.css`:
  - `.hero` -- min-height 80vh, display flex, flex-direction column, justify-content center, align-items center, text-align center
  - `.title` -- font-size 3rem (desktop), gradient text veya duz beyaz, font-weight 700
  - `.subtitle` -- font-size 1.25rem, color var(--color-text-secondary), max-width 600px
  - `.cta` -- margin-top var(--space-xl)
  - `.features` -- display grid, grid-template-columns repeat(3, 1fr) (desktop), repeat(1, 1fr) (mobil), gap var(--space-lg), padding var(--space-3xl)
  - `.featureCard` -- padding var(--space-xl), border-radius var(--radius-lg), transition transform 0.3s
  - `.featureCard:hover` -- transform translateY(-4px)

## 10.2 Sayfa Gecis Animasyonlari
- [ ] Router seviyesinde `AnimatePresence` ekle
- [ ] Her sayfa icin giris/cikis animasyonu:
  - Giris: fadeIn + slideUp (opacity 0->1, translateY 10->0)
  - Cikis: fadeOut (opacity 1->0)
  - Sure: 0.3s

## 10.3 Responsive Tasarim
- [ ] Desktop (1200px+):
  - Tam layout: sidebar + playground + paneller
  - Monitorler yan yana
  - Hero: baslik 3rem
  - Ozellik kartlari: 3 sutun
- [ ] Tablet (768px - 1199px):
  - Sidebar: katlanabilir (hamburger buton ile ac/kapat)
  - Monitorler: biraz kucuk ama yan yana
  - Hero: baslik 2.5rem
  - Ozellik kartlari: 2 sutun
- [ ] Mobil (< 768px):
  - Sidebar: drawer olarak soldan acilir (overlay ile)
  - Monitorler: alt alta (tek sutun)
  - Hero: baslik 2rem
  - Ozellik kartlari: tek sutun
  - Navbar: hamburger menu ikonu
- [ ] Hamburger menu butonu ve sidebar drawer mantigi:
  - `useState` ile `isSidebarOpen` state
  - Overlay tiklayinca sidebar kapansin
  - Sidebar acilirken slideIn animasyonu
- [ ] Her component icin responsive kontrol ve test

## 10.4 Favicon ve Meta Bilgileri
- [ ] `public/favicon.svg` -- Logo'dan turetilmis basit SVG ikon
- [ ] `index.html` guncelle:
  - `<title>mergeMind - Git Ogrenme Platformu</title>`
  - `<meta name="description" content="Git komutlarini interaktif animasyonlarla ogren. Gorsel simulasyonlarla git add, commit, push ve daha fazlasini kesfet.">`
  - `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
  - `<meta charset="UTF-8">`
  - Open Graph tag'leri:
    - `<meta property="og:title" content="mergeMind - Git Ogrenme Platformu">`
    - `<meta property="og:description" content="Git komutlarini interaktif animasyonlarla ogren.">`
    - `<meta property="og:type" content="website">`
    - `<meta property="og:image" content="/logo.png">`
  - Favicon link: `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`
  - Font preconnect:
    - `<link rel="preconnect" href="https://fonts.googleapis.com">`
    - `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`

## 10.5 Erisilebilirlik (a11y)
- [ ] Klavye navigasyonu:
  - Tab tusu ile sidebar komutlari arasinda gezinme
  - Enter tusu ile komut secimi
  - Escape tusu ile sidebar drawer kapatma (mobil)
- [ ] ARIA etiketleri:
  - `aria-label` sidebar, navbar, main content alanlari
  - `aria-current="page"` aktif sidebar itemi
  - `role="button"` tiklanabilir elemanlar
  - `aria-live="polite"` animasyon durumu degisiklikleri
- [ ] Renk kontrast kontrolu:
  - `#F0F7F8` metin uzerinde `#03444A` arka plan: kontrol et (minimum 4.5:1 oran)
  - `#E66414` buton uzerinde beyaz metin: kontrol et

## 10.6 Performans Optimizasyonu
- [ ] React.lazy + Suspense ile code splitting:
  - LearnPage lazy load
  - HomePage lazy load
- [ ] React.memo ile gereksiz re-render onleme:
  - CommandItem (sidebar'daki her komut itemi)
  - FileItem (monitorlerdeki dosya satirlari)
- [ ] useMemo/useCallback:
  - Filtrelenmis komut listesi (sidebar arama)
  - Context action fonksiyonlari
- [ ] Framer Motion `will-change` ve `transform` oncellikleri
- [ ] Font yukleme optimizasyonu: `font-display: swap`
- [ ] Console'da hata/uyari temizligi

## 10.7 Son Kontroller
- [ ] Tum 13 komut sidebar'dan secilebiliyor
- [ ] Her komut icin playground dogru calisiyor
- [ ] Her komut icin animasyon calisiyor
- [ ] Syntax ve aciklama panelleri dogru icerik gosteriyor
- [ ] Ana sayfa profesyonel gorunuyor
- [ ] Responsive: 3 farkli boyutta test
- [ ] URL'den sayfa yenilendiginde dogru komut yukleniyor
- [ ] 404 sayfasi calisiyor
- [ ] Console'da hata yok
- [ ] Lighthouse: Performance 90+, Accessibility 90+, SEO 90+

### Kabul Kriterleri
- Ana sayfa hero, ozellikler ve CTA ile tamamlanmis
- Sayfa gecisleri animasyonlu
- Responsive: desktop, tablet, mobil duzgun gorunuyor
- Mobilde hamburger menu ve sidebar drawer calisiyor
- Favicon tarayici sekmesinde gorunuyor
- Meta tag'ler sayfada mevcut
- Klavye navigasyonu calisiyor
- Lighthouse skorlari hedeflenen degerlerde

---

# Altyapi Notu

> [!IMPORTANT]
> **Docker/Kubernetes kullanilmayacak.** Bu proje %100 client-side bir SPA (Single Page Application). Backend, veritabani veya sunucu tarafi islem yok. Tum simulasyonlar tarayicida calisir. Deploy icin statik dosya hosting yeterli:
> - Vercel (ucretsiz, GitHub entegrasyonu)
> - Netlify (ucretsiz, GitHub entegrasyonu)
> - GitHub Pages (ucretsiz)
>
> Production build: `npm run build` -> `dist/` klasoru statik hosting'e yuklenebilir.

---

# Toplam Gorev Sayisi Ozeti

| Asama | Gorev Sayisi | Icerik |
|-------|-------------|--------|
| 1 | 8 ana gorev, ~30 alt gorev | Proje iskeleti, bagimliliklar, klasor yapisi |
| 2 | 4 ana gorev, ~15 alt gorev | Design system, renkler, font, animasyon keyframe |
| 3 | 6 ana gorev, ~12 alt gorev | Router, provider, layoutlar, placeholder sayfalar |
| 4 | 4 ana gorev, ~20 alt gorev | Button, CodeBlock, MonitorFrame, SearchBar |
| 5 | 4 ana gorev, ~18 alt gorev | Navbar, Sidebar, Footer, layout entegrasyonu |
| 6 | 6 ana gorev, ~25 alt gorev | Context, constants, 13 data dosyasi, sidebar baglanti |
| 7 | 4 ana gorev, ~20 alt gorev | Entity componentleri, Playground, monitorler |
| 8 | 4 ana gorev, ~18 alt gorev | 13 animasyon dosyasi, animasyon hook, entegrasyon |
| 9 | 3 ana gorev, ~12 alt gorev | SyntaxPanel, ExplanationPanel, LearnPage entegrasyon |
| 10 | 7 ana gorev, ~30 alt gorev | Ana sayfa, responsive, SEO, a11y, performans |
| **Toplam** | **~50 ana gorev, ~200 alt gorev** | |
