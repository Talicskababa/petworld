
const allatok = [
    {
        nev: "Mackó",
        fajta: "Golden Retriever",
        tipus: "kutya",
        kor: 5,
        kep: ""
    },
    {
        nev: "Kolbász",
        fajta: "Tacskó",
        tipus: "kutya",
        kor: 1,
        kep: "https://i.pinimg.com/474x/7a/7f/19/7a7f1956e96f23d04d09b13b581eb39a.jpg"
    },
    {
        nev: "Blondi",
        fajta: "Német juhászkutya",
        tipus: "kutya",
        kor: 5,
        kep: ""
    },
    {
        nev: "Bella",
        fajta: "Labrador Retriver",
        tipus: "kutya",
        kor: 3,
        kep: ""
    },
    {
        nev: "Molly",
        fajta: "Tacskó",
        tipus: "kutya",
        kor: 2,
        kep: ""
    },
    {
        nev: "Bruno",
        fajta: "Francia bulldog",
        tipus: "kutya",
        kor: 1,
        kep: ""
    },
    {
        nev: "Skye",
        fajta: "Szibériai husky",
        tipus: "kutya",
        kor: 2,
        kep: ""
    },
    {
        nev: "Rocky",
        fajta: "Rottweiler",
        tipus: "kutya",
        kor: 4,
        kep: ""
    },
    {
        nev: "Charlie",
        fajta: "Beagle",
        tipus: "kutya",
        kor: 2,
        kep: ""
    },
    {
        nev: "Daisy",
        fajta: "Cavalier King Charles spániel",
        tipus: "kutya",
        kor: 3,
        kep: ""
    },
    {
        nev: "Spot",
        fajta: "Dalmatapincser",
        tipus: "kutya",
        kor: 1,
        kep: ""
    },
    {
        nev: "Luna",
        fajta: "Border Collie",
        tipus: "kutya",
        kor: 2,
        kep: ""
    },
    {
        nev: "Cody",
        fajta: "Házi macska",
        tipus: "macska",
        kor: 3,
        kep: ""
    },
    {
        nev: "Zack",
        fajta: "Házi macska",
        tipus: "macska",
        kor: 3,
        kep: ""
    },
    {
        nev: "Willow",
        fajta: "Házi macska",
        tipus: "macska",
        kor: 3,
        kep: ""
    },
    {
        nev: "Doug",
        fajta: "Házi macska",
        tipus: "macska",
        kor: 2,
        kep: ""
    },
    {
        nev: "Ember (Princess)",
        fajta: "Házi macska",
        tipus: "macska",
        kor: 1,
        kep: ""
    },
    {
        nev: "Mici",
        fajta: "Brit rövidszőrű",
        tipus: "macska",
        kor: 1,
        kep: ""
    },
    {
        nev: "Gyökér",
        fajta: "Házi macska",
        tipus: "macska",
        kor: 2,
        kep: ""
    },
    {
        nev: "Simba",
        fajta: "Maine Coon",
        tipus: "macska",
        kor: 2,
        kep: ""
    },
    {
        nev: "Luna",
        fajta: "Perzsa macska",
        tipus: "macska",
        kor: 3,
        kep: ""
    },
    {
        nev: "Nala",
        fajta: "Bengáli macska",
        tipus: "macska",
        kor: 3,
        kep: ""
    },
    {
        nev: "Mimi",
        fajta: "Sziámi macska",
        tipus: "macska",
        kor: 1,
        kep: ""
    },
    {
        nev: "Kókusz",
        fajta: "Skót lólófülű",
        tipus: "macska",
        kor: 2,
        kep: ""
    },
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
            <h1>PetWorld</h1>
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
            <p>Ismerd meg a különböző állatokat, és találd meg új kedvencedet!</p>
            <button onclick="oldalValtas('orokbefogadas')">
                Örökbefogadható állatok
            </button>
        </section>

        <section class="tartalom">
            <h2>Miért jó választás a PetWorld?</h2>
            <div class="info-dobozok">
                <div class="info-doboz">
                    <h3>Sokféle állat</h3>
                    <p>Ismerd meg a különböző kutyafajtákat és macskákat!</p>
                </div>

                <div class="info-doboz">
                    <h3>Örökbefogadás</h3>
                    <p>Segíts egy gazdira váró állatnak szerető otthont találni!</p>
                </div>

                <div class="info-doboz">
                    <h3>Gondoskodás</h3>
                    <p>Tanulj meg mindent, amire kedvencednek szüksége lehet!</p>
                </div>
            </div>

            <h2 class="alcim">Egy kis szeretet mindent megváltoztat!</h2>
            <p class="leiras">
                Az állatok hűséges társaink, akik rengeteg örömet hozhatnak
                az életünkbe. Fontos, hogy megfelelő figyelmet, törődést
                és biztonságos otthont biztosítsunk számukra.
            </p>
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
                            <div class="kartya-kep"><img src="${a.kep}"></div>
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
            <p class="leiras">
                A háziállatok gondozása felelősséggel jár.
                Íme néhány fontos tanács, amivel boldogabbá
                és egészségesebbé teheted kedvenced életét!
            </p>

            <div class="tippek">
                <div class="tipp">
                    <h3>🍖 Megfelelő táplálkozás</h3>
                    <p>Biztosíts kedvencednek a korának és fajtájának megfelelő táplálékot, valamint mindig legyen előtte friss víz!</p>
                </div>

                <div class="tipp">
                    <h3>🎾 Rendszeres mozgás</h3>
                    <p>A kutyáknak szükségük van napi sétára és játékra. A macskáknak is fontos a rendszeres játék és aktivitás.</p>
                </div>

                <div class="tipp">
                    <h3>🧼 Tisztaság és ápolás</h3>
                    <p>Gondoskodj kedvenced bundájának, fogainak és környezetének megfelelő tisztán tartásáról!</p>
                </div>

                <div class="tipp">
                    <h3>🩺 Állatorvosi vizsgálat</h3>
                    <p>Ne feledkezz meg a szükséges oltásokról és a rendszeres állatorvosi ellenőrzésekről!</p>
                </div>

                <div class="tipp">
                    <h3>❤️ Szeretet és figyelem</h3>
                    <p>Tölts időt kedvenceddel, foglalkozz vele, és biztosíts számára biztonságos, szerető otthont!</p>
                </div>
            </div>
        </section>
    `;
}
    else if (oldal === "kapcsolat") {
        tartalom.innerHTML = `
            <section class="tartalom kapcsolat">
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
