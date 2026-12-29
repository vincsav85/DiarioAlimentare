// creo la funzione che al click legge i campi e li inserisce in delle variabili.
// i dati vengono inseriti in un array e ordinati per data, poi vengono create le righe in base alla giornata
// l'array viene salvato nel localStorage in modo da salvare il tutto
// compare un'ultima colonna che contiene il pulsante elimina misure
// aggiorno la tabella. 



let misure = JSON.parse(localStorage.getItem("tabella-misure")) || [];

const formDati = document.getElementById("inserimento");

formDati.addEventListener("submit", function (e) {
    e.preventDefault();



    const data = document.getElementById("data").value;
    const petto = Number(document.getElementById("petto").value);
    const vita = Number(document.getElementById("vita").value);
    const fianchi = Number(document.getElementById("fianchi").value);
    const bicipite = Number(document.getElementById("bicipite").value);
    const coscia = Number(document.getElementById("coscia").value);

    const schedaGiornata = { data: data, petto: petto, vita: vita, fianchi: fianchi, bicipite: bicipite, coscia: coscia };

    const esistente=misure.some(function (misura){
        return misura.data === data;
    })

    if (esistente){
        alert("Data già registrata")
        return
    }

    misure.push(schedaGiornata);

    misure.sort(function (a, b) {
        return a.data.localeCompare(b.data);
    });


    aggiornaTabella();
    salvaMisure();

    // svuoto i campi, pronti per la prossima giornata
    formDati.reset();

})


const tabella = document.getElementById("giorno-misura");

// Da "2027-01-15" a "15/01/2027"
function formattaData(giorno) {
    return giorno.split("-").reverse().join("/");
}

function aggiornaTabella() {
    tabella.innerHTML = "";

    misure.forEach(function (misura, indice) {
        const riga = document.createElement("tr");

        const cellaData = document.createElement("td");
        cellaData.textContent = formattaData(misura.data);
        riga.append(cellaData);

        const cellaPetto = document.createElement("td");
        cellaPetto.textContent = misura.petto;
        riga.append(cellaPetto);

        const cellaVita = document.createElement("td");
        cellaVita.textContent = misura.vita;
        riga.append(cellaVita);

        const cellaFianchi = document.createElement("td");
        cellaFianchi.textContent = misura.fianchi;
        riga.append(cellaFianchi);

        const cellaBicipite = document.createElement("td");
        cellaBicipite.textContent = misura.bicipite;
        riga.append(cellaBicipite);

        const cellaCoscia = document.createElement("td");
        cellaCoscia.textContent = misura.coscia;
        riga.append(cellaCoscia);

        const cellaElimina = document.createElement("td");
        const bottoneElimina = document.createElement("button");
        bottoneElimina.textContent = "Elimina";
        riga.append(cellaElimina)


        cellaElimina.append(bottoneElimina);

        bottoneElimina.addEventListener("click", function () {
            misure.splice(indice, 1);

            aggiornaTabella();
            salvaMisure();
        })

        tabella.append(riga);




    })
}


function salvaMisure() {
    localStorage.setItem("tabella-misure", JSON.stringify(misure))
}

aggiornaTabella();


