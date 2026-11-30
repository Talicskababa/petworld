
const allatok = [
    { nev: "Bodri", fajta: "Golden Retriever", tipus: "kutya", kor: 2, kep: "🐕" },
    { nev: "Morzsi", fajta: "Tacskó", tipus: "kutya", kor: 4, kep: "🐶" },
    { nev: "Luna", fajta: "Perzsa macska", tipus: "macska", kor: 3, kep: "🐱" },
    { nev: "Mici", fajta: "Brit rövidszőrű", tipus: "macska", kor: 1, kep: "🐈" },
    { nev: "Max", fajta: "Német juhászkutya", tipus: "kutya", kor: 5, kep: "🐕" },
    { nev: "Cirmi", fajta: "Házi macska", tipus: "macska", kor: 2, kep: "🐈" }
];

const tippek = [
    "Biztosíts megfelelő táplálékot kedvencednek!",
    "Gondoskodj a rendszeres mozgásról!",
    "Ne feledkezz meg a rendszeres ápolásról!",
    "Vidd el kedvencedet rendszeres állatorvosi vizsgálatra!"
];

let oldal = "fooldal";

function megjelenit() {

    document.getElementById("oldal").innerHTML = `
        <header>
            <h1>🐾 PetWorld</h1>
            <nav>
                <a data-oldal="fooldal">Főoldal</a>
                <a data-oldal="kutyak">Kutyák</a>
                <a data-oldal="macskak">Macskák</a>
                <a data-oldal="orokbefogadas">Örökbefogadás</a>
                <a data-oldal="gondozas">Gondozás</a>
                <a data-oldal="kapcsolat">Kapcsolat</a>
            </nav>
        </header>
        <main id="tartalom"></main>
        <footer>© 2026 PetWorld</footer>
    `;

    oldalValtas("fooldal");
}

function oldalValtas(ujOldal) {

    oldal = ujOldal;

    let tartalom = document.getElementById("tartalom");

    if (oldal === "fooldal") {
        tartalom.innerHTML = `
            <section class="bemutato">
                <h2>Üdvözlünk a PetWorld oldalán!</h2>
                <p>Ismerd meg a különböző állatokat!</p>
            </section>
        `;
    }

    else if (oldal === "kutyak" || oldal === "macskak" || oldal === "orokbefogadas") {
        let tipus = oldal === "kutyak" ? "kutya" : "macska";

        let lista = oldal === "orokbefogadas"
            ? allatok
            : allatok.filter(a => a.tipus === tipus);

        tartalom.innerHTML = `
            <section class="tartalom">
                <h2>${oldal === "orokbefogadas" ? "Gazdira váró állatok" : oldal === "kutyak" ? "Kutyák" : "Macskák"}</h2>

                <input id="kereses" placeholder="Keresés...">

                <div class="allatok" id="lista">
                    ${lista.map(a => `
                        <div class="kartya">
                            <div class="kartya-kep">${a.kep}</div>
                            <h3>${a.nev}</h3>
                            <p>${a.fajta}</p>
                            <p>${a.kor} éves</p>
                        </div>
                    `).join("")}
                </div>
            </section>
        `;
    }

    else if (oldal === "gondozas") {
        tartalom.innerHTML = `
            <section class="tartalom">
                <h2>Állatgondozási tanácsok</h2>
                ${tippek.map(t => `<div class="tipp"><p>${t}</p></div>`).join("")}
            </section>
        `;
    }

    else if (oldal === "kapcsolat") {
        tartalom.innerHTML = `
            <section class="tartalom">
                <h2>Kapcsolat</h2>
                <form id="urlap" class="urlap">
                    <input type="text" placeholder="Neved" required>
                    <input type="email" placeholder="E-mail címed" required>
                    <textarea placeholder="Üzeneted..." required></textarea>
                    <button>Küldés</button>
                </form>
            </section>
        `;
    }
}


// MENÜ ÉS KERESÉS

document.addEventListener("click", e => {
    if (e.target.dataset.oldal) {
        oldalValtas(e.target.dataset.oldal);
    }
});

document.addEventListener("input", e => {

    if (e.target.id === "kereses") {

        let keresett = e.target.value.toLowerCase();

        let szurt = allatok.filter(a =>
            a.nev.toLowerCase().includes(keresett) ||
            a.fajta.toLowerCase().includes(keresett)
        );

        if (oldal !== "orokbefogadas") {
            let tipus = oldal === "kutyak" ? "kutya" : "macska";
            szurt = szurt.filter(a => a.tipus === tipus);
        }

        document.getElementById("lista").innerHTML =
            szurt.map(a => `
                <div class="kartya">
                    <div class="kartya-kep">${a.kep}</div>
                    <h3>${a.nev}</h3>
                    <p>${a.fajta}</p>
                    <p>${a.kor} éves</p>
                </div>
            `).join("");
    }
});

document.addEventListener("submit", e => {
    if (e.target.id === "urlap") {
        e.preventDefault();
        alert("Köszönjük az üzenetedet!");
        e.target.reset();
    }
});

megjelenit();
