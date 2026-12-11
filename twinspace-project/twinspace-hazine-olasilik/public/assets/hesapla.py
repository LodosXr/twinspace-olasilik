# =============================================================================
# Olasılık Hesaplayıcı - Basit Sürüm
# eTwinning TwinSpace Projesi: Hazine Sandığı — Kod & Olasılık
#
# ÖĞRENCİ TALİMATI:
# 1. Bu dosyayı bilgisayarına kaydet (hesapla.py)
# 2. Sadece aşağıdaki iki sayıyı değiştir:
#    - istenen: kaç sonuç isteniyor? (örnek: zarın 6'sı = 1)
#    - toplam: toplam kaç sonuç var? (örnek: zarın 6 yüzü = 6)
# 3. Programı çalıştır.
# 4. Oluşan sonuc.txt dosyasını TwinSpace studyo sayfasına yapıştır/gir.
# =============================================================================

import random

# --- ÖĞRENCİ SADECE BU İKİ SAYIYI DEĞİŞTİREBILIR ---
istenen = 1     # örnek: zar atınca 6 gelmesini istiyorsak 1 yaz
toplam = 6      # örnek: zarın toplam yüzü 6 ise 6 yaz
# -----------------------------------------------------

deney = 1000    # kaç kez denensin (değiştirmeyin)
teorik = (istenen / toplam) * 100
basari = 0

for i in range(deney):
    sonuc = random.randint(1, toplam)
    if sonuc == istenen:
        basari = basari + 1

deneysel = (basari / deney) * 100

print("Teorik Olasilik: %" + str(round(teorik, 2)))
print("Deney Sonucu: %" + str(round(deneysel, 2)))
print("Basari Sayisi: " + str(basari) + " / " + str(deney))

# Sonucu dosyaya kaydet
with open("sonuc.txt", "w", encoding="utf-8") as dosya:
    dosya.write("Teorik: %" + str(round(teorik, 2)) + "\n")
    dosya.write("Deney: %" + str(round(deneysel, 2)) + "\n")
    dosya.write("Basari: " + str(basari) + " / " + str(deney) + "\n")

print("")
print("Bitti! sonuc.txt dosyasi olustu. Bunu TwinSpace'e girin.")
