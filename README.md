# mergeMind

Git komutlarini gorsel animasyonlarla ogreten interaktif web platformu.

## Teknoloji Stack

- **Vite** - Build tool ve dev server
- **React 19** - UI framework
- **React Router v7** - Sayfa yonetimi
- **Framer Motion** - Animasyon kutuphanesi
- **CSS Modules** - Component bazli stil izolasyonu
- **Prism.js** - Syntax highlighting

## Kurulum

```bash
npm install
npm run dev
```

## Klasor Yapisi

```
src/
  app/          - Router ve provider tanimlari
  shared/       - Paylasilan stiller, UI componentleri, hooklar, yardimci fonksiyonlar
  widgets/      - Buyuk bilesen UI bloklari (Navbar, Sidebar, Playground, Footer)
  features/     - Her Git komutu icin veri ve animasyon dosyalari
  entities/     - Is nesneleri (File, Commit, Branch, Repository)
  context/      - React context (global state)
  pages/        - Sayfa componentleri
```

## Desteklenen Git Komutlari

git init, git add, git commit, git push, git pull, git clone,
git branch, git merge, git status, git log, git diff, git stash, git checkout

## Lisans

MIT
