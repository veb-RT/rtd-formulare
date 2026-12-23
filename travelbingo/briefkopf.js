// Briefkopf und Schrift kommen aus der gemeinsamen Datei data.js der RTD-Formulare
{
  const bild = document.querySelector('.bk');
  if (typeof BAN === 'string') bild.src = 'data:image/jpeg;base64,' + BAN;
  else bild.hidden = true;
  if (typeof RF === 'object') for (const [gewicht, f] of [['400', RF.r], ['800', RF.b]]) {
    if (!f) continue;
    const schrift = new FontFace('NS', 'url(data:font/ttf;base64,' + f.f + ')', {weight: gewicht});
    schrift.load().then(s => document.fonts.add(s)).catch(() => {});
  }
}
