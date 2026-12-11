export type Lang = "tr" | "en"

export interface Translations {
  title: string
  subtitle: string
  studyTitle: string
  howItWorks: string
  step1: string
  step2: string
  step3: string
  step4: string
  schoolSelection: string
  chooseSchool: string
  password: string
  login: string
  teacherLogin: string
  teacherPanel: string
  finalGallery: string
  certificate: string
  logout: string
  langTr: string
  langEn: string
  dashboard: string
  studyRooms: string
  certificates: string
  liveProgress: string
  groupsCompleted: string
  totalGroups: string
  schools: string
  groups: string
  enterPassword: string
  wrongPassword: string
  round: string
  of: string
  question: string
  totalItems: string
  yourProbability: string
  checkAnswer: string
  nextRound: string
  correct: string
  wrong: string
  scratchTitle: string
  scratchDesc: string
  copyLink: string
  pythonTitle: string
  pythonDesc: string
  downloadPy: string
  runPy: string
  pasteResult: string
  saveResult: string
  resultSaved: string
  certificateReady: string
  downloadCertificate: string
  printCertificate: string
  verificationCode: string
  teacherApproved: string
  convergence: string
  theoretical: string
  experimental: string
  lawOfLargeNumbers: string
  backToHub: string
  finalTitle: string
  finalSubtitle: string
  rubricTitle: string
  rubricDesc: string
}

export const t: Record<Lang, Translations> = {
  tr: {
    title: "Hazine Sandığı: Olasılığı Hesapla & Kilidi Aç!",
    subtitle: "Her okul ve grup kendi bölümünden oynar; 5 sandığı açan grup doğrulama kodlu mini sertifikasını alır!",
    studyTitle: "Olasılık Stüdyosu",
    howItWorks: "Nasıl Çalışır?",
    step1: "Soru Bankası",
    step2: "Scratch Simülatörü",
    step3: "Python Hesaplayıcı",
    step4: "Sonuç & Sertifika",
    schoolSelection: "Okul Seçin ve Giriş Yapın",
    chooseSchool: "Okulunuzu seçin:",
    password: "Şifre",
    login: "Giriş Yap",
    teacherLogin: "Öğretmen Girişi",
    teacherPanel: "Öğretmen Paneli",
    finalGallery: "Ortak Final Sergisi",
    certificate: "Sertifikamı Al",
    logout: "Çıkış Yap",
    langTr: "TR",
    langEn: "EN",
    dashboard: "Ana Sayfa",
    studyRooms: "Stüdyolar",
    certificates: "Sertifikalar",
    liveProgress: "Canlı İlerleme",
    groupsCompleted: "Sertifika Alan Grup",
    totalGroups: "Toplam Grup",
    schools: "Okul",
    groups: "Grup",
    enterPassword: "Şifrenizi girin:",
    wrongPassword: "Hatalı şifre. Tekrar deneyin.",
    round: "Tur",
    of: "/",
    question: "Soru",
    totalItems: "Toplam",
    yourProbability: "Hesapladığın Olasılık (%)",
    checkAnswer: "Kilidi Dene & Çekiliş Yap",
    nextRound: "Sonraki Tur",
    correct: "Doğru Hesap!",
    wrong: "Tam Değil!",
    scratchTitle: "Scratch Blok Mantığı",
    scratchDesc: "Görsel Kod",
    copyLink: "Linki Kopyala",
    pythonTitle: "Python Kodu (hesapla.py)",
    pythonDesc: "Kopyala",
    downloadPy: "hesapla.py İndir",
    runPy: "Nasıl Çalıştırılır?",
    pasteResult: "Deney sonucunu girin:",
    saveResult: "Python Sonucunu Kaydet",
    resultSaved: "Sonuç Kaydedildi!",
    certificateReady: "Sertifika Hazır!",
    downloadCertificate: "Sertifikayı PNG İndir",
    printCertificate: "Yazdır (PDF)",
    verificationCode: "Doğrulama Kodu",
    teacherApproved: "Öğretmen onayı alındı.",
    convergence: "Teorik vs Deneysel Yakınsama",
    theoretical: "Teorik",
    experimental: "Deneysel",
    lawOfLargeNumbers: "Büyük Sayılar Yasası",
    backToHub: "Ana Sayfaya Dön",
    finalTitle: "Ortak Final Sergisi",
    finalSubtitle: "14 grubun teorik ve deneysel olasılık sonuçları burada toplanır.",
    rubricTitle: "Öğretmen Onay Rubriği",
    rubricDesc: "Öğrenci projesi onaylandığında sertifika kilidi açılır.",
  },
  en: {
    title: "Treasure Chest: Calculate Probability & Unlock!",
    subtitle: "Each school and group plays from its own section; the group that opens 5 chests receives a verification-coded mini certificate!",
    studyTitle: "Probability Studio",
    howItWorks: "How It Works",
    step1: "Question Bank",
    step2: "Scratch Simulator",
    step3: "Python Calculator",
    step4: "Result & Certificate",
    schoolSelection: "Select School and Log In",
    chooseSchool: "Choose your school:",
    password: "Password",
    login: "Log In",
    teacherLogin: "Teacher Login",
    teacherPanel: "Teacher Panel",
    finalGallery: "Common Final Gallery",
    certificate: "Get My Certificate",
    logout: "Log Out",
    langTr: "TR",
    langEn: "EN",
    dashboard: "Home",
    studyRooms: "Studios",
    certificates: "Certificates",
    liveProgress: "Live Progress",
    groupsCompleted: "Certificated Group",
    totalGroups: "Total Groups",
    schools: "School",
    groups: "Group",
    enterPassword: "Enter your password:",
    wrongPassword: "Wrong password. Try again.",
    round: "Round",
    of: "/",
    question: "Question",
    totalItems: "Total",
    yourProbability: "Your Probability (%)",
    checkAnswer: "Try Key & Draw",
    nextRound: "Next Round",
    correct: "Correct Calculation!",
    wrong: "Not Quite!",
    scratchTitle: "Scratch Block Logic",
    scratchDesc: "Visual Code",
    copyLink: "Copy Link",
    pythonTitle: "Python Code (hesapla.py)",
    pythonDesc: "Copy",
    downloadPy: "Download hesapla.py",
    runPy: "How to Run?",
    pasteResult: "Enter experiment result:",
    saveResult: "Save Python Result",
    resultSaved: "Result Saved!",
    certificateReady: "Certificate Ready!",
    downloadCertificate: "Download Certificate PNG",
    printCertificate: "Print (PDF)",
    verificationCode: "Verification Code",
    teacherApproved: "Teacher approval received.",
    convergence: "Theoretical vs Experimental Convergence",
    theoretical: "Theoretical",
    experimental: "Experimental",
    lawOfLargeNumbers: "Law of Large Numbers",
    backToHub: "Back to Hub",
    finalTitle: "Common Final Gallery",
    finalSubtitle: "Theoretical and experimental probability results of 14 groups are gathered here.",
    rubricTitle: "Teacher Approval Rubric",
    rubricDesc: "When the student project is approved, the certificate lock opens.",
  },
}
