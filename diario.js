// Le pesate: tabella e grafico leggono entrambi da qui
// All'avvio riprendo quelle salvate; se non ce ne sono, parto da un elenco vuoto
const pesate = JSON.parse(localStorage.getItem("diario-pesate")) || [];

// Salva l'elenco nel browser (localStorage accetta solo testo)
function salvaPesate() {
    localStorage.setItem("diario-pesate", JSON.stringify(pesate));
}

const modal = document.getElementById("modal-peso");
const campoGiorno = document.getElementById("giorno");
const campoPeso = document.getElementById("peso");
const campoAltezza = document.getElementById("altezza");
const righe = document.getElementById("righe-pesate");
const selettoreMese = document.getElementById("selettore-mese");
const filtroDal = document.getElementById("filtro-dal");
const filtroAl = document.getElementById("filtro-al");
const filtri = document.getElementById("filtri");


// Da "2027-01-01" a "01/01/2027"
function formattaData(giorno) {
    return giorno.split("-").reverse().join("/");
}


// Da "2027-01-01" a "2027-01"
function meseDi(giorno) {
    return giorno.slice(0, 7);
}

// Da "2027-01" a "gennaio 2027"
function formattaMese(mese) {
    const [anno, numeroMese] = mese.split("-");
    const data = new Date(anno, numeroMese - 1); // in JS i mesi partono da 0

    return data.toLocaleDateString("it-IT", { month: "long", year: "numeric" });
}


// Menu dei mesi: contiene solo quelli in cui c'è almeno una pesata
function aggiornaMesi(meseScelto) {
    const mesi = [...new Set(pesate.map((p) => meseDi(p.giorno)))]; // Set toglie i doppioni

    // La prima voce ha valore vuoto: nessun filtro per mese
    selettoreMese.innerHTML = '<option value="">tutti i mesi</option>';

    mesi.forEach((mese) => {
        const opzione = document.createElement("option");
        opzione.value = mese;
        opzione.textContent = formattaMese(mese);
        selettoreMese.append(opzione);
    });

    // Se il mese richiesto non c'è più, mostro il più recente
    if (meseScelto === "" || mesi.includes(meseScelto)) {
        selettoreMese.value = meseScelto;
    } else {
        selettoreMese.value = mesi[mesi.length - 1] || "";
    }

    filtri.hidden = mesi.length === 0;
}


// Dice se una pesata va mostrata, in base ai filtri scelti
function daMostrare(giorno) {
    const mese = selettoreMese.value;
    const dal = filtroDal.value;
    const al = filtroAl.value;

    // Un filtro vuoto non esclude niente. Le date "2027-01-31" si confrontano come testo
    if (mese !== "" && meseDi(giorno) !== mese) return false;
    if (dal !== "" && giorno < dal) return false;
    if (al !== "" && giorno > al) return false;
    return true;
}

function svuotaDate() {
    filtroDal.value = "";
    filtroAl.value = "";
}

// Mese e date si escludono: quando ne usi uno, l'altro si azzera
selettoreMese.addEventListener("change", () => {
    svuotaDate();
    aggiornaTabella();
});

function filtraPerDate() {
    selettoreMese.value = "";
    aggiornaTabella();
}

filtroDal.addEventListener("change", filtraPerDate);
filtroAl.addEventListener("change", filtraPerDate);


// Tabella: la svuoto e creo una riga per ogni pesata da mostrare
function aggiornaTabella() {
    righe.innerHTML = "";

    pesate.forEach((p, indice) => {
        // Salto quelle escluse dai filtri; indice resta la posizione nell'elenco completo
        if (!daMostrare(p.giorno)) return;

        const riga = document.createElement("tr");
        const cellaGiorno = document.createElement("td");
        const cellaPeso = document.createElement("td");
        const cellaBMI = document.createElement("td");
        const cellaStato = document.createElement("td");
        const elimina = document.createElement("td");
        const bottoneElimina = document.createElement("button");

        cellaGiorno.textContent = formattaData(p.giorno);
        cellaPeso.textContent = p.peso.toLocaleString("it-IT");
        bottoneElimina.textContent = "Elimina";

        // Il BMI con una cifra decimale, oppure un trattino se manca l'altezza
        const bmi = calcoloBMI(p.peso);
        cellaBMI.textContent = bmi === null
            ? "-"
            : bmi.toLocaleString("it-IT", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        cellaStato.textContent = statoBMI(bmi);

        // Al clic tolgo la pesata dall'elenco e ridisegno tutto
        bottoneElimina.addEventListener("click", () => {
            pesate.splice(indice, 1);
            salvaPesate();
            aggiornaMesi(selettoreMese.value);
            aggiornaTabella();
            aggiornaGrafico();
        });

        elimina.append(bottoneElimina);
        riga.append(cellaGiorno, cellaPeso, cellaBMI, cellaStato, elimina);
        righe.append(riga);
    });
}

// BMI = peso in kg diviso altezza in metri al quadrato
function calcoloBMI(peso) {
    const altezza = Number(campoAltezza.value) / 100; // da centimetri a metri

    if (altezza <= 0) {
        return null; // senza altezza il BMI non si può calcolare
    }

    return peso / (altezza * altezza);
}


// Stato in base al BMI: fasce OMS per adulti
function statoBMI(bmi) {
    if (bmi === null) return "-";
    if (bmi < 18.5) return "Sottopeso";
    if (bmi < 25) return "Normopeso";
    if (bmi < 30) return "Sovrappeso";
    return "Obesità";
}


// Anagrafica: gli id dei campi da ricordare
const campiAnagrafica = ["nome", "cognome", "eta", "altezza", "peso-iniziale"];

function salvaAnagrafica() {
    const dati = {};

    campiAnagrafica.forEach((id) => {
        dati[id] = document.getElementById(id).value;
    });

    localStorage.setItem("diario-anagrafica", JSON.stringify(dati));
}

function caricaAnagrafica() {
    const dati = JSON.parse(localStorage.getItem("diario-anagrafica")) || {};

    campiAnagrafica.forEach((id) => {
        document.getElementById(id).value = dati[id] || "";
    });
}

// A ogni modifica salvo e ricalcolo, perché il BMI dipende dall'altezza
document.getElementById("anagrafica").addEventListener("input", () => {
    salvaAnagrafica();
    aggiornaTabella();
    aggiornaGrafico();
});


// Apertura e chiusura del modal
document.getElementById("aggiungi-dato").addEventListener("click", () => {
    modal.showModal();
});

document.getElementById("chiudi-modal").addEventListener("click", () => {
    modal.close();
});


// Salvataggio di una nuova pesata
document.getElementById("salva-dato").addEventListener("click", () => {
    const giorno = campoGiorno.value;
    const peso = Number(campoPeso.value); // .value è testo, lo converto in numero

    if (giorno === "" || peso <= 0) {
        alert("Inserisci il giorno e il peso");
        return;
    }

    pesate.push({ giorno: giorno, peso: peso });
    pesate.sort((a, b) => a.giorno.localeCompare(b.giorno)); // in ordine di data
    salvaPesate();

    svuotaDate();
    aggiornaMesi(meseDi(giorno)); // mostro il mese della pesata appena inserita
    aggiornaTabella();
    aggiornaGrafico();

    campoGiorno.value = "";
    campoPeso.value = "";
    modal.close();
});

// Prima l'anagrafica (serve l'altezza) e i mesi, poi la tabella
caricaAnagrafica();
aggiornaMesi();
aggiornaTabella();


// Grafico
const grafico = new Chart(document.getElementById("grafico-peso"), {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Peso (kg)",
            data: [],
            borderColor: "#b3400f",
            backgroundColor: "#b3400f",
            yAxisID: "y"
        }, {
            label: "BMI",
            data: [],
            borderColor: "#2b1055",
            backgroundColor: "#2b1055",
            borderDash: [6, 4], // linea tratteggiata
            yAxisID: "yBMI"
        }]
    },
    options: {
        color: "#b3400f",
        scales: {
            x: { ticks: { color: "#b3400f" } },
            // Due fasce una sopra l'altra: BMI e peso scendono insieme,
            // sullo stesso spazio le linee si coprirebbero
            y: {
                position: "left",
                stack: "assi",
                stackWeight: 2,
                offset: true,
                ticks: { color: "#b3400f" },
                title: { display: true, text: "Peso (kg)", color: "#b3400f" }
            },
            yBMI: {
                position: "left",
                stack: "assi",
                stackWeight: 1,
                offset: true,
                ticks: { color: "#2b1055" },
                title: { display: true, text: "BMI", color: "#2b1055" }
            }
        }
    }
});

function aggiornaGrafico() {
    grafico.data.labels = pesate.map((p) => formattaData(p.giorno));
    grafico.data.datasets[0].data = pesate.map((p) => p.peso);
    grafico.data.datasets[1].data = pesate.map((p) => calcoloBMI(p.peso));
    grafico.update();
}

aggiornaGrafico();
