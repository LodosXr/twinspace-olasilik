export interface ChallengeItem {
  /** Teorik hedef: kaç nesne istenen */
  t: number
  /** Toplam nesne sayısı */
  n: number
  /** Soru metni (TR) */
  q: string
  /** Soru metni (EN) */
  qEn: string
  /** Görev türü: 'marble' | 'dice' | 'cards' | 'key' */
  type: "marble" | "dice" | "cards" | "key"
  /** Renkli taş senaryosu için renkler */
  a?: string
  b?: string
  c?: string
  /** Her renkten adet */
  ca?: number
  cb?: number
  cc?: number
  /** Zar senaryosu için sonuç kümesi */
  dice?: number[]
  /** Kart senaryosu için toplam kart ve �it kartlar */
  cards?: number
  hits?: number[]
  /** Altın anahtar senaryosu için ikili dağılım */
  keyA?: string
  keyB?: string
  keyCa?: number
  keyCb?: number
}

export interface GroupChallengeSet {
  grupId: number
  schoolId: number
  schoolName: string
  rounds: ChallengeItem[]
}

// 70 benzersiz görev (14 grup × 5 tur)
// Kaynak yapı: Hazine Sandığı orijinal roundConfigs

const ROUND_TITLES_TR = [
  "Renkli Taşlar",
  "Altın Anahtarlar",
  "Zar & Sayı Kartları",
  "Meyve Sepeti",
  "Final Sandığı",
]

const ROUND_TITLES_EN = [
  "Colored Stones",
  "Golden Keys",
  "Dice & Number Cards",
  "Fruit Basket",
  "Final Chest",
]

export const GROUP_CHALLENGES: GroupChallengeSet[] = [
  {
    grupId: 1,
    schoolId: 1,
    schoolName: "Okul 1",
    rounds: [
      {
        t: 5, n: 10,
        q: "Kırmızı taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a red stone?",
        type: "marble",
        a: "red", b: "blue", c: "yellow", ca: 5, cb: 3, cc: 2,
      },
      {
        t: 2, n: 8,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 2, keyCb: 6,
      },
      {
        t: 3, n: 6,
        q: "Standart zarda ÇİFT sayı (2, 4, 6) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of rolling an EVEN number (2, 4, 6) on a standard die?",
        type: "dice",
        dice: [2, 4, 6],
      },
      {
        t: 7, n: 10,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 4, cb: 3, cc: 3,
      },
      {
        t: 3, n: 20,
        q: "Final sandığında Elmas çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Diamond in the final chest?",
        type: "marble",
        a: "diamond", b: "rock", ca: 3, cb: 17,
      },
    ],
  },
  {
    grupId: 2,
    schoolId: 1,
    schoolName: "Okul 1",
    rounds: [
      {
        t: 3, n: 10,
        q: "Mavi taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a blue stone?",
        type: "marble",
        a: "blue", b: "red", c: "green", ca: 3, cb: 4, cc: 3,
      },
      {
        t: 6, n: 8,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 6, keyCb: 2,
      },
      {
        t: 3, n: 6,
        q: "Standart zarda TEK sayı (1, 3, 5) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of rolling an ODD number (1, 3, 5) on a standard die?",
        type: "dice",
        dice: [1, 3, 5],
      },
      {
        t: 6, n: 10,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 2, cb: 4, cc: 4,
      },
      {
        t: 4, n: 20,
        q: "Final sandığında Elmas çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Diamond in the final chest?",
        type: "marble",
        a: "diamond", b: "rock", ca: 4, cb: 16,
      },
    ],
  },
  {
    grupId: 3,
    schoolId: 1,
    schoolName: "Okul 1",
    rounds: [
      {
        t: 4, n: 10,
        q: "Sarı taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a yellow stone?",
        type: "marble",
        a: "yellow", b: "purple", c: "blue", ca: 4, cb: 4, cc: 2,
      },
      {
        t: 1, n: 4,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 1, keyCb: 3,
      },
      {
        t: 3, n: 6,
        q: "Standart zarda 3'ten BÜYÜK (4, 5, 6) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of rolling GREATER THAN 3 (4, 5, 6) on a standard die?",
        type: "dice",
        dice: [4, 5, 6],
      },
      {
        t: 8, n: 10,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 5, cb: 3, cc: 2,
      },
      {
        t: 5, n: 20,
        q: "Final sandığında Elmas çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Diamond in the final chest?",
        type: "marble",
        a: "diamond", b: "rock", ca: 5, cb: 15,
      },
    ],
  },
  {
    grupId: 4,
    schoolId: 2,
    schoolName: "Okul 2",
    rounds: [
      {
        t: 6, n: 10,
        q: "Yeşil taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a green stone?",
        type: "marble",
        a: "green", b: "red", c: "yellow", ca: 6, cb: 2, cc: 2,
      },
      {
        t: 3, n: 4,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 3, keyCb: 1,
      },
      {
        t: 3, n: 6,
        q: "Standart zarda 4'ten KÜÇÜK (1, 2, 3) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of rolling LESS THAN 4 (1, 2, 3) on a standard die?",
        type: "dice",
        dice: [1, 2, 3],
      },
      {
        t: 5, n: 10,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 3, cb: 2, cc: 5,
      },
      {
        t: 2, n: 20,
        q: "Final sandığında Elmas çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Diamond in the final chest?",
        type: "marble",
        a: "diamond", b: "rock", ca: 2, cb: 18,
      },
    ],
  },
  {
    grupId: 5,
    schoolId: 2,
    schoolName: "Okul 2",
    rounds: [
      {
        t: 2, n: 10,
        q: "Mor taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a purple stone?",
        type: "marble",
        a: "purple", b: "blue", c: "red", ca: 2, cb: 5, cc: 3,
      },
      {
        t: 4, n: 8,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 4, keyCb: 4,
      },
      {
        t: 3, n: 6,
        q: "Standart zarda ASAL sayı (2, 3, 5) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of rolling a PRIME number (2, 3, 5) on a standard die?",
        type: "dice",
        dice: [2, 3, 5],
      },
      {
        t: 9, n: 10,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 4, cb: 5, cc: 1,
      },
      {
        t: 6, n: 20,
        q: "Final sandığında Yıldız çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Star in the final chest?",
        type: "marble",
        a: "star", b: "cloud", ca: 6, cb: 14,
      },
    ],
  },
  {
    grupId: 6,
    schoolId: 2,
    schoolName: "Okul 2",
    rounds: [
      {
        t: 7, n: 10,
        q: "Kırmızı taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a red stone?",
        type: "marble",
        a: "red", b: "green", c: "yellow", ca: 7, cb: 2, cc: 1,
      },
      {
        t: 3, n: 5,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 3, keyCb: 2,
      },
      {
        t: 4, n: 10,
        q: "1–10 arası kartlarda 6'dan BÜYÜK (7, 8, 9, 10) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing GREATER THAN 6 (7, 8, 9, 10) from cards 1–10?",
        type: "cards",
        cards: 10,
        hits: [7, 8, 9, 10],
      },
      {
        t: 4, n: 10,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 2, cb: 2, cc: 6,
      },
      {
        t: 7, n: 20,
        q: "Final sandığında Yıldız çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Star in the final chest?",
        type: "marble",
        a: "star", b: "cloud", ca: 7, cb: 13,
      },
    ],
  },
  {
    grupId: 7,
    schoolId: 3,
    schoolName: "Okul 3",
    rounds: [
      {
        t: 1, n: 5,
        q: "Sarı taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a yellow stone?",
        type: "marble",
        a: "yellow", b: "blue", c: "red", ca: 1, cb: 2, cc: 2,
      },
      {
        t: 2, n: 5,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 2, keyCb: 3,
      },
      {
        t: 3, n: 10,
        q: "1–10 arası kartlarda 3'e BÖLÜNEN (3, 6, 9) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing DIVISIBLE BY 3 (3, 6, 9) from cards 1–10?",
        type: "cards",
        cards: 10,
        hits: [3, 6, 9],
      },
      {
        t: 3, n: 5,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 2, cb: 1, cc: 2,
      },
      {
        t: 8, n: 20,
        q: "Final sandığında Yıldız çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Star in the final chest?",
        type: "marble",
        a: "star", b: "cloud", ca: 8, cb: 12,
      },
    ],
  },
  {
    grupId: 8,
    schoolId: 3,
    schoolName: "Okul 3",
    rounds: [
      {
        t: 3, n: 5,
        q: "Mavi taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a blue stone?",
        type: "marble",
        a: "blue", b: "yellow", c: "green", ca: 3, cb: 1, cc: 1,
      },
      {
        t: 4, n: 5,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 4, keyCb: 1,
      },
      {
        t: 2, n: 10,
        q: "1–10 arası kartlarda 5'e BÖLÜNEN (5, 10) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing DIVISIBLE BY 5 (5, 10) from cards 1–10?",
        type: "cards",
        cards: 10,
        hits: [5, 10],
      },
      {
        t: 4, n: 5,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 1, cb: 3, cc: 1,
      },
      {
        t: 9, n: 20,
        q: "Final sandığında Yıldız çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Star in the final chest?",
        type: "marble",
        a: "star", b: "cloud", ca: 9, cb: 11,
      },
    ],
  },
  {
    grupId: 9,
    schoolId: 3,
    schoolName: "Okul 3",
    rounds: [
      {
        t: 2, n: 5,
        q: "Yeşil taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a green stone?",
        type: "marble",
        a: "green", b: "purple", c: "yellow", ca: 2, cb: 2, cc: 1,
      },
      {
        t: 4, n: 10,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 4, keyCb: 6,
      },
      {
        t: 6, n: 10,
        q: "1–10 arası kartlarda 4'ten BÜYÜK gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing GREATER THAN 4 (5, 6, 7, 8, 9, 10) from cards 1–10?",
        type: "cards",
        cards: 10,
        hits: [5, 6, 7, 8, 9, 10],
      },
      {
        t: 2, n: 5,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 1, cb: 1, cc: 3,
      },
      {
        t: 11, n: 20,
        q: "Final sandığında Yıldız çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Star in the final chest?",
        type: "marble",
        a: "star", b: "cloud", ca: 11, cb: 9,
      },
    ],
  },
  {
    grupId: 10,
    schoolId: 4,
    schoolName: "Okul 4",
    rounds: [
      {
        t: 4, n: 5,
        q: "Kırmızı taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a red stone?",
        type: "marble",
        a: "red", b: "blue", c: "yellow", ca: 4, cb: 1, cc: 0,
      },
      {
        t: 1, n: 5,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 1, keyCb: 4,
      },
      {
        t: 4, n: 8,
        q: "1–8 arası çarkta TEK sayı gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of spinning an ODD number on a 1–8 wheel?",
        type: "cards",
        cards: 8,
        hits: [1, 3, 5, 7],
      },
      {
        t: 3, n: 4,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 1, cb: 2, cc: 1,
      },
      {
        t: 12, n: 20,
        q: "Final sandığında Yıldız çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Star in the final chest?",
        type: "marble",
        a: "star", b: "cloud", ca: 12, cb: 8,
      },
    ],
  },
  {
    grupId: 11,
    schoolId: 4,
    schoolName: "Okul 4",
    rounds: [
      {
        t: 1, n: 4,
        q: "Mor taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a purple stone?",
        type: "marble",
        a: "purple", b: "green", c: "blue", ca: 1, cb: 2, cc: 1,
      },
      {
        t: 4, n: 5,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 4, keyCb: 1,
      },
      {
        t: 2, n: 8,
        q: "1–8 arası çarkta 6'dan BÜYÜK (7, 8) gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of spinning GREATER THAN 6 (7, 8) on a 1–8 wheel?",
        type: "cards",
        cards: 8,
        hits: [7, 8],
      },
      {
        t: 4, n: 8,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 2, cb: 2, cc: 4,
      },
      {
        t: 13, n: 20,
        q: "Final sandığında Elmas çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Diamond in the final chest?",
        type: "marble",
        a: "diamond", b: "rock", ca: 13, cb: 7,
      },
    ],
  },
  {
    grupId: 12,
    schoolId: 4,
    schoolName: "Okul 4",
    rounds: [
      {
        t: 3, n: 4,
        q: "Mavi taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a blue stone?",
        type: "marble",
        a: "blue", b: "red", c: "yellow", ca: 3, cb: 1, cc: 0,
      },
      {
        t: 6, n: 10,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 6, keyCb: 4,
      },
      {
        t: 4, n: 5,
        q: "1–5 arası kartlarda 1'den BÜYÜK gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing GREATER THAN 1 (2, 3, 4, 5) from cards 1–5?",
        type: "cards",
        cards: 5,
        hits: [2, 3, 4, 5],
      },
      {
        t: 2, n: 8,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 1, cb: 1, cc: 6,
      },
      {
        t: 14, n: 20,
        q: "Final sandığında Yıldız çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Star in the final chest?",
        type: "marble",
        a: "star", b: "cloud", ca: 14, cb: 6,
      },
    ],
  },
  {
    grupId: 13,
    schoolId: 5,
    schoolName: "Okul 5",
    rounds: [
      {
        t: 8, n: 10,
        q: "Yeşil taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a green stone?",
        type: "marble",
        a: "green", b: "blue", c: "red", ca: 8, cb: 1, cc: 1,
      },
      {
        t: 1, n: 10,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 1, keyCb: 9,
      },
      {
        t: 2, n: 4,
        q: "1–4 arası çarkta ÇİFT sayı gelme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of spinning an EVEN number on a 1–4 wheel?",
        type: "cards",
        cards: 4,
        hits: [2, 4],
      },
      {
        t: 3, n: 10,
        q: "Sepette Elma VEYA Muz çekme olasılığı toplam yüzde kaçtır?",
        qEn: "What is the total probability of drawing an Apple OR Banana from the basket?",
        type: "marble",
        a: "apple", b: "banana", c: "grape", ca: 1, cb: 2, cc: 7,
      },
      {
        t: 15, n: 20,
        q: "Final sandığında Elmas çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Diamond in the final chest?",
        type: "marble",
        a: "diamond", b: "rock", ca: 15, cb: 5,
      },
    ],
  },
  {
    grupId: 14,
    schoolId: 5,
    schoolName: "Okul 5",
    rounds: [
      {
        t: 9, n: 10,
        q: "Sarı taş çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a yellow stone?",
        type: "marble",
        a: "yellow", b: "purple", c: "blue", ca: 9, cb: 1, cc: 0,
      },
      {
        t: 4, n: 5,
        q: "Altın anahtar çekme olasılığı yüzde kaçtır?",
        qEn: "What is the probability of drawing a golden key?",
        type: "key",
        keyA: "gold", keyB: "iron", keyCa: 4, keyCb: 1,
      },
      {
        t: 6, n: 20,
        q: "Final sandığında Yıldız çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Star in the final chest?",
        type: "marble",
        a: "star", b: "cloud", ca: 6, cb: 14,
      },
      {
        t: 4, n: 20,
        q: "Final sandığında Elmas çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Diamond in the final chest?",
        type: "marble",
        a: "diamond", b: "rock", ca: 4, cb: 16,
      },
      {
        t: 15, n: 20,
        q: "Final sandığında Elmas çekme olasılığın yüzde kaçtır?",
        qEn: "What is your probability of drawing a Diamond in the final chest?",
        type: "marble",
        a: "diamond", b: "rock", ca: 15, cb: 5,
      },
    ],
  },
]

export function getGroupChallenge(grupId: number): GroupChallengeSet | undefined {
  return GROUP_CHALLENGES.find((g) => g.grupId === grupId)
}
