let totKcalGiorno = 1450;

let calorieTot = 0;
let carboTot = 0;
let proteTot = 0;
let grassiTot = 0;




function calcoloTotale(valore, quantita) {
    return (valore / 100) * quantita;
}

let diario = []

let pizzaMargherita = { data: "2026-12-29", pasto: "pranzo", idAlimento: 1535, quantita: 150 };
let pollo = { data: "2026-12-29", pasto: "cena", idAlimento: 22, quantita: 300 }
let mela = { data: "2026-12-29", pasto: "spuntino", idAlimento: 378, quantita : 100}

diario.push(pizzaMargherita);
diario.push(pollo);
diario.push(mela);

diario.forEach(riga => {
    let alimentoTrovato = catalogo.find(trovato => trovato.id === riga.idAlimento);
    let risultato = calcoloTotale(alimentoTrovato.energia, riga.quantita);
    let risultatoCarbo = calcoloTotale(alimentoTrovato.carboidrati, riga.quantita);
    let risultatoProte= calcoloTotale(alimentoTrovato.proteine, riga.quantita);
    let risultatoGras= calcoloTotale (alimentoTrovato.grassi, riga.quantita);

    calorieTot = calorieTot + risultato;
    carboTot = carboTot + risultatoCarbo;
    proteTot = proteTot + risultatoProte;
    grassiTot = grassiTot + risultatoGras;

});

let calorieRimanenti = totKcalGiorno - calorieTot; 
console.log("Kcal giornaliere " + totKcalGiorno);
console.log("Totale Kcal mangiate " + calorieTot);
console.log("Calorie rimanenti " + calorieRimanenti);
console.log("Totale carboidrati giornalieri " + carboTot);
console.log("Totale proteine giornaliere " + proteTot);
console.log("Totale grassi griornalieri " + grassiTot);
