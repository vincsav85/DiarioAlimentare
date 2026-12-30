let schedaAlimento = catalogo.find(alimento => alimento.id === 1535);

let quantitaVoluta = 150

let calorieTot = 0;

function calcoloTotale(valore, quantita) {
    return (valore / 100) * quantita;
}

let diario = []

let pizzaMargherita = { data: "2026-12-29", pasto: "pranzo", idAlimento: 1535, quantita: 150 };
let pollo = { data: "2026-12-29", pasto: "cena", idAlimento: 22, quantita: 300 }

diario.push(pizzaMargherita);
diario.push(pollo);

diario.forEach(riga => {
    let alimentoTrovato = catalogo.find(trovato => trovato.id === riga.idAlimento);
    console.log(alimentoTrovato);
    let risultato = calcoloTotale(alimentoTrovato.energia, riga.quantita);
    calorieTot = calorieTot + risultato;
    console.log(risultato);
    console.log(calorieTot);
    
});




console.log(diario);

let calcoloProteine = calcoloTotale(schedaAlimento.proteine, quantitaVoluta);
console.log(calcoloProteine);

let calcoloCarbo = calcoloTotale(schedaAlimento.carboidrati, quantitaVoluta);
console.log(calcoloCarbo);

let calcoloEnergia = calcoloTotale(schedaAlimento.energia, quantitaVoluta);
console.log(calcoloEnergia);

let calcoloGrassi = calcoloTotale(schedaAlimento.grassi, quantitaVoluta);
console.log(calcoloGrassi);

let calcoloZuccheri = calcoloTotale(schedaAlimento.zuccheri, quantitaVoluta);
console.log(calcoloZuccheri);

let calcoloFibre = calcoloTotale(schedaAlimento.fibre, quantitaVoluta);
console.log(calcoloFibre);

let calcoloSale = calcoloTotale(schedaAlimento.sale, quantitaVoluta);
console.log(calcoloSale);

