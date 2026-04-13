/**
 * mergeMind - Git Komut Verileri
 * Her komut için terminal syntax bilgisi ve açıklayıcı makale metinleri.
 * Kaynak: git-scm.com, kernel.org, atlassian.com resmi dokümantasyonları
 */

const gitCommandsData = {
  'git-init': {
    id: 'git-init',
    name: 'git init',
    category: 'Başlatma',
    syntax: {
      title: 'git init',
      usage: [
        { command: 'git init', description: 'Bulunduğunuz dizinde yeni bir Git deposu oluşturur.' },
        { command: 'git init <dizin-adı>', description: 'Belirtilen isimde yeni bir klasör oluşturur ve içinde Git deposu başlatır.' },
        { command: 'git init --bare', description: 'Çalışma dizini olmayan çıplak (bare) depo oluşturur. Sunucu tarafı depolar için kullanılır.' },
        { command: 'git init --initial-branch=main', description: 'Başlangıç dalını belirtilen isimle oluşturur (varsayılan yerine).' },
        { command: 'git init --template=<şablon-dizini>', description: 'Belirtilen şablon dizinindeki dosyaları .git klasörüne kopyalar.' },
      ],
      terminalExample: [
        { text: '~/projeler $ mkdir yeni-proje', color: '#D4D4D4' },
        { text: '~/projeler $ cd yeni-proje', color: '#D4D4D4' },
        { text: '~/projeler/yeni-proje $ git init', color: '#7EE787' },
        { text: 'Initialized empty Git repository in /home/user/projeler/yeni-proje/.git/', color: '#E0B737' },
        { text: '', color: '#D4D4D4' },
        { text: '~/projeler/yeni-proje $ ls -la', color: '#D4D4D4' },
        { text: 'drwxr-xr-x  .git/', color: '#9AD3DA' },
        { text: '-rw-r--r--  (boş dizin)', color: '#9AD3DA' },
      ],
    },
    explanation: {
      title: 'git init Nedir?',
      paragraphs: [
        '`git init` komutu, bir projeyi Git versiyon kontrol sistemi ile yönetmeye başlamak için kullanılan ilk adımdır. Bu komutu çalıştırdığınızda, bulunduğunuz dizinde gizli bir `.git` klasörü oluşturulur. Bu klasör, Git\'in projenizin tüm geçmişini, dal (branch) bilgilerini, yapılandırma ayarlarını ve nesne veritabanını sakladığı çekirdek deposudur.',
        'Proje dosyalarınız bu komuttan etkilenmez — `git init` yalnızca `.git` alt dizinini oluşturur. Mevcut bir projede çalıştırmak bile güvenlidir; var olan dosyalarınızı veya commit geçmişinizi silmez ya da üzerine yazmaz. Aslında mevcut bir depoda `git init` komutunu yeniden çalıştırmak, depo yapısını yeniden başlatmak veya şablon dosyalarını güncellemek için kullanılabilir.',
        '`--bare` seçeneği, sunucu tarafında kullanılmak üzere özel bir depo türü oluşturur. Bare depolar çalışma dizini içermez (yani dosyaları doğrudan düzenleyemezsiniz) ve genellikle ekip üyelerinin `push` ve `pull` işlemleri için merkezi depo olarak kullanılır. GitHub, GitLab gibi platformlar arka planda bare depolar kullanır.',
        'Git 2.28 sürümünden itibaren `--initial-branch` seçeneği ile başlangıç dalınızın adını belirleyebilirsiniz. Varsayılan değer sistemden sisteme farklılık gösterebilir (master veya main). Bu seçenek, ekibinizin adlandırma kurallarına uygun şekilde dalı doğrudan oluşturmanızı sağlar.',
      ],
      tips: [
        '`git init` komutunu çalıştırdıktan sonra `git status` ile deponuzun durumunu kontrol edebilirsiniz.',
        'Eğer yanlışlıkla `git init` çalıştırdıysanız, `.git` klasörünü silerek geri alabilirsiniz.',
        'Her projenin kök dizininde yalnızca bir `.git` klasörü olmalıdır. Alt klasörlerde tekrar `git init` çalıştırmayın.',
      ],
      warnings: [
        '`.git` klasörünü silmek, tüm versiyon geçmişinizi kalıcı olarak yok eder.',
        'Bare olmayan bir depoyu sunucu deposu olarak kullanmak beklenmedik sonuçlara yol açabilir.',
      ],
    },
  },

  'git-add': {
    id: 'git-add',
    name: 'git add',
    category: 'Temel',
    syntax: {
      title: 'git add',
      usage: [
        { command: 'git add <dosya>', description: 'Belirtilen dosyayı staging area\'ya (hazırlık alanına) ekler.' },
        { command: 'git add .', description: 'Bulunduğunuz dizindeki ve alt dizinlerdeki tüm değişiklikleri ekler.' },
        { command: 'git add -A', description: 'Tüm depodaki değişiklikleri (yeni, değiştirilmiş, silinmiş) staging\'e ekler.' },
        { command: 'git add -u', description: 'Sadece izlenen (tracked) dosyalardaki değişiklikleri ekler, yeni dosyaları atlar.' },
        { command: 'git add -p', description: 'İnteraktif mod: Değişiklikleri parça parça inceleyerek seçici şekilde ekler.' },
        { command: 'git add *.js', description: 'Joker karakter ile belirli dosya türlerini toplu olarak ekler.' },
      ],
      terminalExample: [
        { text: '~/proje $ git status', color: '#D4D4D4' },
        { text: 'Changes not staged for commit:', color: '#E0B737' },
        { text: '  modified:   src/utils/auth.js', color: '#F48771' },
        { text: 'Untracked files:', color: '#E0B737' },
        { text: '  src/App.jsx', color: '#F48771' },
        { text: '', color: '#D4D4D4' },
        { text: '~/proje $ git add src/utils/auth.js', color: '#7EE787' },
        { text: '~/proje $ git add .', color: '#7EE787' },
        { text: '~/proje $ git status', color: '#D4D4D4' },
        { text: 'Changes to be committed:', color: '#7EE787' },
        { text: '  modified:   src/utils/auth.js', color: '#7EE787' },
        { text: '  new file:   src/App.jsx', color: '#7EE787' },
      ],
    },
    explanation: {
      title: 'git add Nedir?',
      paragraphs: [
        '`git add` komutu, çalışma dizininizdeki (working directory) değişiklikleri Git\'in "staging area" (hazırlık alanı) adı verilen ara bölgesine taşır. Staging area, bir sonraki `git commit` işlemine dahil edilecek değişikliklerin toplandığı yerdir. Bu mekanizma sayesinde hangi değişikliklerin commite dahil edileceğini hassas bir şekilde kontrol edebilirsiniz.',
        'Git\'in üç temel alanı vardır: Çalışma Dizini (Working Directory), Hazırlık Alanı (Staging Area/Index) ve Depo (Repository). `git add`, değişiklikleri çalışma dizininden hazırlık alanına taşıyan köprü görevi görür. Bu aşamada henüz hiçbir şey kalıcı olarak kaydedilmez — kayıt ancak `git commit` ile gerçekleşir.',
        '`-p` (patch) seçeneği, profesyonel geliştiricilerin en sık kullandığı özelliklerden biridir. Bu mod ile dosyadaki değişiklikleri satır satır veya "hunk" (parça) bazında inceleyebilir, bazılarını staging\'e eklerken diğerlerini atlayabilirsiniz. Bu özellik, tek bir dosyada birden fazla mantıksal değişiklik yaptığınızda bunları ayrı commitlerde kaydetmenize olanak tanır.',
        '`git add .` ile `git add -A` arasında önemli bir fark vardır: `git add .` yalnızca bulunduğunuz dizinden itibaren değişiklikleri eklerken, `git add -A` (veya `--all`) deponun tüm kökünden itibaren tüm değişiklikleri (silinen dosyalar dahil) ekler.',
      ],
      tips: [
        'Staging\'e eklediğiniz bir dosyayı geri almak için `git restore --staged <dosya>` komutunu kullanabilirsiniz.',
        '`git add -n` (dry-run) ile hangi dosyaların ekleneceğini gerçekte eklemeden önce görebilirsiniz.',
        'Her commit öncesinde `git status` ile staging\'deki dosyaları kontrol etmek iyi bir alışkanlıktır.',
      ],
      warnings: [
        '`git add .` komutu, `.gitignore` dosyasında belirtilmeyen tüm dosyaları ekler. Hassas verilere dikkat edin.',
        'Büyük binary dosyaları yanlışlıkla eklemek depo boyutunu gereksiz yere artırabilir.',
      ],
    },
  },

  'git-commit': {
    id: 'git-commit',
    name: 'git commit',
    category: 'Temel',
    syntax: {
      title: 'git commit',
      usage: [
        { command: 'git commit -m "mesaj"', description: 'Staging\'deki değişiklikleri belirtilen mesajla kaydeder.' },
        { command: 'git commit -a -m "mesaj"', description: 'İzlenen dosyalardaki tüm değişiklikleri otomatik staging\'e alıp commit eder.' },
        { command: 'git commit --amend', description: 'Son commiti düzenler (mesajı veya içeriği değiştirmek için).' },
        { command: 'git commit --amend --no-edit', description: 'Son commite yeni dosya ekler, mesajı değiştirmez.' },
        { command: 'git commit --allow-empty -m "mesaj"', description: 'Dosya değişikliği olmadan boş commit oluşturur.' },
      ],
      terminalExample: [
        { text: '~/proje $ git add .', color: '#D4D4D4' },
        { text: '~/proje $ git commit -m "feat: JWT auth sistemi eklendi"', color: '#7EE787' },
        { text: '[main b8x5p1a] feat: JWT auth sistemi eklendi', color: '#E0B737' },
        { text: ' 2 files changed, 47 insertions(+), 3 deletions(-)', color: '#D4D4D4' },
        { text: '', color: '#D4D4D4' },
        { text: '~/proje $ git log --oneline -3', color: '#D4D4D4' },
        { text: 'b8x5p1a (HEAD -> main) feat: JWT auth sistemi eklendi', color: '#E0B737' },
        { text: 'a1b2c3d chore: proje yapılandırması', color: '#D4D4D4' },
      ],
    },
    explanation: {
      title: 'git commit Nedir?',
      paragraphs: [
        '`git commit` komutu, staging area\'daki (hazırlık alanındaki) değişikliklerin anlık görüntüsünü (snapshot) alarak yerel depoya kalıcı olarak kaydeder. Her commit, projenizin o anki durumunun benzersiz bir fotoğrafıdır ve SHA-1 hash algoritması ile oluşturulan eşsiz bir kimlik numarası ile tanımlanır.',
        'Commit, Git\'in en temel yapı taşıdır. Her commit; dosya değişikliklerini, yazarı, tarihi, commit mesajını ve bir önceki commit\'e (parent) olan referansı içerir. Bu zincir yapısı sayesinde projenizin tüm geçmişini geriye doğru takip edebilirsiniz.',
        '`--amend` seçeneği, son commit\'i düzeltmek için kullanılır. Commit mesajında hata yaptıysanız veya bir dosyayı eklemeyi unuttysanız, yeni bir commit oluşturmak yerine `--amend` ile mevcut commit\'i güncelleyebilirsiniz. Ancak bu işlem commit\'in hash değerini değiştirir, bu nedenle yalnızca henüz başkalarıyla paylaşılmamış commitlerde kullanmalısınız.',
        'İyi bir commit mesajı yazma pratiği: İlk satır 50 karakteri geçmemelidir ve buyurucu kipte yazılmalıdır ("Ekle", "Düzelt", "Güncelle" gibi). Detaylı açıklama gerekiyorsa boş bir satır bırakıp ardından açıklamayı yazabilirsiniz. Conventional Commits standardını kullanmak (feat:, fix:, chore: ön ekleri) projenizin geçmişini okunabilir kılar.',
      ],
      tips: [
        'Commit mesajlarında buyurucu kip kullanın: "Eklendi" yerine "Ekle" yazın.',
        '`git commit -a` komutu yeni (untracked) dosyaları otomatik eklemez, sadece değiştirilmiş veya silinmiş dosyaları ekler.',
        'Sık ve küçük commitler yapmak, hataları bulmayı ve geri almayı kolaylaştırır.',
      ],
      warnings: [
        '`--amend` ile değiştirilen commitler yeni bir hash alır. Paylaşılmış commitleri amend etmek ekip sorunlarına yol açar.',
        'Staging area boşken `git commit` çalıştırırsanız hata alırsınız (--allow-empty kullanmadığınız sürece).',
      ],
    },
  },

  'git-push': {
    id: 'git-push',
    name: 'git push',
    category: 'Paylaşım',
    syntax: {
      title: 'git push',
      usage: [
        { command: 'git push origin main', description: 'Yerel main dalındaki commitleri origin uzak deposuna gönderir.' },
        { command: 'git push -u origin main', description: 'Push yapar ve upstream takip bağlantısını kurar. Sonraki pushlarda sadece `git push` yeterli olur.' },
        { command: 'git push --all', description: 'Tüm yerel dalları uzak depoya gönderir.' },
        { command: 'git push --tags', description: 'Tüm yerel etiketleri (tag) uzak depoya gönderir.' },
        { command: 'git push origin --delete <dal>', description: 'Uzak depodaki belirtilen dalı siler.' },
        { command: 'git push --force-with-lease', description: 'Güvenli zorlama: Uzak dalda başkası değişiklik yapmadıysa zorla günceller.' },
      ],
      terminalExample: [
        { text: '~/proje $ git push -u origin main', color: '#7EE787' },
        { text: 'Enumerating objects: 5, done.', color: '#D4D4D4' },
        { text: 'Counting objects: 100% (5/5), done.', color: '#D4D4D4' },
        { text: 'Delta compression using up to 8 threads', color: '#D4D4D4' },
        { text: 'Compressing objects: 100% (3/3), done.', color: '#D4D4D4' },
        { text: 'Writing objects: 100% (3/3), 1.24 KiB | 1.24 MiB/s, done.', color: '#D4D4D4' },
        { text: 'To https://github.com/user/proje.git', color: '#9AD3DA' },
        { text: '   a1b2c3d..b8x5p1a  main -> main', color: '#7EE787' },
        { text: "Branch 'main' set up to track remote branch 'main' from 'origin'.", color: '#E0B737' },
      ],
    },
    explanation: {
      title: 'git push Nedir?',
      paragraphs: [
        '`git push` komutu, yerel deponuzdaki commitleri uzak depoya (remote repository) yükler. Bu komut, yerel çalışmanızı ekip arkadaşlarınızla paylaşmanın ve merkezi deponu güncel tutmanın temel yoludur. Push işlemi yalnızca commitlenmiş değişiklikleri gönderir; staging\'deki veya çalışma dizinindeki kaydedilmemiş değişiklikler gönderilmez.',
        'İlk kez bir dalı push ederken `-u` (veya `--set-upstream`) seçeneğini kullanmak önemlidir. Bu seçenek, yerel dalınız ile uzak dal arasında bir takip bağlantısı kurar. Bağlantı kurulduktan sonra sonraki push ve pull işlemlerinde uzak depo ve dal adını belirtmenize gerek kalmaz — sadece `git push` veya `git pull` yazmanız yeterli olur.',
        '`--force` seçeneği uzak deponun geçmişini yerel deponuzunkiyle zorla değiştirir. Bu son derece tehlikeli bir işlemdir ve ekip arkadaşlarınızın çalışmalarını kalıcı olarak silmenize neden olabilir. Bunun yerine `--force-with-lease` kullanmak çok daha güvenlidir — bu seçenek, uzak dalda sizin son fetch\'inizden bu yana başka biri değişiklik yapmışsa push\'u reddeder.',
        'Push işlemi sırasında "non-fast-forward" hatası alırsanız, bu uzak deponun sizde olmayan commitlere sahip olduğu anlamına gelir. Bu durumda önce `git pull` ile uzak değişiklikleri çekip, gerekirse çakışmaları çözüp ardından push yapmalısınız.',
      ],
      tips: [
        'İlk push\'unuzda mutlaka `-u` flag\'ini kullanarak upstream bağlantısı kurun.',
        '`git push origin main:production` komutu ile yerel dalı farklı isimli bir uzak dala push edebilirsiniz.',
        'Push öncesinde `git log origin/main..main` ile hangi commitleri göndereceğinizi görebilirsiniz.',
      ],
      warnings: [
        '`--force` seçeneğini asla paylaşılan dallarda kullanmayın. Ekip arkadaşlarınızın commitleri silinebilir.',
        'Push işlemi geri alınamaz (force push\'la override edilmedikçe). Dikkatli olun.',
      ],
    },
  },

  'git-pull': {
    id: 'git-pull',
    name: 'git pull',
    category: 'Paylaşım',
    syntax: {
      title: 'git pull',
      usage: [
        { command: 'git pull', description: 'Upstream ayarlı daldan değişiklikleri çeker ve birleştirir.' },
        { command: 'git pull origin main', description: 'Origin uzak deposunun main dalındaki değişiklikleri çeker.' },
        { command: 'git pull --rebase', description: 'Merge yerine rebase kullanarak değişiklikleri entegre eder. Daha temiz bir geçmiş oluşturur.' },
        { command: 'git pull --ff-only', description: 'Sadece fast-forward mümkünse birleştirir, değilse hata verir.' },
      ],
      terminalExample: [
        { text: '~/proje $ git pull origin main', color: '#7EE787' },
        { text: 'remote: Enumerating objects: 4, done.', color: '#9AD3DA' },
        { text: 'remote: Counting objects: 100% (4/4), done.', color: '#9AD3DA' },
        { text: 'remote: Compressing objects: 100% (2/2), done.', color: '#9AD3DA' },
        { text: 'Unpacking objects: 100% (3/3), done.', color: '#D4D4D4' },
        { text: 'From https://github.com/user/proje', color: '#D4D4D4' },
        { text: '   b8x5p1a..9d3f1a2  main -> origin/main', color: '#7EE787' },
        { text: 'Updating b8x5p1a..9d3f1a2', color: '#E0B737' },
        { text: 'Fast-forward', color: '#E0B737' },
        { text: ' src/components/Navbar.jsx | 12 +++++++++---', color: '#D4D4D4' },
      ],
    },
    explanation: {
      title: 'git pull Nedir?',
      paragraphs: [
        '`git pull` komutu, uzak depodaki (remote) değişiklikleri yerel deponuza indirip otomatik olarak mevcut dalınıza birleştiren bir komuttur. Teknik olarak `git pull`, arka planda iki ayrı işlemi peş peşe gerçekleştirir: `git fetch` (uzak depodan verileri indir) ve `git merge` (indirilen değişiklikleri mevcut dala birleştir).',
        '`--rebase` seçeneği, merge yerine rebase stratejisini kullanır. Normal pull işleminde bir merge commit\'i oluşturulurken, rebase ile yerel commitler uzak değişikliklerin üstüne yeniden uygulanır. Bu, daha düz ve okunabilir bir commit geçmişi sağlar. Birçok ekip, `git pull --rebase` kullanmayı standart pratik olarak benimsemiştir.',
        '`--ff-only` (fast-forward only) seçeneği, yalnızca yerel dalınız uzak dalın doğrudan atası olduğunda birleştirme yapar. Eğer yerel dalınızda uzak dalda olmayan commitler varsa (yani bir merge gerekiyorsa), bu seçenek işlemi reddeder ve size durumu değerlendirme şansı verir.',
        'Pull işlemine başlamadan önce çalışma dizininizin temiz olduğundan emin olun. Kaydedilmemiş değişiklikleriniz varsa, bunları `git stash` ile geçici olarak saklayabilir veya commit edebilirsiniz. Aksi takdirde çakışma durumlarında karmaşık bir hale gelebilir.',
      ],
      tips: [
        'Pull öncesinde `git fetch` ve `git log ..origin/main` ile neyin geleceğini önizleyebilirsiniz.',
        '`git config --global pull.rebase true` ile her zaman rebase modunu varsayılan yapabilirsiniz.',
        'Pull sonrası çakışma oluşursa, çakışma dosyalarını düzenleyip `git add` ile ekleyin ve `git commit` ile tamamlayın.',
      ],
      warnings: [
        'Kaydedilmemiş değişikliklerle pull yapmak çakışmalara neden olabilir.',
        'Rebase modunda çakışma çözümü merge\'den farklıdır; `git rebase --continue` veya `--abort` kullanılır.',
      ],
    },
  },

  'git-clone': {
    id: 'git-clone',
    name: 'git clone',
    category: 'Paylaşım',
    syntax: {
      title: 'git clone',
      usage: [
        { command: 'git clone <url>', description: 'Uzak depoyu yerel makineye kopyalar.' },
        { command: 'git clone <url> <klasör>', description: 'Depoyu belirtilen klasör adıyla kopyalar.' },
        { command: 'git clone -b <dal> <url>', description: 'Belirli bir dalı klonlar (varsayılan dal yerine).' },
        { command: 'git clone --depth 1 <url>', description: 'Sığ kopya: Sadece son commit ile hafif bir klon oluşturur.' },
        { command: 'git clone --recurse-submodules <url>', description: 'Alt modülleri de dahil ederek klonlar.' },
      ],
      terminalExample: [
        { text: '~/projeler $ git clone https://github.com/user/proje.git', color: '#7EE787' },
        { text: "Cloning into 'proje'...", color: '#D4D4D4' },
        { text: 'remote: Enumerating objects: 156, done.', color: '#9AD3DA' },
        { text: 'remote: Counting objects: 100% (156/156), done.', color: '#9AD3DA' },
        { text: 'remote: Compressing objects: 100% (89/89), done.', color: '#9AD3DA' },
        { text: 'Receiving objects: 100% (156/156), 2.45 MiB | 5.12 MiB/s, done.', color: '#D4D4D4' },
        { text: 'Resolving deltas: 100% (67/67), done.', color: '#D4D4D4' },
        { text: '', color: '#D4D4D4' },
        { text: '~/projeler $ cd proje && ls', color: '#D4D4D4' },
        { text: 'README.md  package.json  src/  public/', color: '#9AD3DA' },
      ],
    },
    explanation: {
      title: 'git clone Nedir?',
      paragraphs: [
        '`git clone` komutu, uzak bir Git deposunun (remote repository) tam bir kopyasını yerel makinenize indirir. Bu kopya, deponun tüm dosyalarını, tüm commit geçmişini, tüm dallarını ve etiketlerini içerir. Klonlama işlemi ayrıca otomatik olarak kaynak depoyu "origin" adında bir uzak depo (remote) olarak kaydeder.',
        'Clone işlemi, bir projeye katılmanın en yaygın yoludur. GitHub, GitLab veya Bitbucket gibi platformlardaki bir depoyu klonladığnızda, o deponun tam bir yerel kopyasına sahip olursunuz. Bu sayede internet bağlantısı olmadan bile commit geçmişini inceleyebilir, dallar arasında geçiş yapabilir ve çevrimdışı çalışabilirsiniz.',
        '`--depth` seçeneği "sığ klonlama" (shallow clone) yapar. Örneğin `--depth 1` sadece en son commit\'i içeren bir kopya oluşturur. Bu, büyük projelerde CI/CD pipeline\'larında veya sadece kodu incelemek istediğinizde önemli ölçüde zaman ve disk alanı tasarrufu sağlar.',
        'Clone işlemi HTTPS veya SSH protokolü üzerinden yapılabilir. SSH ile klonlama, her push/pull işleminde şifre sorulmamasını sağlar (SSH anahtarı yapılandırıldığında). Kurumsal ortamlarda genellikle SSH tercih edilir.',
      ],
      tips: [
        '`git clone` otomatik olarak uzak depoyu "origin" olarak ekler ve varsayılan dalı checkout eder.',
        'Büyük depolar için `--depth 1 --single-branch` kullanarak sadece ihtiyacınız olan kısmı klonlayabilirsiniz.',
        'Forkladığınız bir depoyu klonladıktan sonra `git remote add upstream <orijinal-url>` ile orijinal depoyu da ekleyin.',
      ],
      warnings: [
        'Sığ klonlarda (--depth) tüm geçmişe erişemezsiniz. İhtiyaç duyarsanız `git fetch --unshallow` ile tam geçmişi çekebilirsiniz.',
        'Özel (private) depoları klonlamak için kimlik doğrulama (SSH key veya token) gerekir.',
      ],
    },
  },

  'git-branch': {
    id: 'git-branch',
    name: 'git branch',
    category: 'Dallanma',
    syntax: {
      title: 'git branch',
      usage: [
        { command: 'git branch', description: 'Yerel dalları listeler. Aktif dal * işareti ile gösterilir.' },
        { command: 'git branch <dal-adı>', description: 'Belirtilen isimde yeni bir dal oluşturur (geçiş yapmaz).' },
        { command: 'git branch -a', description: 'Hem yerel hem de uzak takip dallarını listeler.' },
        { command: 'git branch -d <dal-adı>', description: 'Birleştirilmiş (merged) dalı güvenli şekilde siler.' },
        { command: 'git branch -D <dal-adı>', description: 'Dalı birleştirilmemiş olsa bile zorla siler.' },
        { command: 'git branch -m <eski-ad> <yeni-ad>', description: 'Dalın adını değiştirir.' },
      ],
      terminalExample: [
        { text: '~/proje $ git branch', color: '#7EE787' },
        { text: '* main', color: '#7EE787' },
        { text: '  feature/auth', color: '#D4D4D4' },
        { text: '  hotfix/navbar', color: '#D4D4D4' },
        { text: '', color: '#D4D4D4' },
        { text: '~/proje $ git branch feature/payment', color: '#7EE787' },
        { text: '~/proje $ git branch', color: '#D4D4D4' },
        { text: '* main', color: '#7EE787' },
        { text: '  feature/auth', color: '#D4D4D4' },
        { text: '  feature/payment', color: '#D4D4D4' },
        { text: '  hotfix/navbar', color: '#D4D4D4' },
      ],
    },
    explanation: {
      title: 'git branch Nedir?',
      paragraphs: [
        '`git branch` komutu, Git\'in dallanma (branching) sistemini yönetmek için kullanılan temel komuttur. Dallar, projenizin ana kod tabanından bağımsız geliştirme hatları oluşturmanıza olanak tanır. Her dal, commit geçmişindeki belirli bir noktaya referans veren hafif bir işaretçidir (pointer).',
        'Git\'te dallanma son derece verimlidir çünkü Git dalları dosyaların kopyası olarak değil, commit\'e işaret eden 41 baytlık bir referans dosyası olarak saklar. Bu nedenle yeni dal oluşturmak neredeyse anlık bir işlemdir ve disk alanı tüketmez. Bu özellik, Git\'i diğer versiyon kontrol sistemlerinden ayıran en önemli avantajlardan biridir.',
        'Yaygın dallanma stratejileri: "Git Flow" modelinde `main` (kararlı üretim kodu), `develop` (geliştirme), `feature/*` (yeni özellikler), `hotfix/*` (acil düzeltmeler) ve `release/*` (sürüm hazırlığı) dalları kullanılır. Daha basit projelerde "GitHub Flow" modeli tercih edilebilir — burada sadece `main` dalı ve özellik dalları (feature branches) bulunur.',
        '`-d` ve `-D` seçenekleri arasındaki fark güvenlik ile ilgilidir. `-d` (küçük harf), dalı yalnızca mevcut dala birleştirilmişse siler — böylece kaybolabilecek commitleri korumuş olursunuz. `-D` (büyük harf) bu kontrolü atlayarak dalı zorla siler.',
      ],
      tips: [
        'Dal isimlerinde `feature/`, `bugfix/`, `hotfix/` gibi ön ekler kullanmak organizasyonu kolaylaştırır.',
        '`git branch -vv` komutu ile dalların upstream takip bilgilerini de görebilirsiniz.',
        'Bir dal oluşturmak, o dala geçiş yapmaz. Geçiş için `git checkout` veya `git switch` kullanın.',
      ],
      warnings: [
        'Silinen dalları kurtarmak `git reflog` ile mümkün olsa da, bu geçici bir çözümdür. Silmeden önce emin olun.',
        'Uzak depodaki dalları silmek için `git push origin --delete <dal>` kullanmalısınız.',
      ],
    },
  },

  'git-merge': {
    id: 'git-merge',
    name: 'git merge',
    category: 'Dallanma',
    syntax: {
      title: 'git merge',
      usage: [
        { command: 'git merge <dal-adı>', description: 'Belirtilen dalı mevcut dala birleştirir.' },
        { command: 'git merge --no-ff <dal-adı>', description: 'Fast-forward mümkün olsa bile merge commit oluşturur (geçmişi korur).' },
        { command: 'git merge --squash <dal-adı>', description: 'Tüm commitleri tek bir committe sıkıştırarak birleştirir.' },
        { command: 'git merge --abort', description: 'Devam eden merge işlemini iptal eder ve önceki duruma döner.' },
      ],
      terminalExample: [
        { text: '~/proje $ git checkout main', color: '#D4D4D4' },
        { text: "Switched to branch 'main'", color: '#E0B737' },
        { text: '', color: '#D4D4D4' },
        { text: '~/proje $ git merge feature/payment', color: '#7EE787' },
        { text: 'Merge made by the \'ort\' strategy.', color: '#E0B737' },
        { text: ' src/payments/stripe.js | 45 ++++++++++++++++++', color: '#D4D4D4' },
        { text: ' src/routes/payment.js  | 23 ++++++++++', color: '#D4D4D4' },
        { text: ' 2 files changed, 68 insertions(+)', color: '#7EE787' },
      ],
    },
    explanation: {
      title: 'git merge Nedir?',
      paragraphs: [
        '`git merge` komutu, iki veya daha fazla geliştirme geçmişini bir araya getirmek için kullanılır. Genellikle bir özellik dalındaki (feature branch) çalışmayı ana dala (main/master) entegre etmek amacıyla kullanılır. Merge işlemi, her iki dalın da commit geçmişini korur.',
        'Git iki tür merge stratejisi uygular: "Fast-forward" ve "3-way merge". Fast-forward, hedef dalda kaynak daldan ayrıldığından beri hiç commit yapılmadığında gerçekleşir — Git sadece işaretçiyi ileri taşır. 3-way merge ise her iki dalda da yeni commitler olduğunda uygulanır ve otomatik olarak bir "merge commit" oluşturur.',
        '`--no-ff` seçeneği, fast-forward mümkün olsa bile merge commit oluşturmayı zorlar. Bu, dal geçmişini korumak için önemlidir çünkü merge commit\'i sayesinde "bu değişiklikler bir feature branch\'ten geldi" bilgisi kaybolmaz. Birçok ekip bu seçeneği standart olarak kullanır.',
        'Merge sırasında çakışma (conflict) oluşabilir — aynı dosyanın aynı satırları her iki dalda da farklı şekilde değiştirildiğinde. Git bu durumda dosyayı çakışma işaretleri (`<<<<<<<`, `=======`, `>>>>>>>`) ile işaretler. Geliştirici olarak bu dosyaları manuel olarak düzeltmeniz, `git add` ile eklemeniz ve `git commit` ile tamamlamanız gerekir.',
      ],
      tips: [
        'Merge öncesinde `git diff main..feature` ile farkları inceleyin.',
        '`--squash` seçeneği temiz bir geçmiş sağlar ama özgün commit geçmişini kaybeder. Tercih ekibinize bağlıdır.',
        'Çakışma çözümü sırasında `git mergetool` ile görsel araçları kullanabilirsiniz.',
      ],
      warnings: [
        'Büyük ve uzun süren dalları birleştirmek karmaşık çakışmalara yol açabilir. Dalları sık sık ana dalla senkronize edin.',
        '`--abort` seçeneği yalnızca merge işlemi tamamlanmadan (commit edilmeden) önce çalışır.',
      ],
    },
  },

  'git-status': {
    id: 'git-status',
    name: 'git status',
    category: 'Bilgi',
    syntax: {
      title: 'git status',
      usage: [
        { command: 'git status', description: 'Çalışma dizininin ve staging area\'nın durumunu detaylı gösterir.' },
        { command: 'git status -s', description: 'Kısa formatta (short) durum çıktısı verir.' },
        { command: 'git status --ignored', description: 'Yok sayılan (ignored) dosyaları da listeler.' },
        { command: 'git status -b', description: 'Dal bilgisini kısa formatta gösterir.' },
      ],
      terminalExample: [
        { text: '~/proje $ git status', color: '#7EE787' },
        { text: 'On branch main', color: '#D4D4D4' },
        { text: "Your branch is up to date with 'origin/main'.", color: '#D4D4D4' },
        { text: '', color: '#D4D4D4' },
        { text: 'Changes to be committed:', color: '#7EE787' },
        { text: '  new file:   src/components/Modal.jsx', color: '#7EE787' },
        { text: '', color: '#D4D4D4' },
        { text: 'Changes not staged for commit:', color: '#E0B737' },
        { text: '  modified:   src/components/Header.jsx', color: '#F48771' },
        { text: '', color: '#D4D4D4' },
        { text: 'Untracked files:', color: '#E0B737' },
        { text: '  assets/logo.svg', color: '#F48771' },
      ],
    },
    explanation: {
      title: 'git status Nedir?',
      paragraphs: [
        '`git status` komutu, çalışma dizininizin (working directory) ve staging area\'nın mevcut durumunu gösteren bir bilgi komutudur. Herhangi bir değişiklik yapmaz — sadece dosyalarınızın hangi durumda olduğunu raporlar. Bu komutu sık kullanmak, Git ile çalışırken nerede olduğunuzu anlamanın en iyi yoludur.',
        'Status çıktısı dosyaları üç kategoride gösterir: "Changes to be committed" (staging\'deki dosyalar, yeşil), "Changes not staged for commit" (değiştirilmiş ama staging\'e eklenmemiş dosyalar, kırmızı) ve "Untracked files" (Git tarafından henüz izlenmeyen yeni dosyalar, kırmızı). Bu kategorizasyon, commit öncesi tam olarak neyin kaydedileceğini anlamanızı sağlar.',
        '`-s` (short) seçeneği, kısa ve öz bir çıktı verir. Her dosyanın durumu iki harflik bir kodla gösterilir: ilk sütun staging durumunu, ikinci sütun çalışma dizini durumunu belirtir. Örneğin `M ` = staged modified, ` M` = unstaged modified, `??` = untracked, `A ` = newly staged.',
        '`git status` ayrıca dalınızın uzak depoya göre durumunu da bildirir — kaç commit ileride veya geride olduğunuzu söyler. Bu sayede push veya pull yapmanız gerekip gerekmediğini hızlıca anlayabilirsiniz.',
      ],
      tips: [
        'Her commit öncesinde ve sonrasında `git status` çalıştırmayı alışkanlık edinin.',
        '`git status -sb` ile hem kısa format hem de dal bilgisini tek satırda görebilirsiniz.',
        'Status çıktısındaki renk kodları, dosyaların durumunu hızlıca anlamanıza yardımcı olur.',
      ],
      warnings: [
        '`git status` sadece bilgi verir, hiçbir dosyayı değiştirmez. Güvenle kullanabilirsiniz.',
        'Büyük projelerde durum kontrolü zaman alabilir. Bu durumda `git status --short` daha hızlıdır.',
      ],
    },
  },

  'git-log': {
    id: 'git-log',
    name: 'git log',
    category: 'Bilgi',
    syntax: {
      title: 'git log',
      usage: [
        { command: 'git log', description: 'Commit geçmişini detaylı şekilde gösterir.' },
        { command: 'git log --oneline', description: 'Her commiti tek satırda özetler (hash + mesaj).' },
        { command: 'git log --graph', description: 'Dallanma yapısını ASCII grafik olarak çizer.' },
        { command: 'git log --oneline --graph --all', description: 'Tüm dalların grafiksel geçmişini tek satır formatında gösterir.' },
        { command: 'git log -n <sayı>', description: 'Son N commiti gösterir.' },
        { command: 'git log -p', description: 'Her commitin yapılan değişiklik farkını (diff) da gösterir.' },
        { command: 'git log --author="<isim>"', description: 'Belirli bir yazarın commitlerini filtreler.' },
      ],
      terminalExample: [
        { text: '~/proje $ git log --oneline --graph -5', color: '#7EE787' },
        { text: '* c9b8a7f (HEAD -> main) fix: footer link düzeltmesi', color: '#E0B737' },
        { text: '* b8x5p1a feat: JWT auth sistemi eklendi', color: '#D4D4D4' },
        { text: '*   d2g4x1e Merge branch \'feature/payment\'', color: '#D4D4D4' },
        { text: '|\\', color: '#9AD3DA' },
        { text: '| * f3h7k9p feat: Stripe API entegrasyonu', color: '#9AD3DA' },
        { text: '|/', color: '#9AD3DA' },
        { text: '* a1b2c3d chore: proje yapılandırması', color: '#D4D4D4' },
      ],
    },
    explanation: {
      title: 'git log Nedir?',
      paragraphs: [
        '`git log` komutu, deponuzun commit geçmişini kronolojik olarak (en yeniden en eskiye) listeler. Varsayılan çıktıda her commit için SHA-1 hash, yazar, tarih ve commit mesajı gösterilir. Bu komut, projenin gelişim sürecini anlamak, belirli değişiklikleri bulmak ve hata ayıklamak için vazgeçilmez bir araçtır.',
        '`--oneline` seçeneği en çok kullanılan formattır: Her commiti kısaltılmış hash ve mesaj ile tek satırda gösterir. Bunu `--graph` ile birleştirdiğinizde, dallanma ve birleşme yapısını terminal üzerinde ASCII sanat olarak görebilirsiniz — bu, projenin dallanma geçmişini anlamak için son derece faydalıdır.',
        '`-p` (patch) seçeneği, her commitin dosya farkını (diff) da gösterir. Bu, belirli bir committe tam olarak hangi satırların değiştiğini incelemenize olanak tanır. `git log -p --follow <dosya>` komutu ile belirli bir dosyanın tüm değişiklik geçmişini, yeniden adlandırmalar dahil takip edebilirsiniz.',
        'Filtreleme seçenekleri ile arama yapabilirsiniz: `--author` ile belirli bir yazara, `--since` / `--until` ile tarih aralığına, `--grep` ile commit mesajındaki anahtar kelimelere göre filtreleme yapabilirsiniz. Örneğin `git log --since="2 weeks ago" --author="elif"` son iki haftadaki kendi commitleriniizi gösterir.',
      ],
      tips: [
        '`git log --oneline --graph --all --decorate` komutu tüm dalların görsel haritasını verir.',
        '`git log --stat` komutu her committe hangi dosyaların değiştiğini ve ekleme/silme sayılarını gösterir.',
        'Çok uzun çıktı için `q` tuşuna basarak çıkabilirsin (pager modundan çıkış).',
      ],
      warnings: [
        'Büyük projelerde `git log` çok uzun çıktı üretebilir. Filtreleme seçeneklerini kullanarak daraltın.',
        '`git log` yerel deponuzdaki geçmişi gösterir. Uzak depodaki en güncel geçmiş için önce `git fetch` yapın.',
      ],
    },
  },

  'git-diff': {
    id: 'git-diff',
    name: 'git diff',
    category: 'Bilgi',
    syntax: {
      title: 'git diff',
      usage: [
        { command: 'git diff', description: 'Çalışma dizinindeki staging\'e eklenmemiş değişiklikleri gösterir.' },
        { command: 'git diff --staged', description: 'Staging area\'daki (commitlenmeyi bekleyen) değişiklikleri gösterir.' },
        { command: 'git diff <dosya>', description: 'Belirli bir dosyadaki değişiklikleri gösterir.' },
        { command: 'git diff <dal1>..<dal2>', description: 'İki dal arasındaki farkları karşılaştırır.' },
        { command: 'git diff <commit1>..<commit2>', description: 'İki commit arasındaki farkları gösterir.' },
        { command: 'git diff --stat', description: 'Değişiklik özetini istatistik formatında verir.' },
      ],
      terminalExample: [
        { text: '~/proje $ git diff src/utils/math.js', color: '#7EE787' },
        { text: 'diff --git a/src/utils/math.js b/src/utils/math.js', color: '#D4D4D4' },
        { text: 'index 7c35489..f8d3201 100644', color: '#D4D4D4' },
        { text: '--- a/src/utils/math.js', color: '#D4D4D4' },
        { text: '+++ b/src/utils/math.js', color: '#D4D4D4' },
        { text: '@@ -1,3 +1,5 @@', color: '#9AD3DA' },
        { text: '- const calculate = (a, b) => a + b;', color: '#F48771' },
        { text: '+ const calculate = (a, b) => {', color: '#7EE787' },
        { text: '+   if (typeof a !== "number") throw new Error("Invalid");', color: '#7EE787' },
        { text: '+   return a + b;', color: '#7EE787' },
        { text: '+ };', color: '#7EE787' },
      ],
    },
    explanation: {
      title: 'git diff Nedir?',
      paragraphs: [
        '`git diff` komutu, dosyalar arasındaki farkları satır satır gösterir. Çıktıda eklenen satırlar `+` işareti ve yeşil renkle, silinen satırlar `-` işareti ve kırmızı renkle gösterilir. Bu komut, commit yapmadan önce yaptığınız değişiklikleri gözden geçirmek için en temel araçtır.',
        'Parametresiz `git diff` komutu, çalışma dizininiz ile staging area arasındaki farkları gösterir — yani henüz `git add` ile staging\'e eklenmemiş değişiklikleri. `--staged` (veya `--cached`) seçeneği ise staging area ile son commit arasındaki farkları gösterir — yani bir sonraki commite dahil edilecek değişiklikleri.',
        'İki dal arasındaki tüm farkları görmek için `git diff main..feature` sözdizimini kullanabilirsiniz. Bu, code review sürecinde veya bir özellik dalını birleştirmeden önce değişikliklerin kapsamını anlamak için çok faydalıdır. `--stat` seçeneğiyle kombinleyerek sadece değişen dosyaların listesini ve ekleme/silme sayılarını görebilirsiniz.',
        '`git diff` çıktısı Unix "unified diff" formatındadır. `@@` satırları "hunk header" olarak adlandırılır ve değişikliğin dosyada hangi satırlarda olduğunu bildirir. Bağlam satırları (değişmeyen) da gösterilerek değişikliğin yorumlanması kolaylaştırılır.',
      ],
      tips: [
        '`git diff --word-diff` komutu satır yerine kelime bazında farkları gösterir — uzun satırlar için daha okunaklıdır.',
        '`git diff HEAD` komutu hem staged hem de unstaged tüm değişiklikleri son commit ile karşılaştırır.',
        'Dış diff araçları (VS Code, Meld, Beyond Compare) için `git difftool` komutunu kullanabilirsiniz.',
      ],
      warnings: [
        '`git diff` sadece izlenen (tracked) dosyaları karşılaştırır. Yeni dosyalar (untracked) diff çıktısında görünmez.',
        'Binary dosyalardaki farklar metin olarak gösterilemez, sadece "Binary files differ" mesajı verilir.',
      ],
    },
  },

  'git-stash': {
    id: 'git-stash',
    name: 'git stash',
    category: 'Diğer',
    syntax: {
      title: 'git stash',
      usage: [
        { command: 'git stash', description: 'Çalışma dizinindeki ve staging\'deki değişiklikleri geçici olarak saklar.' },
        { command: 'git stash push -m "mesaj"', description: 'Stash\'e açıklayıcı bir mesaj ekleyerek saklar.' },
        { command: 'git stash pop', description: 'En son saklanan değişiklikleri geri yükler ve stash\'ten siler.' },
        { command: 'git stash apply', description: 'En son stash\'i geri yükler ama stash listesinde tutar.' },
        { command: 'git stash list', description: 'Tüm saklanan değişiklik setlerini listeler.' },
        { command: 'git stash drop stash@{n}', description: 'Belirtilen stash\'i listeden siler.' },
        { command: 'git stash clear', description: 'Tüm stash kayıtlarını siler.' },
      ],
      terminalExample: [
        { text: '~/proje $ git stash push -m "db config değişiklikleri"', color: '#7EE787' },
        { text: 'Saved working directory and index state On main: db config değişiklikleri', color: '#E0B737' },
        { text: '', color: '#D4D4D4' },
        { text: '~/proje $ git stash list', color: '#D4D4D4' },
        { text: 'stash@{0}: On main: db config değişiklikleri', color: '#9AD3DA' },
        { text: 'stash@{1}: WIP on main: a1b2c3d initial setup', color: '#9AD3DA' },
        { text: '', color: '#D4D4D4' },
        { text: '~/proje $ git stash pop', color: '#7EE787' },
        { text: 'On branch main', color: '#D4D4D4' },
        { text: 'Changes not staged for commit:', color: '#E0B737' },
        { text: '  modified:   src/config/db.js', color: '#F48771' },
        { text: 'Dropped refs/stash@{0}', color: '#E0B737' },
      ],
    },
    explanation: {
      title: 'git stash Nedir?',
      paragraphs: [
        '`git stash` komutu, henüz commit etmeye hazır olmayan değişikliklerinizi geçici bir alana "saklamanıza" olanak tanır. Bu, çalışma dizininizi temizlemiş olur ve dal değiştirme, acil düzeltme yapma veya başka biri\'nin kodunu inceleme gibi işlemleri güvenle gerçekleştirebilirsiniz. Stash\'lenen değişiklikler istediğiniz zaman geri yüklenebilir.',
        'Stash bir yığın (stack) yapısında çalışır — LIFO (Last In, First Out) prensibiyle. En son saklanan değişiklik en üstte durur. `pop` komutu en üstteki değişikliği geri yükler ve yığından kaldırır, `apply` ise geri yükler ama yığında tutar (birden fazla dala aynı değişiklikleri uygulamak istediğinizde faydalıdır).',
        '`push -m "mesaj"` ile stash\'lerinize açıklayıcı mesajlar eklemek iyi bir pratiktir. Birden fazla stash biriktirdiğinizde, mesajsız stash kayıtları arasında hangisinin ne olduğunu anlamak zorlaşır. `git stash list` ile kaydedilen tüm stash\'lerin listesini görebilirsiniz.',
        'Varsayılan olarak `git stash` sadece izlenen (tracked) dosyalardaki değişiklikleri saklar. Yeni oluşturulmuş (untracked) dosyaları da dahil etmek için `git stash -u` (veya `--include-untracked`) seçeneğini kullanın. `.gitignore`\'da yer alan dosyaları bile dahil etmek isterseniz `git stash -a` (--all) kullanabilirsiniz.',
      ],
      tips: [
        '`git stash -u` ile untracked dosyaları da saklayabilirsiniz.',
        'Stash\'ler daldan bağımsızdır — bir dalda saklananı başka bir dalda geri yükleyebilirsiniz.',
        '`git stash show -p stash@{0}` komutu ile stash\'in içeriğini geri yüklemeden önce inceleyebilirsiniz.',
      ],
      warnings: [
        'Stash çakışmalara neden olabilir. Geri yüklediğiniz dal farklı değişiklikler içeriyorsa çakışmaları çözmeniz gerekir.',
        '`git stash clear` tüm stash kayıtlarını geri dönüşümsüz olarak siler. Dikkatli kullanın.',
      ],
    },
  },

  'git-checkout': {
    id: 'git-checkout',
    name: 'git checkout',
    category: 'Navigasyon',
    syntax: {
      title: 'git checkout',
      usage: [
        { command: 'git checkout <dal>', description: 'Belirtilen dala geçiş yapar ve çalışma dizinini günceller.' },
        { command: 'git checkout -b <yeni-dal>', description: 'Yeni bir dal oluşturur ve doğrudan o dala geçiş yapar.' },
        { command: 'git checkout -- <dosya>', description: 'Dosyadaki kaydedilmemiş değişiklikleri geri alır (son commite döner).' },
        { command: 'git checkout <commit-hash>', description: '"Detached HEAD" modunda belirli bir commite gider.' },
        { command: 'git checkout -b <dal> origin/<dal>', description: 'Uzak dala dayalı yerel dal oluşturup geçiş yapar.' },
      ],
      terminalExample: [
        { text: '~/proje $ git branch', color: '#D4D4D4' },
        { text: '* main', color: '#7EE787' },
        { text: '  feature/search', color: '#D4D4D4' },
        { text: '', color: '#D4D4D4' },
        { text: '~/proje $ git checkout feature/search', color: '#7EE787' },
        { text: "Switched to branch 'feature/search'", color: '#E0B737' },
        { text: '', color: '#D4D4D4' },
        { text: '~/proje $ git checkout -b hotfix/navbar', color: '#7EE787' },
        { text: "Switched to a new branch 'hotfix/navbar'", color: '#E0B737' },
      ],
    },
    explanation: {
      title: 'git checkout Nedir?',
      paragraphs: [
        '`git checkout` komutu, Git\'te dallar arasında geçiş yapmak ve çalışma dizinindeki dosyaları geri yüklemek için kullanılan çok amaçlı bir komuttur. Bir dala checkout yaptığınızda, Git çalışma dizininizdeki dosyaları o dalın en son commit\'indeki duruma günceller ve HEAD işaretçisini o dala yönlendirir.',
        '`-b` seçeneği ile dal oluşturma ve geçiş yapma işlemini tek bir komutta birleştirebilirsiniz. `git checkout -b feature/login` komutu, `git branch feature/login` ve `git checkout feature/login` komutlarının kısayoludur. Bu, yeni özellik geliştirmeye başlamanın en yaygın yoludur.',
        '`git checkout -- <dosya>` kullanımı ile dosyadaki staging\'e eklenmemiş değişiklikleri geri alabilirsiniz. Bu işlem, dosyayı son commit\'teki haline döndürür. Dikkat: Bu işlem geri alınamaz — dosyadaki çalışmanız kalıcı olarak kaybolur.',
        'Git 2.23 sürümünden itibaren `git checkout` komutunun görevleri iki yeni komuta ayrılmıştır: `git switch` (dal değiştirme) ve `git restore` (dosya geri yükleme). Bu yeni komutlar daha açık ve anlaşılır bir arayüz sunar. Ancak `git checkout` hâlâ tam olarak desteklenmektedir ve çoğu geliştirici tarafından kullanılmaya devam etmektedir.',
      ],
      tips: [
        '`git checkout -` komutu ile bir önceki dala hızlıca geri dönebilirsiniz (Linux\'taki `cd -` gibi).',
        '`git switch` (Git 2.23+) komutu dal değiştirme için daha güvenli bir alternatiftir.',
        'Kaydedilmemiş değişikliklerle dal değiştirmeniz gerekiyorsa, önce `git stash` kullanın.',
      ],
      warnings: [
        '`git checkout -- <dosya>` ile geri alınan değişiklikler kurtarılamaz. Bu işlem geri dönüşümsüzdür.',
        'Detached HEAD modunda commit yapmak, dalı kaybetme riskini artırır. Bu moddan çıkmadan önce bir dal oluşturun.',
      ],
    },
  },
};

export default gitCommandsData;
