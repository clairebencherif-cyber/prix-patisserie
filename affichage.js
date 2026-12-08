// La façon d'écrire les montants, la même sur toutes les pages.

// Deux décimales, pour l'affichage seulement : les calculs gardent tout.
const deuxDecimales = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false
});

function montant(valeur) {
  if (valeur === null) return "— CHF";
  const texte = deuxDecimales.format(valeur);
  return (texte === "-0.00" ? "0.00" : texte) + " CHF";
}
