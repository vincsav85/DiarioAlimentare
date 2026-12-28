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
const righe = document.getElementById("righe-pesate");


// Da "2027-01-01" a "01/01/2027"
function formattaData(giorno) {
    return giorno.split("-").reverse().join("/");
}


// Tabella: la svuoto e creo una riga per ogni pesata
function aggiornaTabella() {
    righe.innerHTML = "";

    pesate.forEach((p, indice) => {
        const riga = document.createElement("tr");
        const cellaGiorno = document.createElement("td");
        const cellaPeso = document.createElement("td");
        const elimina = document.createElement("td");
        const bottoneElimina = document.createElement("button");

        cellaGiorno.textContent = formattaData(p.giorno);
        cellaPeso.textContent = p.peso.toLocaleString("it-IT");
        bottoneElimina.textContent = "Elimina";

        // Al clic tolgo la pesata dall'elenco e ridisegno tutto
        bottoneElimina.addEventListener("click", () => {
            pesate.splice(indice, 1);
            salvaPesate();
            aggiornaTabella();
            aggiornaGrafico();
        });

        elimina.append(bottoneElimina);
        riga.append(cellaGiorno, cellaPeso, elimina);
        righe.append(riga);
    });
}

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

    aggiornaTabella();
    aggiornaGrafico();

    campoGiorno.value = "";
    campoPeso.value = "";
    modal.close();
});

// Primo riempimento della tabella
aggiornaTabella();


// Grafico
const grafico = new Chart(document.getElementById("grafico-peso"), {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Peso (kg)",
            data: [],
            borderColor: "white",
            backgroundColor: "white"
        }]
    },
    options: {
        color: "white",
        scales: {
            x: { ticks: { color: "white" } },
            y: { ticks: { color: "white" } }
        }
    }
});

function aggiornaGrafico() {
    grafico.data.labels = pesate.map((p) => formattaData(p.giorno));
    grafico.data.datasets[0].data = pesate.map((p) => p.peso);
    grafico.update();
}

aggiornaGrafico();
