# Vercel Yükleme Rehberi

Bu rehber, TwinSpace Olasılık Laboratuvarı projesini Vercel'e yüklemek için adım adım talimatlar içerir.

---

## 📋 Ön Hazırlık

### Gerekli Hesaplar
- [x] GitHub hesabı (https://github.com/signup)
- [x] Vercel hesabı (https://vercel.com/signup)

---

## Adım 1: GitHub'a Yükleme

### 1.1. GitHub Repository Oluşturma

1. [github.com](https://github.com) adresine gidin ve giriş yapın
2. Sağ üst köşedeki **+** butonuna tıklayın → **New repository**
3. Repository adı girin (örneğin: `twinspace-olasilik-laboratuvari`)
4. **Public** seçeneğini seçin
5. **Create repository** butonuna tıklayın

### 1.2. Git Komutları ile Yükleme

Windows PowerShell veya Command Prompt'ta şu komutları çalıştırın:

```bash
# Proje klasörüne gidin
cd "C:\Users\guven\OneDrive\Desktop\Varsayılan Proje"

# Git'i başlatın
git init

# Tüm dosyaları ekleyin
git add .

# İlk commit'i oluşturun
git commit -m "İlk commit: TwinSpace Olasılık Laboratuvarı"

# Ana branch'i main olarak ayarlayın
git branch -M main

# GitHub repository'nizi ekleyin
# KULLANICI_ADINIZ ve REPO_ADINIZ kısımlarını kendi bilgilerinizle değiştirin
git remote add origin https://github.com/KULLANICI_ADINIZ/REPO_ADINIZ.git

# Kodları GitHub'a gönderin
git push -u origin main
```

**Not:** İlk push işlemi sırasında GitHub kullanıcı adı ve şifreniz (veya Personal Access Token) istenebilir.

---

## Adım 2: Vercel'e Yükleme

### 2.1. Vercel'e GitHub ile Giriş

1. [vercel.com](https://vercel.com) adresine gidin
2. **"Continue with GitHub"** butonuna tıklayın
3. GitHub hesabınızla yetkilendirme yapın

### 2.2. Yeni Proje Oluşturma

1. **"Add New..."** → **"Project"** seçeneğine tıklayın
2. GitHub repository listenizden projenizi bulun
3. Repository'nin yanındaki **"Import"** butonuna tıklayın

### 2.3. Proje Ayarları

**Configure Project** sayfasında şu ayarları yapın:

| Ayar | Değer |
|------|-------|
| Project Name | `twinspace-olasilik` (veya istediğiniz bir isim) |
| Framework Preset | **Other** |
| Root Directory | `./` (varsayılan) |
| Build Command | (boş bırakın) |
| Output Directory | `.` (nokta) |

**Environment Variables** kısmına ekleyin:
- Tek tek çevre değişkeni eklemeye gerek yok (proje statik)

### 2.4. Deploy Etme

1. **"Deploy"** butonuna tıklayın
2. Vercel projenizi derleyecek ve yayınlamaya başlayacak
3. İşlem genellikle 1-2 dakika sürer

### 2.5. Deploy Sonrası

Deploy tamamlandığında:
- ✅ Yeşil bir "Ready" ikonu göreceksiniz
- 🔗 Projenizin URL'si: `https://twinspace-olasilik.vercel.app`

---

## Adım 3: Okul Linklerini Paylaşma

Deploy tamamlandıktan sonra her okul için şu linkleri paylaşabilirsiniz:

```
Okul 1 (Çınar Anadolu Lisesi):
https://twinspace-olasilik.vercel.app/?school=1

Okul 2 (Lycée Louis Armand):
https://twinspace-olasilik.vercel.app/?school=2

Okul 3 (Kocaeli Fen Lisesi):
https://twinspace-olasilik.vercel.app/?school=3

Okul 4 (Eskişehir 19 Mayıs Anadolu Lisesi):
https://twinspace-olasilik.vercel.app/?school=4

Okul 5 (Gravina High School):
https://twinspace-olasilik.vercel.app/?school=5
```

**Önemli:** `twinspace-olasilik` kısmını kendi proje adınızla değiştirin.

---

## Adım 4: Domain Ayarlama (İsteğe Bağlı)

Eğer kendi domain'inizi kullanmak isterseniz:

1. Vercel dashboard'da projenizi açın
2. **Settings** → **Domains** sekmesine gidin
3. Domain adresinizi girin (örneğin: `olasilik.okuladi.com`)
4. DNS ayarlarını Vercel'in gösterdiği şekilde domain sağlayıcınızda yapın

---

## 🔄 Güncelleme Yapma

Kodda değişiklik yaptığınızda:

```bash
# Değişiklikleri ekle
git add .

# Commit yap
git commit -m "Açıklama"

# GitHub'a gönder
git push
```

Vercel otomatik olarak değişiklikleri algılar ve tekrar deploy eder.

---

## 🛠️ Sorun Giderme

### Git Push Başarısız Olursa

Eğer `git push` komutu başarısız olursa:

```bash
# Ana branch'i zorla ayarla
git branch -M main

# Remote URL'i kontrol et
git remote -v

# Eğer yanlışsa, tekrar ekle
git remote set-url origin https://github.com/KULLANICI_ADINIZ/REPO_ADINIZ.git
```

### Vercel Deploy Hatası

Eğer deploy başarısız olursa:
1. Vercel dashboard'da **"Deployments"** sekmesine gidin
2. Hatalı deploy'in detaylarına tıklayın
3. Hata mesajını kontrol edin
4. Genellikle dosya yolu veya build command hatası olur

### Sayfa Açılmıyor

Eğer site açılmıyorsa:
1. Vercel dashboard'da projenin **"Settings"** sekmesine gidin
2. **"Build & Development"** kısmında:
   - Build Command: (boş)
   - Output Directory: `.`
3. Değişiklikleri kaydedin ve tekrar deploy edin

---

## 📞 Yardım

Eğer sorun yaşarsanız:
- Vercel dokümantasyonu: https://vercel.com/docs
- GitHub dokümantasyonu: https://docs.github.com

---

## ✅ Kontrol Listesi

- [ ] GitHub repository oluşturuldu
- [ ] Git ile kodlar GitHub'a yüklendi
- [ ] Vercel'e GitHub ile giriş yapıldı
- [ ] Vercel'e proje import edildi
- [ ] Deploy başarıyla tamamlandı
- [ ] Okul linkleri test edildi
- [ ] Her okula doğru link gönderildi
