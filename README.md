# TwinSpace Olasılık Laboratuvarı

5 okulun 14 grubunun birlikte çalıştığı olasılık ve kodlama projesi için interaktif dashboard.

## 📋 Okullar ve Gruplar

| Okul ID | Türkçe İsim | İngilizce İsim | Gruplar |
|---------|-------------|---------------|---------|
| 1 | Çınar Anadolu Lisesi | Çınar High School | 1, 2, 3 |
| 2 | Lycée Louis Armand | Lycée Louis Armand | 4, 5 |
| 3 | Kocaeli Fen Lisesi | Kocaeli Science High School | 6, 7, 8, 9 |
| 4 | Eskişehir 19 Mayıs Anadolu Lisesi | Eskişehir 19 Mayıs High School | 10 |
| 5 | Gravina High School | Gravina High School | 11, 12, 13, 14 |

## 🔐 Şifreler

| Okul | Şifre |
|------|-------|
| Okul 1 | okul1 |
| Okul 2 | okul2 |
| Okul 3 | okul3 |
| Okul 4 | okul4 |
| Okul 5 | okul5 |

## 🌐 Okul Bağlantıları

Her okul için doğrudan erişim linkleri (Vercel deploy edildikten sonra):

```
https://proje-adiniz.vercel.app/?school=1  → Çınar Anadolu Lisesi
https://proje-adiniz.vercel.app/?school=2  → Lycée Louis Armand
https://proje-adiniz.vercel.app/?school=3  → Kocaeli Fen Lisesi
https://proje-adiniz.vercel.app/?school=4  → Eskişehir 19 Mayıs Anadolu Lisesi
https://proje-adiniz.vercel.app/?school=5  → Gravina High School
```

## 🚀 Yerel Çalıştırma

1. Dosyayı tarayıcıda açın:
   ```bash
   # Windows
   start TwinSpace_Dashboard.html

   # macOS/Linux
   open TwinSpace_Dashboard.html
   ```

2. Veya Python ile basit bir sunucu başlatın:
   ```bash
   python -m http.server 8080
   # Sonra tarayıcıda: http://localhost:8080/TwinSpace_Dashboard.html
   ```

## 📤 Vercel'e Yükleme

### Adım 1: GitHub'a Yükleme

1. GitHub'da yeni bir repository oluşturun
2. Terminal'de proje klasörüne gidin:
   ```bash
   cd "C:\Users\guven\OneDrive\Desktop\Varsayılan Proje"
   ```
3. Git'i başlatın:
   ```bash
   git init
   git add .
   git commit -m "İlk commit: TwinSpace Olasılık Laboratuvarı"
   ```
4. GitHub repository'nizi ekleyin ve push edin:
   ```bash
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADINIZ/REPO_ADINIZ.git
   git push -u origin main
   ```

### Adım 2: Vercel'e Yükleme

1. [vercel.com](https://vercel.com) adresine gidin ve GitHub ile giriş yapın
2. "Add New Project" butonuna tıklayın
3. GitHub repository'nizi seçin
4. "Framework Preset" olarak "Other" seçin
5. "Build and Output Settings" kısmında:
   - Build Command: (boş bırakın)
   - Output Directory: `.` (nokta)
6. "Deploy" butonuna tıklayın

### Adım 3: Linkleri Paylaşma

Deploy tamamlandıktan sonra her okul için aşağıdaki formatta linkleri paylaşabilirsiniz:

```
https://proje-adiniz.vercel.app/?school=1
https://proje-adiniz.vercel.app/?school=2
...
```

## 🎯 Özellikler

- ✅ 5 tur olasılık sorusu
- ✅ Scratch algoritma doğrulama
- ✅ Python kodlama görevi
- ✅ Sertifika oluşturma
- ✅ Türkçe/İngilizce dil desteği
- ✅ Koyu/Açık tema
- ✅ Yerel veri saklama (localStorage)

## 📝 Teknik Detaylar

- Tek dosya HTML (CSS ve JS dahil)
- Harici bağımlılık yok
- React/Angular/Vue gerekmez
- Server gerektirmez (statik site)

## 📄 Lisans

Bu proje TwinSpace Olasılık & Kodlama Projesi için hazırlanmıştır.
