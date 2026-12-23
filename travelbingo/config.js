// Einstellungen Travelbingo 2027
const CFG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzYY02_KpQ-Z9UjSl7xp35daiIlVDoApdZ99lF9jVus1gt2gFaYIOuXpGdDQ_NX_bfG/exec',
  SCHLUSS: '2027-01-16T09:30:00+01:00',
  EMPFAENGER: 'Round Table Deutschland',
  IBAN: 'DE50210800500145051700',
  KONTAKT: 'schatzmeister@round-table.de',
  PREIS: 5
};
// Gleiche Regel wie im Google-Skript: je 20 gekaufte Lose 5 gratis, für weitere 10 noch 2 gratis
const gratis = n => Math.floor(n / 20) * 5 + Math.floor(n % 20 / 10) * 2;
