// Tire au hasard le mot du jour suivant et l'inscrit dans jours.json : node tirer.mjs
import { randomInt } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const jours = JSON.parse(readFileSync('jours.json', 'utf8'));
if (jours.length > 30) throw new Error('Les 30 mots sont tirés.');
const pris = new Set(jours.map((j) => j.mot));
const libres = readFileSync('mots.txt', 'utf8').split('\n').filter((m) => m && !pris.has(m));
const mot = libres[randomInt(libres.length)];
const date = new Date().toLocaleDateString('sv'); // AAAA-MM-JJ, heure locale
jours.push({ jour: jours.length, date, mot }) /* le jour 0, « accueil », est cette page */;
writeFileSync('jours.json', JSON.stringify(jours, null, 2) + '\n');
console.log(`Jour ${jours.length - 1} : ${mot}`);
