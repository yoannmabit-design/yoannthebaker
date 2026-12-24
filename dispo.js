/* ============================================================
   Jours de disponibilité des produits — boutique

   Une seule règle, lue par la vitrine, le checkout et les abonnements :
   écrite trois fois, elle finirait par dire trois choses différentes.

   Sur la fiche produit, réglé dans boutique-admin.html :
     jours_dispo : [2, 5, 6]     jours de retrait ou livraison, 0 = lundi

   Jours cochés : ces jours-là et eux seuls, même si la boutique est
   habituellement fermée. C'est ce qui permet la galette tous les jours
   sans ouvrir le lundi aux croissants.
   Aucun jour coché : le produit suit les jours d'ouverture de la boutique.

   Un panier se remet en une fois : une date n'est proposée que si TOUS ses
   produits l'acceptent.

   Les dates sont des chaînes « 2027-01-04 ».
   ============================================================ */

const JOURS_COURTS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function indexJour(date) {              // 0 = lundi
  return (new Date(date + "T12:00:00Z").getUTCDay() + 6) % 7;
}

/* Ce produit peut-il être remis ce jour-là avec ce mode de retrait ?
   Un mode de retrait sans jours réglés n'en interdit aucun : ce sont alors
   le produit et les jours de fermeture qui décident. */
export function produitPossible(p, date, option, joursFermes) {
  const jour = indexJour(date);
  /* Sept jours cochés = aucun : ce mode n'interdit rien, chaque produit garde
     ses jours. Sans cela, ouvrir le retrait 7 jours sur 7 pour la galette
     ouvrait aussi le lundi aux croissants, qui n'ont aucun jour coché. */
  const joursOption = (option.jours || []).length === 7 ? [] : option.jours || [];
  if (joursOption.length && !joursOption.includes(jour)) return false;

  if ((p.jours_dispo || []).length) return p.jours_dispo.includes(jour);

  // Aucun jour coché. Un mode de retrait qui a ses propres jours les impose,
  // même un jour de fermeture : c'était déjà la règle avant ce fichier.
  if (joursOption.length) return true;
  return !(joursFermes || []).includes(jour);
}

// La même question, sans mode de retrait choisi : au moins un doit convenir.
export function produitPossibleCeJour(p, date, options, joursFermes) {
  return options.some(o => produitPossible(p, date, o, joursFermes));
}

// Cette date convient-elle au mode de retrait et à tout le panier ?
export function datePossible(date, option, produits, joursFermes) {
  return produits.length
    ? produits.every(p => produitPossible(p, date, option, joursFermes))
    : produitPossible({}, date, option, joursFermes);
}

/* Mention pour le client, ou "" quand le produit suit simplement les jours
   de la boutique : la répéter sur chaque tuile n'apprendrait rien. */
export function mentionDispo(p, joursFermes) {
  const jours = [...(p.jours_dispo || [])].sort((a, b) => a - b);
  const ouverts = [0, 1, 2, 3, 4, 5, 6].filter(j => !(joursFermes || []).includes(j));
  if (!jours.length || jours.length === 7 || jours.join() === ouverts.join()) return "";
  const noms = jours.map(j => JOURS_COURTS[j]);
  return (noms.length > 1
    ? noms.slice(0, -1).join(", ") + " & " + noms[noms.length - 1]
    : noms[0]) + " only";
}

/* ---------- Jour choisi sur la vitrine ----------
   Suit le client jusqu'au checkout. sessionStorage et non localStorage : un
   jour choisi la semaine dernière n'a plus de sens à la visite suivante. */
const CLE_JOUR = "jour-choisi";
export function lireJourChoisi() {
  try { return sessionStorage.getItem(CLE_JOUR) || ""; } catch { return ""; }
}
export function memoriserJour(date) {
  try {
    if (date) sessionStorage.setItem(CLE_JOUR, date);
    else sessionStorage.removeItem(CLE_JOUR);
  } catch {}
}
