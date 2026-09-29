/** [LAYER: DOMAIN] Canonical metadata for the HEAV3NS Manifesto chapters. */

export interface ManifestoChapter {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  eyebrow: string;
  keyAxiom: string;
}

export const MANIFESTO_CHAPTERS: ManifestoChapter[] = [
  {
    id: 'chapter-01-lab',
    index: '01',
    shortTitle: 'THE LAB',
    title: 'UTAH HAS AN EXPERIMENTAL MEDIA LAB NOW',
    eyebrow: 'ORIGIN // 40°N 111°W',
    keyAxiom: 'WE TAKE RESPONSIBILITY FOR WHAT BECOMES POSSIBLE.',
  },
  {
    id: 'chapter-02-aci',
    index: '02',
    shortTitle: 'ACI',
    title: 'THE FRONTIER MOVED',
    eyebrow: 'OPERATING THESIS // ACI',
    keyAxiom: 'HUMAN × MACHINE × WORLD',
  },
  {
    id: 'chapter-03-oracle',
    index: '03',
    shortTitle: 'NOT AN ORACLE',
    title: 'WE ARE NOT BUILDING A BETTER ORACLE',
    eyebrow: 'SOVEREIGNTY // CONTROL',
    keyAxiom: 'THE HUMAN REMAINS IN COMMAND.',
  },
  {
    id: 'chapter-04-joyzoning',
    index: '04',
    shortTitle: 'JOYZONING',
    title: 'THE WORLD ARRIVED UNFINISHED. GOOD.',
    eyebrow: 'MATERIALITY // MODIFICATION',
    keyAxiom: 'MAKE THE DAMN INTERFACE.',
  },
  {
    id: 'chapter-05-lumi',
    index: '05',
    shortTitle: 'OPEN SYSTEMS',
    title: 'HEAV3NS OPEN SYSTEMS. ACCELERATE.',
    eyebrow: 'LUMI LINEAGE // OPEN SYSTEMS',
    keyAxiom: 'ESTABLISH ONCE. INVITE INTELLIGENCE.',
  },
  {
    id: 'chapter-06-models',
    index: '06',
    shortTitle: 'NO SINGLE MODEL',
    title: 'NO SINGLE MODEL OWNS HEAV3NS',
    eyebrow: 'PRAGMATISM // APPARATUS',
    keyAxiom: 'WHAT CAN YOU DO NOW THAT YOU COULD NOT DO BEFORE?',
  },
  {
    id: 'chapter-07-feats',
    index: '07',
    shortTitle: 'FEATS',
    title: 'WE DEMAND BELIEF. FEATS CREATE BELIEF.',
    eyebrow: 'EVIDENCE // PRODUCTION',
    keyAxiom: 'UNTIL THE ARTIFACT ANSWERS THE QUESTION.',
  },
  {
    id: 'chapter-08-checkbox',
    index: '08',
    shortTitle: 'NO CHECKBOX',
    title: 'WE DO NOT REQUIRE A CHECKBOX',
    eyebrow: 'UNCLASSIFIED // PRODUCTION',
    keyAxiom: 'THE CATEGORY CAN ARRIVE LATER.',
  },
  {
    id: 'chapter-09-utah',
    index: '09',
    shortTitle: 'UTAH',
    title: 'THIS IS THE PLACE. MAKE IT TRUE.',
    eyebrow: 'GEOLOGY // SUBSTRATE',
    keyAxiom: 'MAKE IT TRUE.',
  },
  {
    id: 'chapter-10-frontier',
    index: '10',
    shortTitle: 'OUR FRONTIER',
    title: 'THIS IS OUR FRONTIER. NOT BOUND HERE.',
    eyebrow: 'DISPERSAL // TRANSMISSION',
    keyAxiom: 'HEAV3NS REQUIRES PARTICIPATION.',
  },
  {
    id: 'chapter-11-mandate',
    index: '11',
    shortTitle: 'THE MANDATE',
    title: 'BILLIONS. MUST. COMPUTE.',
    eyebrow: 'FINAL PROTOCOL // PROPAGATE',
    keyAxiom: 'TAKE UP THE RESPONSIBILITY.',
  },
];
