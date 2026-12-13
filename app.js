

document.getElementById('ban').src='data:image/jpeg;base64,'+BAN;
{
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2=v=>Math.round(v*100)/100,eur=v=>(isNaN(v)?0:v).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €',fd=s=>s?s.slice(8,10)+'.'+s.slice(5,7)+'.'+s.slice(0,4):'';
const KM=0.30,VER=1;
function num(v){let t=String(v??'').replace(/[€\s]/g,'').replace(/EUR/i,'');if(!t)return 0;if(t.includes(',')&&t.includes('.'))t=t.replace(/\./g,'').replace(',','.');else if(t.includes(','))t=t.replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');return /^-?\d+(\.\d+)?$/.test(t)?+t:NaN}
const numBad=v=>String(v??'').trim()!==''&&isNaN(num(v));
const BLZ_STAND='11/2026';
const IBAN_LEN={AD:24,AT:20,BE:16,BG:22,CH:21,CY:28,CZ:24,DE:22,DK:18,EE:20,ES:24,FI:18,FR:27,GB:22,GI:23,GR:27,HR:21,HU:28,IE:22,IS:26,IT:27,LI:21,LT:20,LU:20,LV:21,MC:27,MT:31,NL:18,NO:15,PL:28,PT:25,RO:24,SE:24,SI:19,SK:24,SM:27,VA:22};
const IBAN_LAND={DE:'deutsche',AT:'österreichische',CH:'Schweizer',NL:'niederländische',LU:'luxemburgische',BE:'belgische',FR:'französische',IT:'italienische',ES:'spanische',DK:'dänische',PL:'polnische',GB:'britische'};
function ibanFmt(i){return String(i||'').replace(/\s/g,'').toUpperCase().replace(/(.{4})/g,'$1 ').trim()}
function ibanMod(i){const r=(i.slice(4)+i.slice(0,4)).replace(/[A-Z]/g,c=>c.charCodeAt(0)-55);let m=0;for(const ch of r)m=(m*10+ +ch)%97;return m}
function ibanInfo(raw){const i=String(raw||'').replace(/[\s.-]/g,'').toUpperCase();
  if(!i)return {ok:false,lvl:'r',msg:'IBAN fehlt.'};
  if(/[^A-Z0-9]/.test(i))return {ok:false,lvl:'r',msg:'Die IBAN darf nur Buchstaben und Ziffern enthalten.'};
  const cc=i.slice(0,2);if(!/^[A-Z]{2}$/.test(cc))return {ok:false,lvl:'r',msg:'Die IBAN beginnt mit dem Ländercode, z. B. DE.'};
  const L=IBAN_LEN[cc];if(!L)return {ok:false,lvl:'r',msg:`Ländercode ${cc}: Erstattet werden kann nur auf ein Konto im SEPA-Raum.`};
  if(!/^\d{2}$/.test(i.slice(2,4)))return {ok:false,lvl:'r',msg:'Nach dem Ländercode folgen zwei Ziffern (Prüfziffer).'};
  if(i.length!==L){const land=IBAN_LAND[cc]?`Eine ${IBAN_LAND[cc]} IBAN`:`Eine IBAN aus ${cc}`;return {ok:false,lvl:'r',msg:`${land} hat ${L} Stellen, eingegeben sind ${i.length}. Bitte auf fehlende oder doppelte Ziffern prüfen.`}}
  if(cc==='DE'&&/[^0-9]/.test(i.slice(4)))return {ok:false,lvl:'r',msg:`Eine deutsche IBAN enthält nach „DE“ nur Ziffern${/O/.test(i.slice(4))?' – vermutlich Buchstabe O statt Ziffer 0':''}.`};
  if(ibanMod(i)!==1)return {ok:false,lvl:'r',msg:'Die Prüfziffer stimmt nicht – wahrscheinlich ein Tippfehler oder Zahlendreher. Bitte mit Kontoauszug oder Banking-App vergleichen.'};
  if(i==='DE89370400440532013000'||i==='DE02120300000000202051')return {ok:false,lvl:'r',msg:'Das ist eine bekannte Beispiel-IBAN, kein echtes Konto.'};
  if(cc==='DE'&&typeof BLZ!=='undefined'){const bk=BLZ[i.slice(4,12)];if(!bk)return {ok:true,lvl:'y',msg:`Bankleitzahl ${i.slice(4,12)} steht nicht im Bankleitzahlenverzeichnis der Bundesbank (Stand ${BLZ_STAND}). Bitte die IBAN noch einmal prüfen.`,fmt:ibanFmt(i),cc,unknown:true};
    return {ok:true,lvl:'g',msg:`IBAN geprüft · ${bk[0]}`,fmt:ibanFmt(i),cc,bank:bk[0],bic:bk[1]}}
  return {ok:true,lvl:'g',msg:'IBAN geprüft',fmt:ibanFmt(i),cc}}
function bicInfo(raw,iban){const b=String(raw||'').replace(/\s/g,'').toUpperCase();if(!b)return null;
  if(!/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(b))return {ok:false,lvl:'r',msg:'Der BIC hat 8 oder 11 Zeichen, z. B. COBADEFFXXX.'};
  const cc=String(iban||'').replace(/\s/g,'').toUpperCase().slice(0,2);if(cc&&IBAN_LEN[cc]&&b.slice(4,6)!==cc)return {ok:false,lvl:'y',msg:`BIC aus ${b.slice(4,6)}, IBAN aus ${cc} – passt das zusammen?`};
  const ii=ibanInfo(iban);if(ii.bic&&b.slice(0,4)!==ii.bic.slice(0,4))return {ok:false,lvl:'y',msg:`Der BIC passt nicht zur Bank der IBAN (${ii.bank}: ${ii.bic}).`};
  return {ok:true,lvl:'g',msg:'BIC-Format ok'}}

const FN=[['praes','RTD-Präsident'],['vize','RTD-Vizepräsident'],['iro','RTD-IRO'],['schatz','RTD-Schatzmeister'],['sekr','RTD-Sekretär'],['past','RTD-Pastpräsident'],['dp','Distriktpräsident'],['dvp','Distriktvizepräsident'],['dpp','Distriktpastpräsident'],['ref','Referent'],['sonst','Sonstige Funktion']];
const AN=[['bm','Beiratsmeeting'],['agm','AGM / Delegiertenversammlung'],['psitz','Präsidiumssitzung'],['tisch','Tischbesuch'],['intl','Internationales Treffen'],['sonst','Sonstiger Anlass']];
const PT=[['pkw','Pkw (Kilometerpauschale)'],['park','Parken'],['miet','Mietwagen'],['bahn','Bahn'],['flug','Flug'],['oepnv','ÖPNV / Taxi'],['hotel','Übernachtung'],['sonst','Sonstiges']];
const BMK={'46802':{n:2,l:'Beiratsmeeting 2 Aurich',von:'2026-07-10',bis:'2026-07-12'},'46803':{n:3,l:'Beiratsmeeting 3 Stuttgart',von:'2026-09-11',bis:'2026-09-13'},'46804':{n:4,l:'Beiratsmeeting 4 Bielefeld',von:'2027-01-15',bis:'2027-01-17'},'46806':{n:5,l:'Beiratsmeeting 5 Bayreuth',von:'2027-04-09',bis:'2027-04-11'}};
const bmFix=()=>S.anl==='bm'&&BMK[S.bm]&&BMK[S.bm].von?BMK[S.bm]:null;
const bmVz=()=>S.anl==='bm'&&BMK[S.bm]?`${S.bm} RKA ${S.nn||''} BM${BMK[S.bm].n}`.replace(/\s+/g,' ').trim():'';
const WFA=[['01','01 · Neugründung Soltau/Schneverdingen'],['02','02 · RT 190 Potsdam (Instagram-Pilot)'],['03','03 · RT 243 Holsteiner Auenland (Neugründung)'],['07','07 · RT 211 Erfurt (Martinimarkt)'],['x','andere Antragsnummer']];const wfL=Object.fromEntries(WFA);
const WFT='Wachstumsfonds (bewilligter Antrag)';const BER=[['praes','Präsidium (z. B. Präsidiumssitzung, Bewirtung, Material)'],['bm','Beiratsmeeting'],['agm','AGM / Delegiertenversammlung'],['gesch','Geschenke / Repräsentation'],['mark','Marketing / Druck / Werbemittel'],['it','IT / Website / Software'],['grund','Tischgründung / Charter'],['intl','International'],['sonst','Sonstiges']];const berL={...Object.fromEntries(BER),wf:WFT};const WF=()=>S.kind==='wf';
const AUS=()=>S.art==='aus';const newPosA=()=>({t:'beleg',d:'',txt:'',hd:'',km:'',kl:'',n:'',amt:'',files:[]});
const ptL={...Object.fromEntries(PT),bc:'Bahncard',beleg:'Beleg'},fnL=Object.fromEntries(FN),anL={...Object.fromEntries(AN),funta:'FUNTA / CULA'};
const FM0=window.RKA_FM==='wf'?'wf':window.RKA_FM==='aus'?'aus':'rk',FM=FM0==='rk'?'rk':'aus',DKEY=FM0==='wf'?'rtd.wf.draft':FM==='aus'?'rtd.aus.draft':'rtd.rka.draft';
const S={vn:'',nn:'',mail:'',fn:'',dist:'',ref:'',anl:'',bm:'',tisch:'',ort:'',anlTxt:'',von:'',bis:'',start:'',ziel:'',abg:false,gen:false,genTxt:'',inh:'',iban:'',bic:'',vor:'',art:'',zweck:'',ber:'',abgMit:'',abgAm:'',posR:null,posA:null,ok:false,pos:[{t:'bahn',d:'',txt:'',km:'',kl:'2',n:'',amt:'',files:[]}]};
try{const d=JSON.parse(localStorage.getItem(DKEY)||'null');if(d){Object.assign(S,d);S.pos=(d.pos||[]).map(p=>({...p,files:[]}));S.sig='';S.sigAt='';['posR','posA'].forEach(k=>{if(Array.isArray(S[k]))S[k]=S[k].map(p=>({...p,files:[]}))});S.ok=false;if(d.art&&d.art!==FM){S.pos=(FM==='aus'?S.posA:S.posR)||null}}}catch(e){}
S.art=FM;if(FM0==='wf')S.kind='wf';else if(FM==='aus')S.kind='aus';S.gen=false;S.genTxt='';S.hasVor=false;S.vor='';if(!S.pos||!S.pos.length||(FM==='aus')!==(S.pos[0].t==='beleg'))S.pos=FM==='aus'?[{t:'beleg',d:'',txt:'',hd:'',km:'',kl:'',n:'',amt:'',files:[]}]:[{t:'bahn',d:'',txt:'',km:'',kl:'2',n:'',amt:'',files:[]}];
const addD=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const syncD=()=>{if(FM==='aus'){if(WF()){S.ber='wf';S.wfNr='';S.fn='';S.ref='';S.zweck=S.tisch?('Wachstumsfonds RT '+S.tisch).slice(0,120):'';S.abgMit='';S.abgAm=''}else if(S.ber==='wf'){S.ber='';S.zweck=''}}if(FM!=='rk')return;if(S.anl==='bm')S.anlTxt='';const fx=bmFix();if(!fx&&S._bmv){if(S.von===S._bmv)S.von='';S._bmv=''}if(fx){S._bmv=fx.von;S.von=fx.von;S.bis=fx.bis;S.start='';S.ziel='';S.pos.forEach(p=>{p.d=S.von});return}if(S.von&&S.bis&&S.bis<S.von)S.bis=S.von;S.start='';S.ziel='';S.pos.forEach(p=>{p.d=S.von})};
const save=()=>{syncD();try{localStorage.setItem(DKEY,JSON.stringify({...S,pos:S.pos.map(p=>({...p,files:[]})),posR:S.posR?S.posR.map(p=>({...p,files:[]})):null,posA:S.posA?S.posA.map(p=>({...p,files:[]})):null}))}catch(e){}};
const amt=p=>p.t==='pkw'?r2((num(p.km)||0)*KM):r2(num(p.amt)||0);
const sum=()=>r2(S.pos.reduce((s,p)=>s+amt(p),0)),vor=()=>r2(num(S.vor)||0);
function ibanOkOld(i){i=String(i).replace(/\s/g,'').toUpperCase();if(!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(i))return false;const r=(i.slice(4)+i.slice(0,4)).replace(/[A-Z]/g,c=>c.charCodeAt(0)-55);let m=0;for(const ch of r)m=(m*10+ +ch)%97;return m===1}
const ibanOk=i=>ibanInfo(i).ok;
const ZIM_GEN='Zimmer bei Beiratsmeetings, AGM und FUNTA regelt die Kostenmatrix: Je nach Funktion bucht und zahlt RTD das Zimmer oder du zahlst es selbst. In beiden Fällen wird es nicht über die Reisekostenabrechnung erstattet.';
function zimmerHint(){return S.fn==='dp'||S.fn==='ref'?'Bei Beiratsmeetings, AGM und FUNTA bucht und zahlt RTD dein Zimmer (halbes DZ mit Frühstück). Einzelzimmerzuschlag und Extras zahlst du selbst.':S.fn==='dvp'?'Beim AGM kannst du ein Zimmer aus dem RTD-Kontingent anfragen, die Kosten trägst du selbst.':S.fn==='dpp'?'Bei FUNTA/CULA zahlst du dein Zimmer selbst.':ZIM_GEN}
function zimmerRule(){return S.fn==='dp'||S.fn==='ref'?['r','Bei Beiratsmeetings, AGM und FUNTA bucht und zahlt RTD dein Zimmer (Kostenmatrix) – ein selbst gebuchtes Hotel wird nicht erstattet.']:S.fn==='dvp'?['r','Als Distriktvizepräsident zahlst du dein Zimmer laut Kostenmatrix selbst – keine Erstattung über die Reisekostenabrechnung.']:S.fn==='dpp'?['r','Als Distriktpastpräsident zahlst du dein Zimmer laut Kostenmatrix selbst – keine Erstattung über die Reisekostenabrechnung.']:['y','Zimmer bei Beiratsmeeting, AGM und FUNTA: Bitte vorab mit dem Schatzmeister klären, ob RTD das Zimmer übernimmt.']}
const dRole=()=>['dp','dvp','dpp'].includes(S.fn);
const tischOk=v=>/^\d{1,3}$/.test(String(v))&&+v>=1&&+v<=500;
const RE_ADR='Round Table Deutschland, c/o Victor Beuthe, Württembergische Straße 44C, 10707 Berlin';const RE_MIN=250;
function reChk(add,lab){S.pos.forEach((p,i)=>{if(p.t==='pkw'||!(amt(p)>RE_MIN))return;if(!p.re)add('r',lab+(i+1)+`: Beleg über ${RE_MIN} € – die Rechnung muss auf ${RE_ADR} (oder c/o Benjamin Hirth, Esslingen) ausgestellt sein. Bitte bestätigen oder eine korrigierte Rechnung anfordern.`)})}
const reBox=(p,i)=>p.t!=='pkw'&&amt(p)>RE_MIN?`<label class="chk" style="margin:6px 0 0"><input type="checkbox" data-p="${i}" data-f="re" ${p.re?'checked':''}> Die Rechnung lautet auf Round Table Deutschland (Vereinsanschrift) – Pflicht bei Belegen über ${RE_MIN} €.</label>`:'';
const VERS={rk:'Ich versichere, dass meine Angaben vollständig und richtig sind, die Kosten im Rahmen meiner Funktion für Round Table Deutschland notwendig entstanden sind, ich die günstigste Reisevariante gewählt habe (Finanzordnung Ziff. 7 und 11) und die Kosten nicht anderweitig erstattet werden oder erstattet worden sind.',
 aus:'Ich versichere, dass meine Angaben vollständig und richtig sind, die Auslagen für Round Table Deutschland entstanden sind, vorher mit dem Schatzmeister bzw. dem Präsidium abgestimmt wurden (Finanzordnung Ziff. 7) und nicht anderweitig erstattet werden oder erstattet worden sind.',
 wf:'Ich versichere, dass meine Angaben vollständig und richtig sind, die Kosten ausschließlich für die Maßnahme entstanden sind, die mit dem Wachstumsfonds-Antrag vorher mit dem Referenten Zukunft & Strategie und/oder dem RTD-Präsidenten abgestimmt und bewilligt wurde, der bewilligte Betrag eingehalten ist und die Kosten nicht anderweitig (z. B. vom Tisch oder von Dritten) erstattet werden oder erstattet worden sind.'};
const versTxt=()=>VERS[FM0];
function sigHtml(){return `<div class="sig"><span>Unterschrift <b>*</b></span><canvas id="sigpad" width="600" height="160" aria-label="Unterschriftenfeld"></canvas><div class="sigbar"><span class="muted">${S.sig?'unterschrieben am '+fd(S.sigAt.slice(0,10))+', '+S.sigAt.slice(11,16)+' Uhr':'Mit Finger oder Maus unterschreiben'}</span><button type="button" class="lnk" id="sigclr">löschen</button></div></div>`}
function sigBind(){const c=$('#sigpad');if(!c)return;const x=c.getContext('2d');x.lineWidth=2.4;x.lineCap='round';x.strokeStyle='#000';if(S.sig){const im=new Image();im.onload=()=>x.drawImage(im,0,0);im.src=S.sig}
  let dn=false,last=null,dirty=false;const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  c.addEventListener('pointerdown',e=>{dn=true;last=pt(e);c.setPointerCapture(e.pointerId);e.preventDefault()});
  c.addEventListener('pointermove',e=>{if(!dn)return;const q=pt(e);x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(q[0],q[1]);x.stroke();last=q;dirty=true;e.preventDefault()});
  const up=()=>{if(!dn)return;dn=false;if(dirty){S.sig=c.toDataURL('image/png');S.sigAt=new Date().toISOString();const m=document.querySelector('.sigbar .muted');if(m)m.textContent='unterschrieben am '+fd(S.sigAt.slice(0,10))+', '+S.sigAt.slice(11,16)+' Uhr'}};
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.style.touchAction='none';
  const b=$('#sigclr');if(b)b.addEventListener('click',()=>{x.clearRect(0,0,c.width,c.height);S.sig='';S.sigAt='';render()})}
function checks(){const W=[];const add=(l,t)=>W.push([l,t]);const today=new Date().toISOString().slice(0,10);
  if(AUS()){S.pos.forEach((p,i)=>{const n='Beleg '+(i+1)+': ';if(amt(p)>0&&!p.files.length)add('r',n+'Beleg fehlt.');
      if(/bewirt|essen|restaurant|gastst|abendessen|mittag|getränk|catering/i.test((p.txt||'')+' '+(p.hd||'')))add('y',n+'Bewirtung: bitte den Bewirtungsbeleg mit Anlass und Teilnehmenden beilegen.');
      if(/geschenk|präsent|praesent|blumen|wein/i.test((p.txt||'')+' '+S.zweck)&&amt(p)>40)add('y',n+'Geschenk über 40 € – bitte kurz begründen (Zweck), wofür und für wen.');
      if(p.d){const d=new Date(p.d);d.setMonth(d.getMonth()+3);if(d.toISOString().slice(0,10)<today)add('y',n+'Der Beleg ist älter als 3 Monate – bitte zeitnah einreichen.')}});
    if(S.abgAm&&S.pos.some(p=>p.d&&p.d<S.abgAm))add('y','Mindestens ein Beleg ist älter als die Abstimmung – bitte prüfen, ob die Abstimmung vorher war.');
    if(WF()&&S.tisch&&!tischOk(S.tisch))add('r','Tischnummer bitte nur als ganze Zahl zwischen 1 und 500.');
    reChk(add,'Beleg ');return W}
  if(S.bis){const d=new Date(S.bis);d.setDate(d.getDate()+28);if(d.toISOString().slice(0,10)<today)add('y','Der Termin ist mehr als 4 Wochen her. Laut Finanzordnung Ziff. 12 sind Abrechnungen innerhalb von 4 Wochen einzureichen.')}
  S.pos.forEach((p,i)=>{const n='Position '+(i+1)+': ';
    if(p.t==='hotel'&&['bm','agm','funta'].includes(S.anl)){const z=zimmerRule();add(z[0],n+z[1])}
    if(p.t==='hotel'){const nn=+p.n||1;if(amt(p)/nn>120)add('y',n+'Mehr als 120 € pro Nacht – bitte die günstigste Variante wählen (FO Ziff. 11).')}
    if(p.t==='sonst'&&/verpfleg|essen|restaurant|mittag|abend|frühst|getränk|bewirt/i.test(p.txt))add('y',n+'Verpflegung: nur in angemessener Höhe (Richtwert 14 € ab 8 h, 28 € je vollem Tag) und nur mit Beleg.');
    if(p.t!=='pkw'&&amt(p)>0&&!p.files.length)add('r',n+'Beleg fehlt.');
    if(amt(p)<=0&&!numBad(p.t==='pkw'?p.km:p.amt))add('y',n+'kein Betrag eingetragen.')});
  if(S.anl==='tisch'&&!dRole()&&S.fn&&!['praes','vize','iro','schatz','sekr','past'].includes(S.fn))add('y','Tischbesuche erstattet die Finanzordnung den Distriktpräsidien (Ziff. 9 und 10).');
  if((S.fn==='dvp'||S.fn==='dpp')&&!S.abg)add('y','Distriktvize- und Distriktpastpräsidenten: bitte bestätigen, dass die Reise mit dem Distriktpräsidenten abgestimmt ist (FO Ziff. 10).');
  if(S.iban){const ii=ibanInfo(S.iban);if(!ii.ok)add('r','IBAN: '+ii.msg)}
  const bi=bicInfo(S.bic,S.iban);if(bi&&!bi.ok)add(bi.lvl,'BIC: '+bi.msg);
  const nrm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'');
  if(S.inh&&S.nn&&!nrm(S.inh).includes(nrm(S.nn)))add('y','Das Konto läuft nicht auf deinen Namen. Erstattet wird grundsätzlich an dich selbst – bitte nur so lassen, wenn das gewollt ist.');
  const yr=+today.slice(0,4);[['von','Datum des Termins']].forEach(([k,l])=>{if(S[k]){const y=+S[k].slice(0,4);if(y<yr-1||y>yr+1)add('r',`${l}: Jahr ${y} – bitte das Datum prüfen.`)}});
  if(S.von&&S.von>today)add('y','Der Termin liegt in der Zukunft: Abgerechnet werden nur Kosten, die schon bezahlt und belegt sind. Weitere Kosten nach dem Termin in einer zweiten Abrechnung einreichen.');
  if(S.von&&S.bis&&S.bis<S.von)add('r','Das Enddatum liegt vor dem Beginn.');
  reChk(add,'Position ');
  if(false){const days=Math.round((new Date(S.bis)-new Date(S.von))/864e5);if(days>10)add('y',`Reisezeitraum von ${days+1} Tagen – bitte prüfen, ob die Daten stimmen.`)}
  if(S.anl==='tisch'&&S.tisch&&!tischOk(S.tisch))add('r','Tischnummer bitte nur als ganze Zahl zwischen 1 und 500.');
  const nights=S.von&&S.bis?Math.max(0,Math.round((new Date(S.bis)-new Date(S.von))/864e5)):null;
  const seen={};
  S.pos.forEach((p,i)=>{const n='Position '+(i+1)+': ';const f=p.t==='pkw'?p.km:p.amt;
    if(numBad(f))add('r',n+(p.t==='pkw'?'Kilometer':'Betrag')+' nicht lesbar – bitte nur eine Zahl eintragen, z. B. 72,99.');
    if(num(f)<0)add('r',n+'negativer Betrag.');
    if(p.t!=='pkw'&&amt(p)>1000)add('y',n+`${eur(amt(p))} – bitte prüfen, ob Komma und Betrag stimmen.`);
    if(p.t==='pkw'&&num(p.km)>1500)add('y',n+`${num(p.km)} km – bitte prüfen. Bei langen Strecken ist oft die Bahn günstiger (FO Ziff. 11).`);
    if(false&&(+p.n||1)>Math.max(nights,1))add('y',n+`${+p.n||1} Nächte, die Reise dauert aber nur ${nights} Nächte.`);
    if(p.d&&AUS()){if(p.d>today)add('y',n+'Datum liegt in der Zukunft.');else if(S.bis&&p.d>S.bis){const dd=Math.round((new Date(p.d)-new Date(S.bis))/864e5);if(dd>3)add('y',n+'Datum liegt nach dem Reiseende.')}}
    const key=p.t+'|'+amt(p)+'|'+(p.d||'');if(amt(p)>0){if(seen[key]!=null)add('y',n+`gleiche Art, gleicher Betrag und gleiches Datum wie Position ${seen[key]+1} – doppelt erfasst?`);else seen[key]=i}
    (p.files||[]).forEach(fl=>{if(/\.hei[cf]$/i.test(fl.name)||/hei[cf]/i.test(fl.type))add('r',n+`„${fl.name}“ ist ein HEIC-Foto und kann nicht eingelesen werden. Bitte als JPG oder Screenshot hinzufügen.`);else if(fl.size>20e6)add('y',n+`„${fl.name}“ ist sehr groß (${Math.round(fl.size/1e6)} MB). Ein kleineres Foto reicht.`)})});
  return W}
const MAILD=['gmail.com','googlemail.com','gmx.de','gmx.net','web.de','t-online.de','outlook.com','outlook.de','hotmail.com','hotmail.de','icloud.com','me.com','yahoo.com','yahoo.de','freenet.de','posteo.de','mail.de','aol.com','live.de','arcor.de','roundtable.world'];
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
function hintFor(k){const v=S[k];
  if(k==='iban'){if(!v)return null;const x=ibanInfo(v);return [x.lvl,x.msg]}
  if(k==='bic'){const x=bicInfo(v,S.iban);return x&&!x.ok?[x.lvl,x.msg]:null}
  if(k==='mail'){if(!v)return null;if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v))return ['r','Bitte eine vollständige E-Mail-Adresse eintragen, z. B. name@gmx.de.'];const dom=v.split('@')[1].toLowerCase();if(MAILD.includes(dom)||/roundtable\.world$/.test(dom))return null;const best=MAILD.map(d=>[d,lev(dom,d)]).sort((a,b)=>a[1]-b[1])[0];return best&&best[1]>0&&best[1]<=2?['y',`Meintest du ${v.split('@')[0]}@${best[0]}?`]:null}
  if(k==='tisch'){if(!v)return null;return tischOk(v)?null:['r','Nur eine ganze Zahl zwischen 1 und 500, z. B. 133.']}
  return null}
const hintHtml=k=>{const h=hintFor(k);return `<small class="fh ${h?h[0]:''}" id="h-${k}">${h?esc(h[1]):''}</small>`};
const field=(k,l,o={})=>{const h=hintFor(k);return `<label class="f ${o.w||''} ${h?'is-'+h[0]:''}"><span>${l}${o.req?' <b>*</b>':''}</span><input id="f-${k}" data-k="${k}" type="${o.type||'text'}" value="${esc(k==='iban'&&ibanInfo(S[k]).ok?ibanFmt(S[k]):S[k])}" ${o.ph?`placeholder="${esc(o.ph)}"`:''} ${o.im?`inputmode="${o.im}"`:''} autocomplete="${o.ac||'off'}" ${o.min?`min="${esc(o.min)}"`:''} ${o.max?`max="${esc(o.max)}"`:''} ${o.step?`step="${esc(o.step)}"`:''} ${o.type==='date'?'onkeydown="if(event.key!==\'Tab\')event.preventDefault()"':''} ${k==='iban'?'spellcheck="false" autocapitalize="characters"':''}>${hintHtml(k)}</label>`};
const sel=(k,l,opts,o={})=>`<label class="f ${o.w||''}"><span>${l}${o.req?' <b>*</b>':''}</span><select id="f-${k}" data-k="${k}"><option value="">Bitte wählen …</option>${opts.map(([v,t])=>`<option value="${v}" ${S[k]===v?'selected':''}>${esc(t)}</option>`).join('')}</select>${o.hint?`<small class="fh">${esc(o.hint)}</small>`:''}</label>`;
function posAusHtml(p,i){return `<div class="pos" data-i="${i}"><div class="ph"><b>Beleg ${i+1}</b>${S.pos.length>1?`<button type="button" class="lnk" data-del="${i}">entfernen</button>`:''}</div>
  <div class="g"><label class="f"><span>Datum <b>*</b></span><input type="date" data-p="${i}" data-f="d" onkeydown="if(event.key!=='Tab')event.preventDefault()" value="${esc(p.d)}"></label><label class="f"><span>Händler / Firma</span><input data-p="${i}" data-f="hd" value="${esc(p.hd||'')}" placeholder="z. B. Druckerei Müller"></label>
   <label class="f w2"><span>Was wurde gekauft? <b>*</b></span><input data-p="${i}" data-f="txt" value="${esc(p.txt)}" placeholder="z. B. 50 Flyer für den Infostand"></label>
   <label class="f ${numBad(p.amt)||num(p.amt)<0?'is-r':''}"><span>Betrag in € (brutto) <b>*</b></span><input data-p="${i}" data-f="amt" inputmode="decimal" value="${esc(p.amt)}" placeholder="0,00">${numBad(p.amt)?'<small class="fh r">Nur eine Zahl, z. B. 72,99</small>':''}</label></div>
  <div class="up"><label class="btn sec"><input type="file" data-file="${i}" accept="image/*,application/pdf" multiple hidden>Beleg hinzufügen (Foto oder PDF)</label><span class="files">${p.files.map((f,k)=>`<span class="chip">${esc(f.name)} <button type="button" class="x" data-rmf="${i}|${k}" aria-label="Beleg entfernen">×</button></span>`).join('')||'<span class="muted">noch kein Beleg</span>'}</span></div>${reBox(p,i)}</div>`}
function posHtml(p,i){const kind=p.t;return `<div class="pos" data-i="${i}"><div class="ph"><b>Position ${i+1}</b>${S.pos.length>1?`<button type="button" class="lnk" data-del="${i}">entfernen</button>`:''}</div>
  <div class="g">
   <label class="f"><span>Art</span><select data-p="${i}" data-f="t">${PT.map(([v,t])=>`<option value="${v}" ${kind===v?'selected':''}>${t}</option>`).join('')}</select></label>
   <label class="f w2"><span>${kind==='pkw'?'Strecke (von – nach, ggf. über)':kind==='hotel'?'Hotel und Ort':'Beschreibung'}</span><input data-p="${i}" data-f="txt" value="${esc(p.txt)}" placeholder="${kind==='pkw'?'z. B. Esslingen – Aachen und zurück':kind==='bahn'?'z. B. Stuttgart Hbf – Aachen Hbf, Hin- und Rückfahrt':''}"></label>
   ${kind==='pkw'?`<label class="f ${numBad(p.km)?'is-r':''}"><span>Kilometer gesamt</span><input data-p="${i}" data-f="km" inputmode="decimal" value="${esc(p.km)}">${numBad(p.km)?'<small class="fh r">Nur eine Zahl, z. B. 623</small>':''}</label><div class="f calc"><span>× ${KM.toFixed(2).replace('.',',')} € je km</span><b>${eur(amt(p))}</b></div>`
     :`${kind==='hotel'?`<label class="f"><span>Nächte</span><input data-p="${i}" data-f="n" inputmode="numeric" value="${esc(p.n)}"></label>`:''}
      <label class="f ${numBad(p.amt)||num(p.amt)<0?'is-r':''}"><span>Betrag in €</span><input data-p="${i}" data-f="amt" inputmode="decimal" value="${esc(p.amt)}" placeholder="0,00">${numBad(p.amt)?'<small class="fh r">Nur eine Zahl, z. B. 72,99</small>':''}</label>`}
  </div>${kind==='pkw'?'':`<div class="up"><label class="btn sec"><input type="file" data-file="${i}" accept="image/*,application/pdf" multiple hidden>Beleg hinzufügen (Foto oder PDF)</label><span class="files">${p.files.map((f,k)=>`<span class="chip">${esc(f.name)} <button type="button" class="x" data-rmf="${i}|${k}" aria-label="Beleg entfernen">×</button></span>`).join('')||'<span class="muted">noch kein Beleg</span>'}</span></div>${reBox(p,i)}`}</div>`}
function render(){const W=checks(),tot=sum(),aus=r2(tot-vor());{const zh=document.getElementById('zimmerhint');if(zh)zh.textContent=zimmerHint()}
  const pick=`<section class="card artpick"><h2>Was möchtest du einreichen?</h2><div class="arts"><button type="button" class="btn sec art" data-kind="wf"><b>Wachstumsfonds</b><span>Belege zu einem bewilligten Antrag – z. B. Material, Druck, Werbung für Mitgliedergewinnung oder Neugründung</span></button><button type="button" class="btn sec art" data-kind="aus"><b>Auslagenerstattung</b><span>Private Auslagen für RTD, die vorher mit dem Schatzmeister abgestimmt wurden</span></button></div></section>`;
  const back=`<p style="margin:0 0 10px"><button type="button" class="btn sec" data-kind="">‹ ${WF()?'Wachstumsfonds':'Auslagenerstattung'} – andere Auswahl</button></p>`;
  
  if(AUS()){$('#app').innerHTML=`
  <section class="card"><h2>1 · Person</h2><div class="g">${field('vn','Vorname',{req:1,ac:'given-name'})}${field('nn','Nachname',{req:1,ac:'family-name'})}${field('mail','E-Mail für Rückfragen',{req:1,type:'email',ac:'email',w:'w2'})}
   ${WF()?'':sel('fn','Funktion bei RTD (falls vorhanden)',[...FN,['mitgl','keine Funktion / Mitglied']],{})}${!WF()&&(S.fn==='ref'||S.fn==='sonst'||S.fn==='mitgl')?field('ref',S.fn==='ref'?'Referat':S.fn==='mitgl'?'Tisch (z. B. RT 44 Berlin)':'Funktion',{w:'w2'}):''}</div></section>
  ${WF()?`<section class="card"><h2>2 · Tisch</h2><div class="g">${field('tisch','Tischnummer',{req:1,type:'number',im:'numeric',ph:'z. B. 211',min:'1',max:'500',step:'1'})}</div><p class="muted" style="margin:8px 0 0">Ausgezahlt wird gegen Beleg und höchstens bis zum bewilligten Betrag. Die Erstattung kann auch auf das Konto des Tisches gehen.</p></section>`:`<section class="card"><h2>2 · Auslage</h2><div class="g">${field('zweck','Wofür? (Zweck)',{req:1,w:'w4',ph:'z. B. Geschenk zur Charter'})}${sel('ber','Bereich',BER,{req:1,w:'w2'})}${field('abgMit','Vorab abgestimmt mit',{req:1,ph:'z. B. Victor Beuthe (Schatzmeister)'})}</div>
   <p class="muted" style="margin:8px 0 0">Erstattet werden nur Auslagen, die vorher mit dem Schatzmeister bzw. Präsidium abgestimmt wurden, und nur gegen Originalbeleg.</p></section>`}
  <section class="card"><h2>3 · Belege</h2><p class="muted">Pro Beleg Datum, was gekauft wurde und Betrag eintragen und den Beleg als Foto oder PDF hinzufügen.</p>${S.pos.map(posAusHtml).join('')}
   <button type="button" class="btn sec" id="add">+ Weiterer Beleg</button></section>
  <section class="card"><h2>4 · Bankverbindung</h2><div class="g">${field('inh','Kontoinhaber',{req:1,w:'w2'})}${field('iban','IBAN',{req:1,w:'w2',ac:'off'})}${field('bic','BIC (optional, wird bei deutschen Konten ergänzt)',{ph:'z. B. COBADEFFXXX'})}</div></section>
  <section class="card sumcard"><div class="sum"><div class="big"><span>Erstattungsbetrag</span><b>${eur(tot)}</b></div></div>
   ${W.length?`<ul class="chk-list">${W.map(([l,t])=>`<li class="${l}"><i></i>${esc(t)}</li>`).join('')}</ul>`:'<p class="okmsg">Keine Auffälligkeiten.</p>'}
   <label class="chk"><input type="checkbox" data-k="ok" ${S.ok?'checked':''}> ${esc(versTxt())} <b>*</b></label>${sigHtml()}
   <div class="how"><b>So reichst du ein:</b><ol><li>„PDF erstellen“ – die PDF enthält die Aufstellung und alle Belege.</li><li>Die PDF per E-Mail an <b>schatzmeister@round-table.de</b> schicken. Erst mit dieser Mail ist die Erstattung beantragt.</li></ol></div>
   <button type="button" class="btn pri" id="go">PDF erstellen</button><p id="msg" class="muted"></p></section>`;bind();return}
  $('#app').innerHTML=`
  <section class="card"><h2>1 · Person und Funktion</h2><div class="g">${field('vn','Vorname',{req:1,ac:'given-name'})}${field('nn','Nachname',{req:1,ac:'family-name'})}${field('mail','E-Mail für Rückfragen',{req:1,type:'email',ac:'email',w:'w2'})}
   ${sel('fn','Funktion bei RTD',FN,{req:1})}${dRole()?sel('dist','Distrikt',Array.from({length:16},(_,k)=>['D'+(k+1),'Distrikt '+(k+1)]),{req:1}):''}${S.fn==='ref'||S.fn==='sonst'?field('ref',S.fn==='ref'?'Referat':'Funktion',{w:'w2'}):''}</div>
   ${S.fn==='dvp'||S.fn==='dpp'?`<label class="chk"><input type="checkbox" data-k="abg" ${S.abg?'checked':''}> Die Reise ist mit meinem Distriktpräsidenten abgestimmt (FO Ziff. 10).</label>`:''}</section>
  <section class="card"><h2>2 · Reise</h2><div class="g">${sel('anl','Anlass',AN,{req:1,hint:'Findet bei dem Termin ein Beiratsmeeting statt – auch am Rande von FUNTA/CULA oder AGM –, bitte immer „Beiratsmeeting“ wählen.'})}
   ${S.anl==='bm'?sel('bm','Welches Beiratsmeeting? (Kostenstelle)',Object.entries(BMK).map(([k,v])=>[k,k+' · '+v.l]),{req:1,hint:bmVz()?'Verwendungszweck der Erstattung: '+bmVz():''}):''}
   ${S.anl==='tisch'?field('tisch','Tischnummer',{req:1,im:'numeric',ph:'z. B. 133'})+field('ort','Ort des Tisches'):''}
   ${S.anl==='bm'?'':field('anlTxt','Anlass / Bezeichnung',{req:1,w:'w2',ph:'z. B. ACT-HYM Aachen'})}
   ${bmFix()?'':field('von','Termin von',{type:'date',req:1})+field('bis','Termin bis',{type:'date',req:1,min:S.von||''})}</div>${bmFix()?`<p class="muted" style="margin:6px 0 0">Termin: <b>${fd(bmFix().von)} – ${fd(bmFix().bis)}</b> – Ort und Datum sind durch das Beiratsmeeting vorgegeben.</p>`:''}
</section>
  <section class="card"><h2>3 · Kosten und Belege</h2><p class="muted">Pro Position Betrag eintragen und den Beleg als Foto oder PDF hinzufügen. Beim Pkw genügt die Strecke mit Kilometern.</p>${S.pos.map(posHtml).join('')}
   <button type="button" class="btn sec" id="add">+ Weitere Position</button>
</section>
  <section class="card"><h2>4 · Bankverbindung</h2><div class="g">${field('inh','Kontoinhaber',{req:1,w:'w2'})}${field('iban','IBAN',{req:1,w:'w2',ac:'off'})}${field('bic','BIC (optional, wird bei deutschen Konten ergänzt)',{ph:'z. B. COBADEFFXXX'})}</div></section>
  <section class="card sumcard"><div class="sum"><div class="big"><span>Auszahlung</span><b>${eur(tot)}</b></div></div>
   ${W.length?`<ul class="chk-list">${W.map(([l,t])=>`<li class="${l}"><i></i>${esc(t)}</li>`).join('')}</ul>`:'<p class="okmsg">Keine Auffälligkeiten.</p>'}
   <label class="chk"><input type="checkbox" data-k="ok" ${S.ok?'checked':''}> ${esc(versTxt())} <b>*</b></label>${sigHtml()}
   ${DIRECT?`<div class="how"><b>So reichst du ein:</b> Für dich ist die direkte Einreichung freigeschaltet. „Abrechnung einreichen“ übermittelt die Abrechnung mit allen Belegen an den Schatzmeister – eine E-Mail ist nicht nötig.</div>`
     :`<div class="how"><b>So reichst du ein:</b><ol><li>„PDF erstellen“ – die PDF enthält die Abrechnung und alle Belege.</li><li>Die PDF per E-Mail an <b>schatzmeister@round-table.de</b> schicken. Erst mit dieser Mail ist die Abrechnung eingereicht.</li></ol></div>`}
   <button type="button" class="btn pri" id="go">${DIRECT?'Abrechnung einreichen':'PDF erstellen'}</button><p id="msg" class="muted"></p></section>`;
  bind()}
function missing(){const m=[];if(!S.art){m.push('Art der Einreichung');return m}
  if(AUS()){if(!S.vn||!S.nn)m.push('Name');if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(S.mail))m.push('E-Mail');if(WF()){if(!tischOk(S.tisch))m.push('Tischnummer (1–500)')}else{if(!S.zweck)m.push('Zweck');if(!S.ber||S.ber==='wf')m.push('Bereich');if(!S.abgMit)m.push('Vorab abgestimmt mit');}
    S.pos.forEach((p,i)=>{const n=' (Beleg '+(i+1)+')';if(!p.d)m.push('Datum'+n);if(!String(p.txt||'').trim())m.push('Was gekauft'+n);if(numBad(p.amt)||!(amt(p)>0))m.push('Betrag'+n);if(!(p.files||[]).length)m.push('Beleg-Datei'+n)});
    if(!S.inh)m.push('Kontoinhaber');if(!ibanOk(S.iban))m.push('gültige IBAN');{const b=bicInfo(S.bic,S.iban);if(b&&b.lvl==='r')m.push('gültiger BIC (oder leer lassen)')}if(!S.ok)m.push('Versicherung');if(!S.sig)m.push('Unterschrift');return m}if(!S.vn||!S.nn)m.push('Name');if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(S.mail))m.push('E-Mail');if(!S.fn)m.push('Funktion');if(dRole()&&!S.dist)m.push('Distrikt');if(!S.anl)m.push('Anlass');if(S.anl==='bm'&&!BMK[S.bm])m.push('Beiratsmeeting');if(S.anl==='tisch'&&!tischOk(S.tisch))m.push('Tischnummer');
  if(!S.von)m.push('Termin von');if(!S.bis)m.push('Termin bis');if(S.von&&S.bis&&S.bis<S.von)m.push('Termin bis nicht vor Termin von');if(!S.inh)m.push('Kontoinhaber');if(!ibanOk(S.iban))m.push('gültige IBAN');{const b=bicInfo(S.bic,S.iban);if(b&&b.lvl==='r')m.push('gültiger BIC (oder leer lassen)')}if(S.pos.some(p=>numBad(p.t==='pkw'?p.km:p.amt)||num(p.t==='pkw'?p.km:p.amt)<0))m.push('lesbare Beträge');{const yr=new Date().getFullYear();if(S.von&&Math.abs(+S.von.slice(0,4)-yr)>1)m.push('plausibles Datum')}if(S.anl&&S.anl!=='bm'&&!String(S.anlTxt||'').trim())m.push('Anlass / Bezeichnung');S.pos.forEach((p,i)=>{if(!(amt(p)>0))return;const n=' (Position '+(i+1)+')';if(!String(p.txt||'').trim())m.push((p.t==='pkw'?'Strecke':'Beschreibung')+n);if(p.t!=='pkw'&&!(p.files||[]).length)m.push('Beleg'+n)});if(!S.ok)m.push('Versicherung');if(!S.sig)m.push('Unterschrift');if(sum()<=0)m.push('mindestens ein Betrag');return m}
function bind(){document.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>{S.kind=b.dataset.kind;if(S.kind!=='wf'&&S.ber==='wf'){S.ber='';S.zweck=''}save();render();window.scrollTo(0,0)}));
  document.querySelectorAll('[data-k]').forEach(el=>el.addEventListener('change',e=>{const k=el.dataset.k;S[k]=el.type==='checkbox'?el.checked:el.value.trim();if(k==='iban')S.iban=S.iban.toUpperCase().replace(/[\s.-]+/g,'');if(k==='bic')S.bic=S.bic.toUpperCase().replace(/\s+/g,'');if(k==='iban'){const ii=ibanInfo(S.iban);if(!S.bic||S.bic===S._bic){S.bic=ii.bic||'';S._bic=S.bic}}if(k==='von'&&S.von)S.pos.forEach(p=>{if(!p.d)p.d=S.von});if(k==='vn'||k==='nn'){if(!S.inh||S.inh===S._inh){S.inh=(S.vn+' '+S.nn).trim();S._inh=S.inh}}save();render()}));
  ['iban','bic','mail','tisch','vor'].forEach(k=>{const el=$('#f-'+k);if(!el)return;el.addEventListener('input',()=>{const old=S[k];S[k]=el.value.trim();if(k==='iban'||k==='bic')S[k]=S[k].toUpperCase();const h=hintFor(k),box=$('#h-'+k),lab=el.closest('.f');S[k]=old;
      let live=h;if(k==='iban'){const raw=el.value.replace(/[\s.-]/g,'').toUpperCase(),L=IBAN_LEN[raw.slice(0,2)];if(h&&h[0]==='r'&&L&&raw.length<L&&/^[A-Z]{2}\d*[A-Z0-9]*$/.test(raw)&&!(raw.slice(0,2)==='DE'&&/[^0-9]/.test(raw.slice(4))))live=['',`${raw.length} von ${L} Stellen`];else if(h&&h[0]==='r'&&raw.length<4)live=null}if(box){box.className='fh '+(live?live[0]:'');box.textContent=live?live[1]:''}lab.classList.remove('is-r','is-y','is-g');if(live)lab.classList.add('is-'+live[0])})});
  document.querySelectorAll('[data-p]').forEach(el=>el.addEventListener('change',()=>{const p=S.pos[+el.dataset.p];p[el.dataset.f]=el.type==='checkbox'?el.checked:el.value.trim();save();render()}));sigBind();
  document.querySelectorAll('[data-del]').forEach(el=>el.addEventListener('click',()=>{S.pos.splice(+el.dataset.del,1);save();render()}));
  document.querySelectorAll('[data-rmf]').forEach(el=>el.addEventListener('click',()=>{const [i,k]=el.dataset.rmf.split('|').map(Number);S.pos[i].files.splice(k,1);render()}));
  document.querySelectorAll('[data-file]').forEach(el=>el.addEventListener('change',()=>{const p=S.pos[+el.dataset.file];for(const f of el.files)p.files.push(f);render()}));
  document.querySelectorAll('[data-art]').forEach(el=>el.addEventListener('click',()=>{const a=el.dataset.art;if(a===S.art)return;if(S.art)S[S.art==='aus'?'posA':'posR']=S.pos;S.art=a;S.pos=(a==='aus'?S.posA:S.posR)||[a==='aus'?newPosA():{t:'bahn',d:S.von||'',txt:'',km:'',kl:'2',n:'',amt:'',files:[]}];S.ok=false;save();render();window.scrollTo({top:0})}));
  const ad=$('#add');if(ad)ad.addEventListener('click',()=>{S.pos.push(AUS()?{...newPosA(),d:''}:{t:'bahn',d:S.von||'',txt:'',km:'',kl:'2',n:'',amt:'',files:[]});save();render()});
  const go=$('#go');if(go)go.addEventListener('click',build)}
/* ---------- PDF ---------- */
const MAP={'€':128,'‚':130,'„':132,'…':133,'–':150,'—':151,'‘':145,'’':146,'“':147,'”':148,'•':149,'·':183};
const code=ch=>MAP[ch]!=null?MAP[ch]:ch.charCodeAt(0)>255?63:ch.charCodeAt(0);
const tw=(s,sz,b)=>{let w=0;for(const ch of String(s)){const c=code(ch);w+=c>=32?RF[b?'b':'r'].w[c-32]:500}return w*sz/1000};
let PAGE1_SIG=0;function page1(D){const W=595,H=842,ops=[],L=56,R=W-56;const t=s=>{let o='';for(const ch of String(s)){const h=String.fromCharCode(code(ch));o+=(h==='('||h===')'||h==='\\')?'\\'+h:h}return o};
  const Y=y=>(H-y).toFixed(2),rgb=c=>c.map(v=>(v/255).toFixed(3)).join(' ');const BL=[59,121,163],YE=[243,205,0],INK=[0,0,0],LN=[108,151,186],WH=[255,255,255];
  const txt=(x,y,s,sz,o={})=>{const xx=o.r?x-tw(s,sz,o.b):x;ops.push(`BT ${rgb(o.col||INK)} rg /${o.b?'F2':'F1'} ${sz} Tf ${xx.toFixed(2)} ${Y(y)} Td (${t(s)}) Tj ET`)};
  const rect=(x,y,w,h,c)=>ops.push(`${rgb(c)} rg ${x.toFixed(2)} ${(H-y-h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
  const line=(x1,y1,x2,y2,c,lw)=>ops.push(`${rgb(c)} RG ${lw||0.5} w ${x1} ${Y(y1)} m ${x2} ${Y(y2)} l S`);
  const wrap=(s,w,sz,b)=>{const out=[];let cur='';for(const wd of String(s).split(/\s+/)){const n=cur?cur+' '+wd:wd;if(tw(n,sz,b)>w&&cur){out.push(cur);cur=wd}else cur=n}if(cur)out.push(cur);return out.length?out:['']};
  const bh=W*329/1600;ops.push(`q ${W} 0 0 ${bh.toFixed(2)} 0 ${(H-bh).toFixed(2)} cm /Im1 Do Q`);
  const A=D.art==='aus';let y=158;txt(L,y,A?(D.ber==='wf'?'Wachstumsfonds – Belege':'Auslagenerstattung'):'Reisekostenabrechnung',20,{b:1,col:BL});txt(R,y,'eingereicht am '+fd(D.created.slice(0,10)),9,{r:1});y+=22;
  const kv=A?[['Name',`${D.vn} ${D.nn}`],...(D.ber==='wf'?[]:[['Funktion',D.fnText||'–']]),['E-Mail',D.mail],...(D.ber==='wf'?[]:[['Zweck',D.zweck],['Bereich',D.berText]]),...(D.ber==='wf'?[['Tischnummer','RT '+(D.tisch||'–')]]:[['Vorab abgestimmt mit',D.abgAm?`${D.abgMit}, am ${fd(D.abgAm)}`:D.abgMit]])]:[['Name',`${D.vn} ${D.nn}`],['Funktion',D.fnText],['E-Mail',D.mail],['Anlass',D.anlText],...(D.bmKst?[['Kostenstelle',D.bmKst],['Verwendungszweck',D.vz]]:[]),['Termin',fd(D.von)+(D.bis&&D.bis!==D.von?' – '+fd(D.bis):'')]];
  kv.forEach(([k,v],n)=>{const col=n%2,row=Math.floor(n/2),x=col?L+250:L,yy=y+row*26;txt(x,yy,k,8,{col:BL});wrap(v,235,9.5).slice(0,1).forEach(l=>txt(x,yy+12,l,9.5))});y+=3*26+10;
  if(D.abg)txt(L,y,'Mit dem Distriktpräsidenten abgestimmt (FO Ziff. 10).',8.5),y+=12;
  y+=6;const cP=L+6,cD=L+30,cA=L+92,cT=L+190,cB=R-70,cS=R-6;rect(L,y,R-L,20,BL);[['Pos.',cP],['Datum',cD],['Art',cA],['Beschreibung',cT]].forEach(([s,x])=>txt(x,y+13.5,s,8.5,{b:1,col:WH}));txt(cB,y+13.5,A?'Dateien':'Belege',8.5,{b:1,col:WH,r:1});txt(cS,y+13.5,'Betrag',8.5,{b:1,col:WH,r:1});y+=20;
  D.pos.forEach((p,n)=>{const ls=wrap(p.desc,cB-cT-40,8.5);const h=Math.max(18,ls.length*11+7);txt(cP,y+12.5,String(n+1),8.5);txt(cD,y+12.5,fd(p.d),8.5);txt(cA,y+12.5,p.art,8.5);ls.forEach((l,k)=>txt(cT,y+12.5+k*11,l,8.5));txt(cB,y+12.5,p.t==='pkw'?'–':String(p.belege)+(p.amt>250?(p.re?' · RE ok':' · RE fehlt'):''),8.5,{r:1});txt(cS,y+12.5,eur(p.amt),8.5,{r:1});y+=h;line(L,y,R,y,LN,0.4)});
  y+=6;txt(cT,y+12,'Summe Kosten',9.5);txt(cS,y+12,eur(D.summe),9.5,{r:1});y+=16;
  rect(L,y+2,R-L,24,YE);txt(cT,y+18,A?'Erstattungsbetrag':'Auszahlungsbetrag',10.5,{b:1});txt(cS,y+18,eur(D.auszahlung),11,{b:1,r:1});y+=42;
  txt(L,y,'Bankverbindung',10,{b:1,col:BL});y+=15;[['Kontoinhaber',D.inh],['IBAN',ibanFmt(D.iban)],['BIC',D.bic||'–']].forEach(([k,v])=>{txt(L,y,k,9);txt(L+90,y,v,9,{b:k==='IBAN'});y+=13});y+=8;
  if(D.hints.length){txt(L,y,'Hinweise aus der automatischen Prüfung',10,{b:1,col:BL});y+=14;D.hints.forEach(([l,h])=>{rect(L,y-7,6,6,l==='r'?[195,50,31]:YE);wrap(h,R-L-14,8.5).forEach(s=>{txt(L+12,y,s,8.5);y+=11});y+=2});y+=6}
  txt(L,y,'Versicherung',10,{b:1,col:BL});y+=14;wrap('[X] '+D.vers,R-L,8.5).forEach(s=>{txt(L,y,s,8.5);y+=11});y+=4;wrap(`Elektronisch erstellt und unterschrieben von ${D.vn} ${D.nn} am ${fd(D.sigAt.slice(0,10))} um ${new Date(D.sigAt).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})} Uhr. Belege sind dieser Datei als Folgeseiten angehängt.`,R-L,8.5).forEach(s=>{txt(L,y,s,8.5);y+=11});y+=6;PAGE1_SIG=y;
  line(L,800,R,800,LN,0.4);txt(L,812,A?(D.ber==='wf'?'Round Table Deutschland · Wachstumsfonds · Einreichen bei schatzmeister@round-table.de':'Round Table Deutschland · Auslagenerstattung · Einreichen bei schatzmeister@round-table.de'):'Round Table Deutschland · Reisekostenabrechnung nach Finanzordnung Ziff. 7–12 · Einreichen bei schatzmeister@round-table.de',7);
  const objs=[];const add=s=>{objs.push(s);return objs.length};
  const font=k=>{const F=RF[k],bin=atob(F.f);const ff=add(`<< /Length ${bin.length} /Length1 ${bin.length} >>\nstream\n${bin}\nendstream`);const d=add(`<< /Type /FontDescriptor /FontName /RTDAAA+${F.nm} /Flags 32 /FontBBox [${F.bbox.join(' ')}] /ItalicAngle 0 /Ascent ${F.asc} /Descent ${F.desc} /CapHeight ${F.cap} /StemV ${k==='b'?140:80} /FontFile2 ${ff} 0 R >>`);return add(`<< /Type /Font /Subtype /TrueType /BaseFont /RTDAAA+${F.nm} /FirstChar 32 /LastChar 255 /Widths [${F.w.join(' ')}] /Encoding /WinAnsiEncoding /FontDescriptor ${d} 0 R >>`)};
  const f1=font('r'),f2=font('b');const img=atob(BAN);const im=add(`<< /Type /XObject /Subtype /Image /Width 1600 /Height 329 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n${img}\nendstream`);
  const cs=ops.join('\n');const c=add(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);const pg=add(`<< /Type /Page /Parent ${objs.length+2} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> /XObject << /Im1 ${im} 0 R >> >> /Contents ${c} 0 R >>`);
  const pgs=add(`<< /Type /Pages /Kids [${pg} 0 R] /Count 1 >>`);const cat=add(`<< /Type /Catalog /Pages ${pgs} 0 R >>`);
  let out='%PDF-1.4\n',xr=[];objs.forEach((o,k)=>{xr.push(out.length);out+=`${k+1} 0 obj\n${o}\nendobj\n`});const xs=out.length;out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n${xr.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<< /Size ${objs.length+1} /Root ${cat} 0 R >>\nstartxref\n${xs}\n%%EOF`;
  const u=new Uint8Array(out.length);for(let k=0;k<out.length;k++)u[k]=out.charCodeAt(k)&255;return u}
async function toJpeg(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Bild nicht lesbar'));i.src=url});
  const m=1800,sc=Math.min(1,m/Math.max(img.naturalWidth,img.naturalHeight)),cv=document.createElement('canvas');cv.width=Math.round(img.naturalWidth*sc);cv.height=Math.round(img.naturalHeight*sc);const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);
  const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',0.82));return {data:new Uint8Array(await b.arrayBuffer()),w:cv.width,h:cv.height}}finally{URL.revokeObjectURL(url)}}
function b64u(str){return btoa(String.fromCharCode(...new TextEncoder().encode(str)))}
let DIRECT=false,RKA_CAP=null;
/* Download-Funktion schon beim Laden anfordern, damit das Speichern direkt im Klick passiert */
let DLP=null;const dlGet=async()=>{try{if(!DLP)DLP=(window.claude&&window.claude.use)?window.claude.use('downloads'):Promise.resolve(null);return await DLP}catch(e){return null}};setTimeout(()=>{dlGet()},0);
const RKA_SA=!window.claude; /* eigenständige Seite (z. B. RTD-Website) statt Claude-Ansicht */
async function dlSave(fn,bytes){
  if(RKA_SA){try{const u=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));const a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),120000);return {ok:true}}catch(e){return {ok:false,why:'Speichern nicht möglich'+(e&&e.message?': '+e.message:'')+'.'}}}
  const d=await dlGet();if(!d)return {ok:false,blocked:true,why:'In dieser Ansicht (claude.ai ohne Anmeldung) darf die Seite keine Dateien speichern.'};
  try{await d.save({filename:fn,data:bytes});return {ok:true}}catch(e){const c=e&&(e.code||e.name)||'';return {ok:false,why:c==='declined'||/abort|cancel/i.test(c)?'Speichern wurde abgebrochen.':'Speichern nicht möglich'+(e&&e.message?': '+e.message:'')+'.'}}}
/* Teilen-Menü (iPhone/Android): PDF direkt an die Mail-App übergeben – nur auf der eigenständigen Seite verfügbar */
function canShareFile(fn,bytes){try{return !!(navigator.canShare&&navigator.share&&navigator.canShare({files:[new File([bytes],fn,{type:'application/pdf'})]}))}catch(e){return false}}
async function shareFile(fn,bytes,subj){try{await navigator.share({files:[new File([bytes],fn,{type:'application/pdf'})],title:subj,text:'Bitte an schatzmeister@round-table.de schicken.'});return {ok:true}}catch(e){return {ok:false,why:e&&e.name==='AbortError'?'Teilen abgebrochen.':'Teilen nicht möglich'+(e&&e.message?': '+e.message:'')+'.'}}}
async function rkaSend(bytes,fn,D){try{const {db,as,us}=RKA_CAP;const uid=await us.id();if(!uid)return false;
  const a=await as.upload(new Blob([bytes],{type:'application/pdf'}));const id=new Date().toISOString().replace(/[^0-9]/g,'').slice(0,14)+Math.random().toString(36).slice(2,6);
  await db.doc('inbox/'+uid).set({letzte:new Date().toISOString(),name:(D.vn+' '+D.nn).trim()});
  await db.doc('inbox/'+uid+'/rka/'+id).set({asset:a.id,datei:fn,name:(D.vn+' '+D.nn).trim(),mail:D.mail,anlass:D.anlText,von:D.von,betrag:D.auszahlung,eingang:new Date().toISOString(),st:'neu'});return true}catch(e){console.warn('rkaSend',e);return false}}
async function build(){const msg=$('#msg');const m=missing();if(m.length){msg.textContent='Bitte noch ausfüllen: '+m.join(', ')+'.';msg.className='err';return}
  if(!window.PDFLib){msg.textContent='Die PDF-Funktion lädt noch – bitte in ein paar Sekunden erneut klicken.';return}
  msg.className='muted';msg.textContent='PDF wird erstellt …';const btn=$('#go');btn.disabled=true;
  try{const {PDFDocument,StandardFonts,rgb}=PDFLib;
    const anlText=(S.anl==='bm'&&BMK[S.bm]?BMK[S.bm].l:(anL[S.anl]||''))+(S.anl==='tisch'?` RT ${S.tisch}${S.ort?' '+S.ort:''}`:'')+(S.anlTxt?' · '+S.anlTxt:'');
    const fnText=(S.fn==='mitgl'?'Mitglied':(fnL[S.fn]||''))+(dRole()&&S.dist?' '+S.dist:'')+(S.ref?' · '+S.ref:'');const A=AUS(),dts=S.pos.map(p=>p.d).filter(Boolean).sort();
    syncD();const D={v:VER,art:A?'aus':'rk',...(A?{zweck:S.zweck,ber:S.ber,berText:berL[S.ber]||'',abgMit:S.abgMit,abgAm:S.abgAm,...(S.ber==='wf'?{wfNr:'',wfText:'',tisch:S.tisch}:{})}:{}),created:new Date().toISOString(),vn:S.vn,nn:S.nn,mail:S.mail,fn:S.fn,fnText,dist:S.dist,ref:S.ref,anl:S.anl,bm:S.bm,bmKst:S.anl==='bm'?S.bm:'',bmNr:S.anl==='bm'&&BMK[S.bm]?BMK[S.bm].n:'',vz:bmVz(),tisch:S.tisch,ort:S.ort,anlTxt:A?S.zweck:S.anlTxt,anlText:A?'Auslage: '+S.zweck:anlText,von:A?(dts[0]||''):S.von,bis:A?(dts[dts.length-1]||''):S.bis,start:S.start,ziel:S.ziel,abg:!!S.abg,gen:false,genTxt:'',vers:versTxt(),ok:!!S.ok,sigAt:S.sigAt||new Date().toISOString(),form:FM0,inh:S.inh,iban:S.iban.replace(/\s/g,'').replace(/(.{4})/g,'$1 ').trim(),bic:S.bic.toUpperCase(),
      pos:S.pos.map(p=>({t:p.t,art:ptL[p.t],d:p.d,txt:p.txt,desc:(p.t==='beleg'?[p.hd,p.txt].filter(Boolean).join(' · '):p.t==='pkw'?`${p.txt} · ${p.km} km × ${KM.toFixed(2).replace('.',',')} €`:p.t==='hotel'?`${p.txt} · ${p.n||1} Nacht/Nächte`:p.txt)||ptL[p.t],km:p.km,kl:p.kl,n:p.n,amt:amt(p),re:!!p.re,belege:p.files.length,files:p.files.map(f=>f.name)})),
      summe:sum(),vorschuss:0,auszahlung:sum(),hints:checks()};
    const doc=await PDFDocument.load(page1(D));const hf=await doc.embedFont(StandardFonts.Helvetica);const bad=[];
    {const sig=await doc.embedPng(Uint8Array.from(atob(S.sig.split(',')[1]),c=>c.charCodeAt(0)));let pg=doc.getPage(0),yy=PAGE1_SIG;if(yy+78>792){pg=doc.insertPage(1,[595,842]);yy=60}
      const h=56,w=h*600/160;pg.drawImage(sig,{x:56,y:842-yy-h,width:w,height:h});pg.drawLine({start:{x:56,y:842-yy-h-2},end:{x:56+w,y:842-yy-h-2},thickness:0.5,color:rgb(0.42,0.59,0.73)});pg.drawText(('Unterschrift '+S.vn+' '+S.nn).replace(/[^\x20-\x7E\xA0-\xFF]/g,'?'),{x:56,y:842-yy-h-12,size:7.5,font:hf,color:rgb(0.23,0.47,0.64)})}
    for(const [i,p] of S.pos.entries())for(const f of p.files){const lab=(A?`Beleg ${i+1}: ${f.name}`:`Beleg zu Position ${i+1} (${ptL[p.t]}): ${f.name}`).replace(/[^\x20-\x7E\xA0-\xFF]/g,'?');
      try{if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){const src=await PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});const cp=await doc.copyPages(src,src.getPageIndices());cp.forEach(pg=>{doc.addPage(pg);const {height}=pg.getSize();pg.drawText(lab,{x:20,y:height-14,size:7,font:hf,color:rgb(0.23,0.47,0.64)})})}
        else{const j=await toJpeg(f);const im=await doc.embedJpg(j.data);const pg=doc.addPage([595,842]);const s=Math.min(535/j.w,760/j.h);pg.drawImage(im,{x:(595-j.w*s)/2,y:30+(760-j.h*s)/2,width:j.w*s,height:j.h*s});pg.drawText(lab,{x:30,y:815,size:8,font:hf,color:rgb(0.23,0.47,0.64)})}}
      catch(e){bad.push(f.name)}}
    if(bad.length){msg.className='err';msg.textContent='Diese Belege ließen sich nicht einlesen (z. B. geschützte PDF oder HEIC-Foto): '+bad.join(', ')+'. Bitte als Foto (JPG) oder Screenshot hinzufügen.';btn.disabled=false;return}
    const json=JSON.stringify(D);doc.setTitle(A?`Auslagenerstattung ${S.vn} ${S.nn} ${fd(D.von)}`:`Reisekostenabrechnung ${S.vn} ${S.nn} ${fd(S.von)}`);doc.setAuthor(`${S.vn} ${S.nn}`);doc.setSubject('RTDRKA1:'+b64u(json));doc.setCreator('RTD Reisekostenformular');
    await doc.attach(new TextEncoder().encode(json),'rka-daten.json',{mimeType:'application/json',description:'Abrechnungsdaten für das RTD Budget-Cockpit'});
    const bytes=await doc.save({useObjectStreams:false});const fn=(A?`${S.ber==='wf'?'WF_RT'+S.tisch+'_':'AUSL_'}${S.nn}_${S.vn}_${(S.ber==='wf'?'':S.zweck||'').replace(/[^A-Za-z0-9ÄÖÜäöüß-]+/g,'-').slice(0,40)}_${D.von}.pdf`:`RKA_${S.nn}_${S.vn}_${(S.anl==='bm'&&BMK[S.bm]?BMK[S.bm].l.replace('Beiratsmeeting','BM'):S.anlTxt||anL[S.anl]||'').replace(/[^A-Za-z0-9ÄÖÜäöüß-]+/g,'-')}_${S.von}.pdf`).replace(/-+/g,'-');
    const subj0=`RKA ${S.vn} ${S.nn} – ${anlText} – ${fd(S.von)}`;
    if(DIRECT){msg.textContent='Wird eingereicht …';const r=await rkaSend(bytes,fn,D);
      if(r){window.__rkaLast={bytes,fn};msg.className='done';msg.innerHTML=`<b>Eingereicht.</b> Deine Abrechnung liegt mit allen Belegen beim Schatzmeister – eine E-Mail ist nicht nötig. Nach der Prüfung wird überwiesen, und du bekommst dann eine Mail mit dem Stand deines Budgets.<br><a href="#" id="rkacopy">Kopie als PDF für deine Unterlagen speichern</a>`;
        const c=$('#rkacopy');if(c)c.addEventListener('click',async e=>{e.preventDefault();await dlSave(fn,bytes)});return}
      DIRECT=false;msg.textContent='Direktes Einreichen hat gerade nicht geklappt – stattdessen wird die PDF gespeichert, bitte per E-Mail schicken …'}
    const subjS=A?`Auslagen ${S.vn} ${S.nn} – ${S.zweck} – ${eur(r2(sum()))}`:`RKA ${S.vn} ${S.nn} – ${fd(S.von)}`;window.__rkaLast={bytes,fn,subj:subjS};const shr=RKA_SA&&canShareFile(fn,bytes);const sv=shr?{ok:false,share:true}:await dlSave(fn,bytes);const ok=sv.ok;
    const subj=A?`Auslagen ${S.vn} ${S.nn} – ${S.zweck} – ${eur(D.auszahlung)}`:`RKA ${S.vn} ${S.nn} – ${anlText} – ${fd(S.von)}`;
    msg.className='done';msg.innerHTML=(sv.share?`<b>Die PDF ist fertig.</b><br><button type="button" class="btn pri" id="rkashare">PDF an Mail übergeben (Teilen)</button> <button type="button" class="btn" id="rkasave">PDF speichern</button><br>`:ok?`<b>PDF gespeichert: ${esc(fn)}</b><br>`:sv.blocked?`<b>Die PDF ist fertig, kann hier aber nicht gespeichert werden.</b> ${esc(sv.why)} ${RKA_ALT?`Bitte das Formular über <a href="${esc(RKA_ALT)}">${esc(RKA_ALT)}</a> ausfüllen – dort funktioniert Speichern und Teilen.`:'Bitte bei claude.ai anmelden und erneut auf „PDF erstellen“ tippen.'}<br>`:`<b>Die PDF ist fertig, wurde aber noch nicht gespeichert.</b> ${esc(sv.why||'')} <button type="button" class="btn pri" id="rkasave">PDF jetzt speichern</button><br>`)+`<b>Noch ein Schritt:</b> Schicke die PDF jetzt per E-Mail an <b>schatzmeister@round-table.de</b> – erst dann ist die Abrechnung eingereicht. Betreff: <i>${esc(subj)}</i>. <a href="mailto:schatzmeister@round-table.de?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent('Hallo Schatzmeister,\n\nanbei meine '+(A?(WF()?'Belege zum Wachstumsfonds-Antrag':'Auslagenerstattung'):'Reisekostenabrechnung')+' (PDF mit allen Belegen).\n\nDanke & YiT,\n'+S.vn)}">Mail vorbereiten</a> (die PDF bitte selbst anhängen; am iPhone liegt sie in der Dateien-App unter Downloads).`}
  catch(e){msg.className='err';msg.textContent='Fehler beim Erstellen: '+(e.message||e)}finally{btn.disabled=false}}
render();
const RKA_ALT=window.RKA_ALT||'';
if(!RKA_SA)setTimeout(async()=>{const d=await dlGet();if(d)return;const app=document.getElementById('app');if(!app||document.getElementById('rkaban'))return;const bn=document.createElement('div');bn.id='rkaban';bn.className='banner warn';bn.style.cssText='margin:0 0 14px;padding:12px 14px;border:2px solid #F3CD00;border-radius:10px;background:#fff8d6;color:#3d3200';
  bn.innerHTML=RKA_ALT?`<b>Bitte dieses Formular hier öffnen:</b> <a href="${esc(RKA_ALT)}">${esc(RKA_ALT)}</a><br>In der claude.ai-Ansicht ohne Anmeldung kann die PDF nicht gespeichert werden.`:'<b>Hinweis:</b> In der claude.ai-Ansicht ohne Anmeldung kann die PDF nicht gespeichert werden. Bitte vorher bei claude.ai anmelden.';app.parentNode.insertBefore(bn,app)},50);
if(!window.__rkaSH){window.__rkaSH=1;document.addEventListener('click',async e=>{const b=e.target&&e.target.closest&&e.target.closest('#rkashare');if(!b||!window.__rkaLast)return;e.preventDefault();const L=window.__rkaLast;const r=await shareFile(L.fn,L.bytes,L.subj);let n=b.parentElement.querySelector('.svwhy');if(!n){n=document.createElement('span');n.className='svwhy';b.parentElement.insertBefore(n,b.nextSibling)}n.className='svwhy '+(r.ok?'':'err');n.textContent=r.ok?' ✓ übergeben – in der Mail-App an schatzmeister@round-table.de senden.':' '+r.why})}
if(!window.__rkaSV){window.__rkaSV=1;document.addEventListener('click',async e=>{const b=e.target&&e.target.closest&&e.target.closest('#rkasave');if(!b||!window.__rkaLast)return;e.preventDefault();b.disabled=true;const L=window.__rkaLast;const r=await dlSave(L.fn,L.bytes);b.disabled=false;
  if(r.ok){b.replaceWith(Object.assign(document.createElement('b'),{textContent:'PDF gespeichert: '+L.fn}))}else{let n=b.nextElementSibling;if(!n||!n.classList.contains('svwhy')){n=document.createElement('span');n.className='svwhy err';b.after(n)}n.textContent=' '+r.why}})}
if(!window.__rkaDP){window.__rkaDP=1;document.addEventListener('click',e=>{const t=e.target;if(t&&t.tagName==='INPUT'&&t.type==='date'&&typeof t.showPicker==='function'){try{t.showPicker()}catch(x){}}})}
const RKA_DIRECT_ON=false;(async()=>{try{if(!RKA_DIRECT_ON||!window.claude||!window.claude.use)return;const [db,as,us]=await Promise.all(['db','assets','user'].map(n=>window.claude.use(n).catch(()=>null)));if(!db||!as||!us)return;
  const own=await us.isOwner().catch(()=>false);const cw=await us.can('data.write').catch(()=>null);if(!own&&cw===false)return;RKA_CAP={db,as,us};DIRECT=true;render()}catch(e){}})();
}