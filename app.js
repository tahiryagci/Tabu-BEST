// ===================================================
// TABU – Kampüs Baskısı | app.js
// ===================================================
 
// ===== KELIME BANKASI =====
const wordBank = [
  { word: "ELMA",        forbidden: ["Meyve", "Kırmızı", "Ağaç", "Yemek", "Bahçe"] },
  { word: "FUTBOL",      forbidden: ["Top", "Saha", "Gol", "Takım", "Maç"] },
  { word: "UÇAK",        forbidden: ["Uçmak", "Pilot", "Havalimanı", "Kanat", "Yolculuk"] },
  { word: "BİLGİSAYAR",  forbidden: ["Ekran", "Klavye", "İnternet", "Fare", "Yazılım"] },
  { word: "KÖPEKBALİĞI", forbidden: ["Balık", "Deniz", "Diş", "Tehlike", "Yüzmek"] },
  { word: "KİTAP",       forbidden: ["Okumak", "Sayfa", "Yazar", "Roman", "Kütüphane"] },
  { word: "GÜNEŞ",       forbidden: ["Sıcak", "Işık", "Uzay", "Sarı", "Yıldız"] },
  { word: "PIZZA",       forbidden: ["İtalyan", "Peynir", "Hamur", "Fırın", "Domates"] },
  { word: "SAAT",        forbidden: ["Zaman", "Dakika", "Kol", "Duvar", "Tiktak"] },
  { word: "KULAKLIK",    forbidden: ["Müzik", "Ses", "Kablo", "Kulak", "Telefon"] },
  { word: "STRES",       forbidden: ["Kaygı", "Sınav", "Gerginlik", "Endişe", "Baskı"] },
  { word: "ÜNİVERSİTE",  forbidden: ["Okul", "Öğrenci", "Kampüs", "Diploma", "Hoca"] },
  { word: "KAMERA",      forbidden: ["Fotoğraf", "Çekim", "Lens", "Film", "Selfie"] },
  { word: "ASANSÖR",     forbidden: ["Yukarı", "Kat", "Bina", "Düğme", "Kapalı"] },
  { word: "RÜZGAR",      forbidden: ["Hava", "Fırtına", "Esmek", "Soğuk", "Bulut"] },
  { word: "HASTANE",     forbidden: ["Doktor", "Hasta", "İlaç", "Ameliyat", "Beyaz"] },
  { word: "TREN",        forbidden: ["Ray", "İstasyon", "Vagon", "Seyahat", "Hız"] },
  { word: "AYNA",        forbidden: ["Bakmak", "Yüz", "Cam", "Yansıma", "Banyo"] },
  { word: "BANKA",       forbidden: ["Para", "Hesap", "Kart", "Faiz", "Vezne"] },
  { word: "DEPREM",      forbidden: ["Sallanmak", "Zemin", "Yıkım", "Ölçek", "Sarsıntı"] },
  { word: "BEBEK",       forbidden: ["Çocuk", "Anne", "Ağlamak", "Küçük", "Bez"] },
  { word: "FUTBOLCU",    forbidden: ["Futbol", "Top", "Saha", "Forması", "Gol"] },
  { word: "ÇANTA",       forbidden: ["Taşımak", "Okul", "Omuz", "Fermuar", "Deri"] },
  { word: "MARMARİS",    forbidden: ["Tatil", "Deniz", "Muğla", "Tekne", "Sahil"] },
  { word: "EMOJI",       forbidden: ["Telefon", "Yüz", "Mesaj", "Sembol", "Gülmek"] },
  { word: "SELFİE",      forbidden: ["Fotoğraf", "Telefon", "Yüz", "Kamera", "Poz"] },
  { word: "ŞARJ",        forbidden: ["Telefon", "Pil", "Elektrik", "Kablo", "Doldurmak"] },
  { word: "WİFİ",        forbidden: ["İnternet", "Şifre", "Bağlantı", "Kablosuz", "Ağ"] },
  { word: "NETFLİX",     forbidden: ["Dizi", "Film", "İzlemek", "Abonelik", "Platform"] },
  { word: "KAHVE",       forbidden: ["İçmek", "Türk", "Bardak", "Kafein", "Sıcak"] },
];
 
// ===== OYUN DURUMU (STATE) =====
let state = {
  team1: { name: "Takım 1", score: 0 },
  team2: { name: "Takım 2", score: 0 },
  turnDuration: 60,
  maxRoundsPerTeam: 2,
  currentTeam: 1,
  team1Rounds: 0,
  team2Rounds: 0,
  usedWords: [],
  currentWord: null,
  roundCorrect: 0,
  roundTabu: 0,
  roundSkip: 0,
  timer: null,
  timeLeft: 60,
};
 
// ===== YARDIMCI FONKSİYONLAR =====
 
/** Aktif ekranı değiştir */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
 
/** Ekrana renk flaşı göster */
function flashScreen(color) {
  const el = document.getElementById('flash');
  el.className = 'flash ' + color + ' show';
  setTimeout(() => el.classList.remove('show'), 200);
}
 
/** Kelime bankasından rastgele kelime seç */
function getRandomWord() {
  const available = wordBank.filter(w => !state.usedWords.includes(w.word));
  if (available.length === 0) {
    state.usedWords = [];
    return getRandomWord();
  }
  const w = available[Math.floor(Math.random() * available.length)];
  state.usedWords.push(w.word);
  return w;
}
 
/** Kartı güncelle ve animasyon tetikle */
function renderCard(wordObj) {
  document.getElementById('mainWord').textContent = wordObj.word;
 
  const list = document.getElementById('forbiddenList');
  list.innerHTML = wordObj.forbidden.map((w, i) => `
    <div class="forbidden-word">
      <span class="num">${i + 1}</span>
      ${w}
    </div>`).join('');
 
  // Kart girişi animasyonunu yeniden tetikle
  const card = document.getElementById('tabuCard');
  card.style.animation = 'none';
  card.offsetHeight; // reflow tetikle
  card.style.animation = 'cardIn 0.4s cubic-bezier(0.34,1.56,0.64,1)';
}
 
/** Başlık puanlarını güncelle */
function updateScoreHeader() {
  document.getElementById('hdr1').textContent = state.team1.name.substring(0, 8);
  document.getElementById('hdr2').textContent = state.team2.name.substring(0, 8);
  document.getElementById('hdrScore1').textContent = state.team1.score;
  document.getElementById('hdrScore2').textContent = state.team2.score;
}
 
/** Tur istatistiklerini güncelle */
function updateRoundStats() {
  document.getElementById('roundCorrect').textContent = state.roundCorrect;
  document.getElementById('roundTabu').textContent    = state.roundTabu;
  document.getElementById('roundSkip').textContent    = state.roundSkip;
}
 
// ===== AYARLAR (SETTINGS) =====
 
// Süre butonları
document.querySelectorAll('.time-btn[data-time]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.time-btn[data-time]').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    state.turnDuration = parseInt(btn.dataset.time);
  });
});
 
// Tur sayısı butonları
document.querySelectorAll('.time-btn[data-rounds]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.time-btn[data-rounds]').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    state.maxRoundsPerTeam = parseInt(btn.dataset.rounds);
  });
});
 
// ===== OYUN AKIŞI =====
 
/** Oyunu başlat */
function startGame() {
  const n1 = document.getElementById('team1Name').value.trim() || 'Takım Kırmızı';
  const n2 = document.getElementById('team2Name').value.trim() || 'Takım Mavi';
 
  state.team1.name    = n1;
  state.team2.name    = n2;
  state.team1.score   = 0;
  state.team2.score   = 0;
  state.team1Rounds   = 0;
  state.team2Rounds   = 0;
  state.currentTeam   = 1;
  state.usedWords     = [];
 
  showTurnScreen();
}
 
/** Tur geçiş ekranını göster */
function showTurnScreen() {
  const team = state.currentTeam === 1 ? state.team1 : state.team2;
  const el = document.getElementById('turnTeamName');
  el.textContent = team.name;
  el.className   = 'turn-team t' + state.currentTeam;
  showScreen('turnScreen');
}
 
/** Turu başlat (zamanlayıcı + ilk kart) */
function startTurn() {
  state.roundCorrect = 0;
  state.roundTabu    = 0;
  state.roundSkip    = 0;
  state.timeLeft     = state.turnDuration;
 
  updateScoreHeader();
  updateRoundStats();
 
  const timerEl = document.getElementById('timerDisplay');
  timerEl.textContent = state.timeLeft;
  timerEl.className   = 'timer-display';
 
  state.currentWord = getRandomWord();
  renderCard(state.currentWord);
 
  showScreen('playScreen');
 
  // Zamanlayıcıyı başlat
  state.timer = setInterval(() => {
    state.timeLeft--;
    timerEl.textContent = state.timeLeft;
 
    if (state.timeLeft <= 10) {
      timerEl.className = 'timer-display danger';
    }
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      endTurn();
    }
  }, 1000);
}
 
/** Doğru kelime — +1 puan */
function correctWord() {
  flashScreen('green');
  state.roundCorrect++;
  updateRoundStats();
  state.currentWord = getRandomWord();
  renderCard(state.currentWord);
}
 
/** Pas — 0 puan */
function skipWord() {
  flashScreen('');
  state.roundSkip++;
  updateRoundStats();
  state.currentWord = getRandomWord();
  renderCard(state.currentWord);
}
 
/** Tabu kullanıldı — -1 puan */
function tabuWord() {
  flashScreen('red');
  state.roundTabu++;
  updateRoundStats();
  state.currentWord = getRandomWord();
  renderCard(state.currentWord);
}
 
/** Turu bitir, sonuç ekranını göster */
function endTurn() {
  clearInterval(state.timer);
 
  const points = state.roundCorrect - state.roundTabu;
  const team   = state.currentTeam === 1 ? state.team1 : state.team2;
  team.score   = Math.max(0, team.score + points);
 
  if (state.currentTeam === 1) state.team1Rounds++;
  else                          state.team2Rounds++;
 
  // Sonuç ekranını doldur
  document.getElementById('roundEndTeam').textContent   = team.name + ' — Tur Bitti!';
  document.getElementById('roundEndPoints').textContent = (points >= 0 ? '+' : '') + points;
  document.getElementById('bdCorrect').textContent      = state.roundCorrect + ' × +1';
  document.getElementById('bdTabu').textContent         = state.roundTabu    + ' × -1';
  document.getElementById('bdSkip').textContent         = state.roundSkip    + ' × 0';
  document.getElementById('bdTotal').textContent        = points;
 
  // Oyun bitti mi?
  const gameOver = state.team1Rounds >= state.maxRoundsPerTeam &&
                   state.team2Rounds >= state.maxRoundsPerTeam;
  document.getElementById('nextTurnBtn').textContent = gameOver ? 'SONUÇLAR →' : 'SONRAKI TUR →';
 
  showScreen('roundEndScreen');
}
 
/** Sonraki tura geç veya finali göster */
function nextTurn() {
  const gameOver = state.team1Rounds >= state.maxRoundsPerTeam &&
                   state.team2Rounds >= state.maxRoundsPerTeam;
  if (gameOver) {
    showFinal();
    return;
  }
 
  // Takımı değiştir
  state.currentTeam = state.currentTeam === 1 ? 2 : 1;
 
  // Eğer yeni takım turlarını doldurduysa geri dön
  if (state.currentTeam === 2 && state.team2Rounds >= state.maxRoundsPerTeam) state.currentTeam = 1;
  if (state.currentTeam === 1 && state.team1Rounds >= state.maxRoundsPerTeam) state.currentTeam = 2;
 
  showTurnScreen();
}
 
/** Final ekranını göster */
function showFinal() {
  const t1 = state.team1;
  const t2 = state.team2;
 
  let winnerName;
  if      (t1.score > t2.score) winnerName = t1.name;
  else if (t2.score > t1.score) winnerName = t2.name;
  else                           winnerName = 'BERABERE!';
 
  document.getElementById('winnerName').textContent = winnerName;
 
  const winner    = t1.score >= t2.score ? t1 : t2;
  const container = document.getElementById('finalScores');
  container.innerHTML = [t1, t2].map(t => `
    <div class="final-score-row ${t === winner ? 'winner-row' : ''}">
      <span class="fs-name">${t === winner ? '🏆 ' : ''}${t.name}</span>
      <span class="fs-score">${t.score}</span>
    </div>`).join('');
 
  showScreen('finalScreen');
}
 
/** Oyunu yeniden başlat */
function restartGame() {
  showScreen('homeScreen');
}