// Cartea cu noutăți 📒 (ideea lui Mihai): toate actualizările jocului, cele mai noi primele.
// Când apare o actualizare nouă și intri în joc, îți arată singură ce e nou.
// CA SĂ ADAUGI O NOUTATE: pune un rând nou SUS în lista NOUTATI (cu o „versiune” nouă).
import { salveaza, type Progres } from '../joc/Salvare';
import { sunete } from '../audio/Sunete';
import { t } from '../i18n';

export interface Noutate { versiune: string; data: string; titlu: string; lucruri: string[] }

export const NOUTATI: Noutate[] = [
  { versiune: '2026-12-19a', data: '19 decembrie', titlu: 'Grafică nouă, ca în desenele animate', lucruri: [
    '✨ Umbre clare, ca în desene animate, și contur închis la personaj, animal și accesorii',
    '👀 Ochi mai mari și mai expresivi',
    '🔴 Laserele strălucesc (miez alb și aură roșie)',
    '🌌 Cer în degrade și margini netede, mai clare',
    '⚙️ În Setări → Grafică poți alege „Rapidă” dacă telefonul merge greu',
  ] },
  { versiune: '2026-11-18f', data: '18 noiembrie', titlu: 'Nivel nou: Ușa cu trei butoane', lucruri: [
    '🔴 Ușa cu trei butoane (ideea lui Mihai): un nivel-puzzle – calcă pe 3 butoane, pe 3 drumuri diferite, ca să se deschidă ușa spre final',
  ] },
  { versiune: '2026-11-18e', data: '18 noiembrie', titlu: 'Nivel nou: Simulatorul de univers', lucruri: [
    '🪐 Simulatorul de univers (ideea lui Mihai): planete care se învârt pe orbite în jurul soarelui, comete, o gaură neagră care te trage și luni în jurul unei planete de foc',
  ] },
  { versiune: '2026-11-18d', data: '18 noiembrie', titlu: 'Nivel nou: Piesele care cad', lucruri: [
    '🧩 Piesele care cad (ideea lui Mihai): drum din piese de 4 cuburi, piese care cad din cer, linii complete care se sparg și un turn din piese',
  ] },
  { versiune: '2026-11-18c', data: '18 noiembrie', titlu: 'Muuulte lucruri noi în cufere', lucruri: [
    '🎁 24 de accesorii noi care se găsesc DOAR în cufere (bloc de iarbă pe cap, târnăcop de cristal, aripi de dragon, mini-robot…)',
    '🕺 12 stiluri de mers din cufere: iepuraș, robot, ninja, pinguin, supererou, balerin…',
    '🟫 4 cufere gratis ascunse în Lumea din cuburi',
  ] },
  { versiune: '2026-11-18b', data: '18 noiembrie', titlu: 'Nivel nou: Insula furtunii', lucruri: [
    '🌪️ Insula furtunii (ideea lui Mihai): sari din autobuzul zburător, fugi de furtuna mov, urcă rampa de lemn, platforma de lansare și acoperișurile turnurilor',
  ] },
  { versiune: '2026-11-18a', data: '18 noiembrie', titlu: 'Nivel nou: Lumea din cuburi', lucruri: [
    '🟫 Lumea din cuburi (ideea lui Mihai): blocuri pixelate de iarbă, piatră, lemn și frunze, pod peste lavă, nisip care cade, bloc săltăreț, apă care curge și un copac uriaș',
  ] },
  { versiune: '2026-11-15d', data: '15 noiembrie', titlu: 'Nivel nou: Parada finală 🎆', lucruri: [
    '🎆 Parada finală: ultimul nivel din seria „un nivel la 5 ore” – câte puțin din toate, cu artificii la final!',
  ] },
  { versiune: '2026-11-15c', data: '15 noiembrie', titlu: 'Nivel nou: Circul cosmic', lucruri: [
    '🎪 Circul cosmic: sârma funambulului, trambuline de circ, trapezul, bastonul jonglerului și tunul care te aruncă la final',
  ] },
  { versiune: '2026-11-15b', data: '15 noiembrie', titlu: 'Nivel nou: Templul din junglă', lucruri: [
    '🛕 Templul din junglă: pietre care se scufundă în lavă, trunchiuri care se leagănă, treptele piramidei, o frunză-trambulină și o statuie de aur',
  ] },
  { versiune: '2026-11-15a', data: '15 noiembrie', titlu: 'Nivel nou: Fabrica de vreme', lucruri: [
    '⛈️ Fabrica de vreme: fulgere care clipesc, zăpadă alunecoasă, vânt, un nor de ploaie care te ridică și nori care se destramă',
  ] },
  { versiune: '2026-11-14e', data: '14 noiembrie', titlu: 'Nivel nou: Mina de pe asteroid', lucruri: [
    '⛏️ Mina de pe asteroid: pietricele care cad din tavan, un vagonet pe șine, liftul minei, cristale care ies din pământ și un pod cu scânduri care cad',
  ] },
  { versiune: '2026-11-14d', data: '14 noiembrie', titlu: 'Nivel nou: Acoperișurile orașului neon', lucruri: [
    '🌃 Acoperișurile orașului neon: sărituri de pe un acoperiș pe altul, o dronă, reflectoare, ventilatorul care te ridică și firme luminoase',
  ] },
  { versiune: '2026-11-14c', data: '14 noiembrie', titlu: 'Nivel nou: Cascada cosmică', lucruri: [
    '💦 Cascada cosmică: râu cu curenți care te trag, bușteni care plutesc, trepte de cascadă, vârtej de apă și pietre ude',
  ] },
  { versiune: '2026-11-14b', data: '14 noiembrie', titlu: 'Nivel nou: Camera cu jucării uriașe', lucruri: [
    '🧸 Camera cu jucării uriașe: cuburi colorate, cutia cu arc, yo-yo-uri, titirezul, domino și o mașinuță',
  ] },
  { versiune: '2026-11-14a', data: '14 noiembrie', titlu: 'Nivel nou: Ceasul cosmic', lucruri: [
    '🕰️ Ceasul cosmic: pistoane care urcă și coboară, limbile ceasului care se învârt, pendule, ușițele cucului și o rotiță care alunecă',
  ] },
  { versiune: '2026-11-13e', data: '13 noiembrie', titlu: 'Nivel nou: Trenulețul de pe inelele lui Saturn', lucruri: [
    '🚃 Trenulețul de pe inelele lui Saturn: vagoane care te duc singure, gheață din inele, o rază la peron și Saturn uriaș pe cer',
  ] },
  { versiune: '2026-11-13d', data: '13 noiembrie', titlu: 'Nivel nou: Sera spațială', lucruri: [
    '🌺 Sera spațială: flori-trambulină, perete de liane pe care alergi, frunze ude, jetul stropitoarei și petale care cad',
  ] },
  { versiune: '2026-11-13c', data: '13 noiembrie', titlu: 'Nivel nou: Tabla de șah cosmică', lucruri: [
    '♟️ Tabla de șah cosmică: pătrățele de lavă, turnuri care alunecă, raza reginei, săritura calului și pătrățele care se prăbușesc',
  ] },
  { versiune: '2026-11-13b', data: '13 noiembrie', titlu: 'Nivel nou: Furtuna de nisip de pe Marte', lucruri: [
    '🌪️ Furtuna de nisip de pe Marte: vânt care te împinge pe pod, vârtej de praf care te ridică, pietre care se scufundă și un rover',
  ] },
  { versiune: '2026-11-13a', data: '13 noiembrie', titlu: 'Nivel nou: Pianul cosmic', lucruri: [
    '🎹 Pianul cosmic: clape care urcă și coboară ca un val, tobe-trambulină, bagheta dirijorului și un metronom uriaș',
  ] },
  { versiune: '2026-11-12c', data: '12 noiembrie', titlu: 'Nivel nou: Atelierul de rachete', lucruri: [
    '🚀 Atelierul de rachete: bandă care merge înapoi, lift, cârlige de macara, plăci care se desprind și un scanner laser',
  ] },
  { versiune: '2026-11-12b', data: '12 noiembrie', titlu: 'Buguri reparate și cartea cu noutăți', lucruri: [
    '📒 Cartea cu noutăți (asta!)',
    '🐛 Nivelul cu două drumuri: monedele de pe drumul neales dispar',
    '🌬️ Vântul te împinge de-adevăratelea',
    '🎁 Cufărul se deschide din 3 atingeri, cu crăpături și raze de lumină',
    '⚙️ Setări pe secțiuni și niveluri pe pagini',
    '🕹️ Joystick și buton SARI mai frumoase',
    '🌀 Teleportarea: 300 de monede, o dată la 10 secunde · 🕊️ Zborul: 800',
    '👽 Sunet de extratereștri la intrare și muzică nouă în meniu',
  ] },
  { versiune: '2026-11-12a', data: '11–12 noiembrie', titlu: 'Niveluri noi în fiecare zi', lucruri: [
    '🍭 Fabrica de bomboane', '🪩 Discoteca spațială', '📚 Biblioteca plutitoare',
    '🎡 Parcul de distracții', '🍄 Pădurea de ciuperci luminoase',
  ] },
  { versiune: '2026-11-11b', data: '11 noiembrie', titlu: 'Transformări și extratereștri', lucruri: [
    '🎁 16 efecte noi în cufere', '🎨 Accesorii care își schimbă culoarea',
    '🐼 5 animale noi – și te poți transforma în ele!', '🌀 Puterea Teleportare',
    '👽 Nivelul „Fuga de extraterestru”', '🔍 Zoom cu două degete',
  ] },
  { versiune: '2026-11-11a', data: '11 noiembrie', titlu: 'Constructorul de niveluri', lucruri: [
    '🛠️ Construiește-ți propriile niveluri', '🎀 31 de accesorii noi', '👕 Maieu, geacă, blugi, rochie',
    '🏀 Minge de baschet', '👨‍💻 Modul developer',
  ] },
  { versiune: '2026-11-10', data: '10 noiembrie', titlu: 'Multe idei de la Mihai', lucruri: [
    '🧲 Pereții magnetici', '🌀 Cele 10 portale', '🗺️ 5 niveluri noi și 3 niveluri secrete',
    '👑 Costumul de aur, „Bogatul anului” și pisica Kiwi', '🔥 Seria zilnică și titluri', '🌍 5 limbi',
  ] },
  { versiune: '2026-11-09', data: '9 noiembrie', titlu: 'Prima versiune', lucruri: [
    '🚀 5 niveluri, monede, steaguri, magazin, cățeluș', '📲 Se instalează pe telefon și merge fără internet',
  ] },
];

const container = document.getElementById('meniu')!;

/** Cartea completă (din butonul 📒) */
export function arataNoutati(laIesire: () => void) {
  container.innerHTML = `
    <h2>📒 ${t('Noutăți')}</h2>
    <div class="lista-noutati">${NOUTATI.map((n) => `
      <div class="noutate"><div class="antet-noutate"><b>${n.titlu}</b><span>${n.data}</span></div>
      <ul>${n.lucruri.map((l) => `<li>${l}</li>`).join('')}</ul></div>`).join('')}</div>`;
  const b = document.createElement('button');
  b.className = 'mic-buton inapoi';
  b.textContent = '‹ ' + t('Înapoi');
  b.addEventListener('click', () => { sunete.click(); laIesire(); });
  container.append(b);
}

/** La pornire: dacă e o actualizare pe care n-ai văzut-o, îți arată ce e nou */
export function arataNoutatiNoi(p: Progres, laToate: () => void) {
  const ultima = NOUTATI[0];
  if (p.ultimaVersiune === ultima.versiune) return;
  const eraJucator = !!p.ultimaVersiune || Object.keys(p.nivele).length > 0;
  p.ultimaVersiune = ultima.versiune;
  salveaza(p);
  if (!eraJucator) return; // un jucător nou nu are nevoie de noutăți
  const strat = document.createElement('div');
  strat.className = 'strat-cufar';
  strat.innerHTML = `
    <div class="premiu noutati-noi">
      <div class="emoji-premiu">📒</div>
      <div class="categorie-premiu">${t('Ce e nou?')}</div>
      <div class="nume-premiu">${ultima.titlu}</div>
      <ul>${ultima.lucruri.map((l) => `<li>${l}</li>`).join('')}</ul>
      <div class="rand-butoane"><button class="mic-buton toate">${t('Toate noutățile')}</button><button class="mare">${t('Super!')}</button></div>
    </div>`;
  document.body.append(strat);
  strat.querySelector('.mare')!.addEventListener('click', () => strat.remove());
  strat.querySelector('.toate')!.addEventListener('click', () => { strat.remove(); laToate(); });
}
