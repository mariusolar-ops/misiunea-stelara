// Stilul „desen animat” pentru tot jocul (ideea lui Mihai: grafică mai frumoasă și mai clară).
//  1) Umbre în trepte: lumina nu mai trece lin din lumină în umbră, ci în 3 trepte clare,
//     ca în desenele animate. Se aplică automat pe toate obiectele (materialele „Lambert”).
//  2) O lumină pe margine (de contur), care face obiectele să „iasă” din fundal.
//  3) Contur închis în jurul personajului, al animalului și al accesoriilor.
//  4) Cerul în degrade (mai deschis sus, mai închis jos), în loc de o singură culoare.
import * as THREE from 'three';

let aplicat = false;

/** Schimbă felul în care se calculează lumina pe obiecte. Se cheamă o singură dată, la pornire. */
export function aplicaStilDesenAnimat() {
  if (aplicat) return;
  aplicat = true;
  THREE.ShaderChunk.lights_lambert_pars_fragment = THREE.ShaderChunk.lights_lambert_pars_fragment.replace(
    'vec3 irradiance = dotNL * directLight.color;',
    `// umbra în trepte: umbră, lumină și o „sclipire” pe fețele care privesc spre soare
    float treapta = 0.42 + 0.43 * smoothstep( 0.18, 0.24, dotNL ) + 0.15 * smoothstep( 0.78, 0.82, dotNL );
    // lumina de contur: marginile care se văd din profil se luminează puțin
    float margine = 1.0 - saturate( dot( geometryNormal, geometryViewDir ) );
    treapta += 0.18 * smoothstep( 0.55, 0.75, margine );
    vec3 irradiance = treapta * directLight.color;`,
  );
}

// ---------- conturul ----------
const MAT_CONTUR = new THREE.MeshBasicMaterial({ color: 0x141a33, side: THREE.BackSide });
let cuContur = true;

/** Pornește sau oprește conturul (la grafica „rapidă” nu desenăm contururi) */
export function seteazaContur(da: boolean) { cuContur = da; }

/**
 * Pune un contur închis în jurul fiecărui cub dintr-un obiect (personaj, animal, accesoriu):
 * o copie puțin mai mare a cubului, vopsită închis și întoarsă pe dos (se vede doar marginea).
 * Bucățile foarte subțiri (ochi, gură, dungi) nu primesc contur, ca fața să rămână curată.
 * @param grosime cât de gros e conturul (în unități de joc)
 */
export function adaugaContur(obiect: THREE.Object3D, grosime = 0.022) {
  if (!cuContur) return;
  const deAdaugat: [THREE.Mesh, THREE.Mesh][] = [];
  const s = new THREE.Vector3();
  obiect.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || o.userData.contur || o.userData.areContur) return;
    const mat = o.material as THREE.Material;
    if (mat.transparent || (o.geometry as THREE.BufferGeometry).type !== 'BoxGeometry') return;
    o.getWorldScale(s);
    const geo = o.geometry as THREE.BoxGeometry;
    const p = geo.parameters;
    const lx = p.width * s.x, ly = p.height * s.y, lz = p.depth * s.z;
    if (Math.min(lx, ly, lz) < 0.05) return;                 // prea subțire: fără contur
    const c = new THREE.Mesh(o.geometry, MAT_CONTUR);
    c.userData.contur = true;
    // scara copiei: mărim fiecare latură cu „2 × grosime”, oricât de mare e cubul
    c.scale.set(1 + (2 * grosime) / lx, 1 + (2 * grosime) / ly, 1 + (2 * grosime) / lz);
    deAdaugat.push([o, c]);
  });
  for (const [o, c] of deAdaugat) { o.add(c); o.userData.areContur = true; }
}

// ---------- cerul în degrade ----------
const ceruri = new Map<number, THREE.Texture>();

/** Un cer în degrade: sus mai deschis (cu o tentă de turcoaz), jos culoarea nivelului */
export function cerDegrade(culoare: number) {
  let t = ceruri.get(culoare);
  if (t) return t;
  const c = document.createElement('canvas');
  c.width = 2; c.height = 256;
  const g = c.getContext('2d')!;
  const baza = new THREE.Color(culoare);
  const sus = baza.clone().lerp(new THREE.Color(0x3a6ad0), 0.35).multiplyScalar(1.25);
  const jos = baza.clone().multiplyScalar(0.8);
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#' + sus.getHexString());
  gr.addColorStop(0.55, '#' + baza.getHexString());
  gr.addColorStop(1, '#' + jos.getHexString());
  g.fillStyle = gr;
  g.fillRect(0, 0, 2, 256);
  t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  ceruri.set(culoare, t);
  return t;
}
