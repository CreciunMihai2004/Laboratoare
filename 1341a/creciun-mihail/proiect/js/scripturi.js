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


// D. Aplicatia (pagina3)