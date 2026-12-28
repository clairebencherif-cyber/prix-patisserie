// La façon d'écrire les montants et les dates, la même sur toutes les pages.

// Deux décimales, pour l'affichage seulement : les calculs gardent tout.
const deuxDecimales = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false
});

function montant(valeur) {
  if (valeur === null) return "— CHF";
  const texte = deuxDecimales.format(valeur);
  return (texte === "-0.00" ? "0.00" : texte) + " CHF";
}

// ===== Les dates =====

// La date du jour sur l'appareil, par exemple « 2026-12-08 »
function aujourdHui() {
  const d = new Date();
  const deux = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
}

// « 2026-12-08 » devient « 8 décembre 2026 »
function dateLisible(date) {
  const [annee, mois, jour] = date.split("-").map(Number);
  return new Date(annee, mois - 1, jour).toLocaleDateString("fr-CH", {
    day: "numeric", month: "long", year: "numeric"
  });
}
