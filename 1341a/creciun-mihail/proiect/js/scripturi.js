// C. Pagini și evenimente

// Schimbarea stilului
const linkStil = document.getElementById('stil');
const stilSalvat = localStorage.getItem('stil');
if (stilSalvat) {
    linkStil.href = stilSalvat;
}

document.getElementById('butonStil').addEventListener('click', function () {
    const nou = linkStil.getAttribute('href').includes('stil1') ? 'css/stil2.css' : 'css/stil1.css';
    linkStil.href = nou;
    localStorage.setItem('stil', nou);
});

// Schimbarea fundalului sectiunii principale
const main = document.getElementById('main');
const culoriFundal = ['lightyellow', 'lightblue'];
let indexFundal = 0;

document.getElementById('butonFundal').addEventListener('click', function () {
    main.style.backgroundColor = culoriFundal[indexFundal];
    indexFundal = 1 - indexFundal;
});

// Fotografiile
document.querySelectorAll('img[src*="foto-proprie"]').forEach(function (img) {
    img.addEventListener('mouseover', function () {
        img.style.filter = 'grayscale(100%)';
    });
    img.addEventListener('mouseout', function () {
        img.style.filter = 'none';
    });
});

// pagina2: la dublu-click pe tabel se adauga un paragraf inainte si unul dupa
if (location.pathname.endsWith('pagina2.html')) {
    const tabel = document.querySelector('#main table');
    if (tabel) {
        tabel.addEventListener('dblclick', function () {
            const inainte = document.createElement('p');
            inainte.textContent = 'Paragraf adăugat cu JS înaintea tabelului - Creciun Mihail';
            tabel.parentNode.insertBefore(inainte, tabel);

            const dupa = document.createElement('p');
            dupa.textContent = 'Paragraf adăugat cu JS după tabel - Creciun Mihail';
            tabel.parentNode.insertBefore(dupa, tabel.nextSibling);
        }, { once: true });
    }
}


// D. Aplicatia cu date
const formAuth = document.getElementById('formAuth');
if (formAuth) {
    const CHEIE_DATE = 'proiect_creciun-mihail';
    const CHEIE_UTILIZATORI = 'utilizatori';
    const CAMPURI = ['titlu', 'castigator', 'an', 'categorie', 'nota'];

    const mesajAuth = document.getElementById('mesajAuth');
    const zonaGestiune = document.getElementById('gestiune');
    const formCursa = document.getElementById('formCursa');
    const listaErori = document.getElementById('erori');
    const corpTabel = document.querySelector('#tabelCurse tbody');
    const butonSalveaza = document.getElementById('butonSalveaza');

    let curse = [];
    let indexModificat = -1;   // -1 = adăugare, altfel indexul înregistrării modificate

    // Autentificare
    function citesteUtilizatori() {
        return JSON.parse(localStorage.getItem(CHEIE_UTILIZATORI)) || [];
    }

    document.getElementById('butonInregistrare').addEventListener('click', function () {
        const nume = document.getElementById('nume').value.trim();
        const parola = document.getElementById('parola').value;
        if (nume === '' || parola.trim() === '') {
            mesajAuth.textContent = 'Ne pare rău, completează numele și parola.';
            return;
        }
        const utilizatori = citesteUtilizatori();
        if (utilizatori.some(function (u) { return u.nume === nume; })) {
            mesajAuth.textContent = 'Ne pare rău, utilizatorul „' + nume + '” există deja.';
            return;
        }
        utilizatori.push({ nume: nume, parola: parola });
        localStorage.setItem(CHEIE_UTILIZATORI, JSON.stringify(utilizatori));
        mesajAuth.textContent = 'Te-ai înregistrat cu succes, ' + nume + '. Acum te poți autentifica.';
    });

    document.getElementById('butonAutentificare').addEventListener('click', function () {
        const nume = document.getElementById('nume').value.trim();
        const parola = document.getElementById('parola').value;
        const gasit = citesteUtilizatori().some(function (u) {
            return u.nume === nume && u.parola === parola;
        });
        if (gasit) {
            mesajAuth.textContent = 'Bun venit, ' + nume + '!';
            zonaGestiune.style.display = 'block';
        } else {
            mesajAuth.textContent = 'Ne pare rău, numele sau parola sunt greșite.';
            zonaGestiune.style.display = 'none';
        }
    });

    // Date - incarcare, salvare, afisare
    function salveaza() {
        localStorage.setItem(CHEIE_DATE, JSON.stringify(curse));
    }

    function afiseazaErori(mesaje) {
        listaErori.innerHTML = '';
        mesaje.forEach(function (m) {
            const li = document.createElement('li');
            li.textContent = m;
            listaErori.appendChild(li);
        });
    }

    function afiseaza() {
        corpTabel.innerHTML = '';
        curse.forEach(function (cursa, i) {
            const rand = document.createElement('tr');
            CAMPURI.forEach(function (camp) {
                const celula = document.createElement('td');
                celula.textContent = cursa[camp];
                rand.appendChild(celula);
            });

            const actiuni = document.createElement('td');
            const butonModifica = document.createElement('button');
            butonModifica.type = 'button';
            butonModifica.textContent = 'Modifică';
            butonModifica.addEventListener('click', function () { modifica(i); });
            const butonSterge = document.createElement('button');
            butonSterge.type = 'button';
            butonSterge.textContent = 'Șterge';
            butonSterge.addEventListener('click', function () { sterge(i); });
            actiuni.appendChild(butonModifica);
            actiuni.appendChild(butonSterge);
            rand.appendChild(actiuni);

            corpTabel.appendChild(rand);
        });
    }

    function incarcaDeLaServer() {
        fetch('date/date.json')
            .then(function (raspuns) { return raspuns.json(); })
            .then(function (date) {
                curse = date;
                salveaza();
                afiseaza();
                resetFormular();
            })
            .catch(function () {
                afiseazaErori(['Ne pare rău, datele nu au putut fi încărcate de pe server.']);
            });
    }

    // Operatii - adaugare, modificare, stergere
    function resetFormular() {
        formCursa.reset();
        indexModificat = -1;
        butonSalveaza.textContent = 'Adaugă';
        afiseazaErori([]);
    }

    function modifica(i) {
        CAMPURI.forEach(function (camp) {
            document.getElementById(camp).value = curse[i][camp];
        });
        indexModificat = i;
        butonSalveaza.textContent = 'Salvează modificarea';
        afiseazaErori([]);
        document.getElementById('titlu').focus();
    }

    function sterge(i) {
        if (!confirm('Sigur vrei să ștergi cursa „' + curse[i].titlu + '”?')) {
            return;
        }
        curse.splice(i, 1);
        if (indexModificat === i) {
            resetFormular();
        } else if (indexModificat > i) {
            indexModificat--;
        }
        salveaza();
        afiseaza();
    }

    // Validare
    function valideaza(cursa) {
        const erori = [];
        const etichete = { titlu: 'Cursa', castigator: 'Câștigătorul', an: 'Anul', categorie: 'Categoria' };
        ['titlu', 'castigator', 'an', 'categorie'].forEach(function (camp) {
            if (cursa[camp] === '') {
                erori.push(etichete[camp] + ' nu poate fi gol.');
            }
        });
        const nota = cursa.nota;
        if (!/^[0-9]+$/.test(nota) || Number(nota) < 1 || Number(nota) > 10) {
            erori.push('Nota trebuie să fie un număr întreg între 1 și 10.');
        }
        return erori;
    }

    formCursa.addEventListener('submit', function (e) {
        e.preventDefault();
        const cursa = {};
        CAMPURI.forEach(function (camp) {
            cursa[camp] = document.getElementById(camp).value.trim();
        });

        const erori = valideaza(cursa);
        if (erori.length > 0) {
            afiseazaErori(erori);
            return;
        }

        cursa.nota = Number(cursa.nota);
        if (indexModificat === -1) {
            curse.push(cursa);
        } else {
            curse[indexModificat] = cursa;
        }
        salveaza();
        afiseaza();
        resetFormular();
    });

    document.getElementById('butonAnuleaza').addEventListener('click', resetFormular);
    document.getElementById('butonReincarca').addEventListener('click', incarcaDeLaServer);

    // Pornire - din local storage, altfel de pe server
    const salvate = localStorage.getItem(CHEIE_DATE);
    if (salvate) {
        curse = JSON.parse(salvate);
        afiseaza();
    } else {
        incarcaDeLaServer();
    }
}
