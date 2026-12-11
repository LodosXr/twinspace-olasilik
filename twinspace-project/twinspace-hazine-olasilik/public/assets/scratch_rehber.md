# Scratch Rehberi — 7 Blokluk Adım Adım Mantık

Öğrenci Scratch'te sadece aşağıdaki sırayı kurar. Karmaşık bir şey yok.

## Gerekli Değişkenler
Oluştur: `istenen`, `toplam`, `teorik`, `deney`, `basari`, `deneysel`

## Blok Sırası (Yeşil Bayrağa Tıklandığında)

1. `istenen = 1` ata
2. `toplam = 6` ata
3. `teorik = (istenen / toplam) * 100` hesapla ve ekrana yaz
4. `Sor: "Kaç deney yapmak istersin?"` → cevabı `deney` değişkenine ata
5. `basari = 0` ata
6. `deney kadar tekrarla` içinde:
     - `rastgele = 1 ile 6 arasında bir sayı seç`
     - `Eğer rastgele = istenen ise` → `basari = basari + 1`
7. `deneysel = (basari / deney) * 100` hesapla
8. Ekrana şunları yaz:
   - `"Teorik: %XX"`
   - `"Deney: %XX"`

## Bitiş
- Scratch projesini kaydet ve paylaşım linkini kopyala.
- TwinSpace Studyosu'ndaki Scratch kutusuna linki yapıştır.

Kullanılan bloklar: değişken ayarla, sor–cevapla, rastgele seç, tekrala, eğer/sonra, ekrana yaz. Sadece bunlar.
