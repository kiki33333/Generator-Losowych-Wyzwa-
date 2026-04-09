// tablica wyzwan
let wyzwania = [
    "Wypij dziś 2 szklanki wody więcej niż zwykle 💧",
    "Zrób 10 minut spokojnego spaceru i pobądź chwilę sama ze sobą 🌿",
    "Napisz 3 rzeczy, z których jesteś dziś dumna ✍️",
    "Poświęć 15 minut na rozwój swojego biznesu lub naukę 📚",
    "Zrób jedną małą rzecz, którą odkładałaś od dawna ✅",
    "Ułóż plan na jutro, żeby poranek był spokojniejszy 📅",
    "Posłuchaj muzyki, która dodaje Ci energii i dobrego nastroju 🎶",
    "Odpocznij 20 minut bez telefonu i social mediów 📵",
    "Zrób porządek w jednym małym miejscu w domu 🧺",
    "Napisz komuś jedną ciepłą i miłą wiadomość 💌",
    "Zrób coś dla swojego ciała – kilka przysiadów, rozciąganie albo spacer 🤍",
    "Przeczytaj kilka stron czegoś, co Cię rozwija lub inspiruje 📖",
    "Zaparz sobie dobrą herbatę albo kawę i wypij ją powoli ☕",
    "Zrób dziś jedną rzecz, która przybliży Cię do Twojego celu ✨",
    "Zatrzymaj się na chwilę i weź 5 spokojnych oddechów 🌸",
    "Napisz jeden pomysł na post, rolkę albo zdjęcie do swojego biznesu 📱",
    "Powiedz do siebie coś dobrego i wspierającego przed lustrem 💕",
    "Zadbaj dziś o estetykę wokół siebie – świeczka, porządek, ładny detal 🕯️",
    "Przypomnij sobie, ile już osiągnęłaś i doceń siebie za to 👑",
    "Zrób dziś coś małego tylko dla swojej przyjemności 🌷"
];

const wszystkieWyzwania = 20;

// Pobranie danych z LocalStorage
let dzisiejszaData = localStorage.getItem("dzisiejszaData") || new Date().toDateString();
let historiaWyzwan = JSON.parse(localStorage.getItem("historiaWyzwan")) || [];

// Funkcja aktualizująca statystyki
function AktualizujStatystykiFunc() {
    const ukonczone = historiaWyzwan.length;
    const pozostalo = wszystkieWyzwania - historiaWyzwan.length;
    const procent = Math.round((ukonczone / wszystkieWyzwania) * 100);

    // Zmienione ID zgodnie z nowym HTML
    document.getElementById("ukonczone").textContent = ukonczone;
    document.getElementById("pozostalo").textContent = pozostalo;
    document.getElementById("postep").textContent = procent;
}

// Funkcja losująca wyzwanie
function LosWyzwaniaFunc() {
    const teraz = new Date().toDateString();

    // Reset historii po czasie
    if (teraz !== dzisiejszaData) {
        historiaWyzwan = []; 
        dzisiejszaData = teraz;
        localStorage.setItem("dzisiejszaData", dzisiejszaData);
        localStorage.setItem("historiaWyzwan", JSON.stringify(historiaWyzwan));
        document.getElementById("lista").innerHTML = ""; // ID lista
        AktualizujStatystykiFunc();
    }

    const kolor = document.getElementById("tresc"); // ID tresc
    const btn = document.getElementById("losuj");   // ID losuj
    kolor.style.textDecoration = "none";

    btn.textContent = "Losowanie..."; 
    btn.disabled = true; 
    
    document.getElementById("wyzwanie").classList.remove("ukryte"); // ID wyzwanie, CLASS ukryte
    document.getElementById("gotowe").style.display = "block";      // ID gotowe
    document.getElementById("historia").classList.remove("ukryte"); // ID historia
    document.getElementById("wyczysc").classList.remove("ukryte");  // ID wyczysc

    let count = 0;
    const maxCount = 15;

    const animacja = setInterval(() => {
        if (wyzwania.length === 0) {
            clearInterval(animacja);
            kolor.textContent = "Brak nowych wyzwań na dziś!";
            btn.textContent = "Brak wyzwań";
            return;
        }

        const randIndex = Math.floor(Math.random() * wyzwania.length);
        kolor.textContent = wyzwania[randIndex];

        count++;
        if (count >= maxCount) {
            clearInterval(animacja);

            const finalIndex = Math.floor(Math.random() * wyzwania.length);
            kolor.textContent = wyzwania[finalIndex];
            wyzwania.splice(finalIndex, 1); 

            btn.textContent = "Wylosuj nowe wyzwanie";
            btn.disabled = false;
        }
    }, 100);
}

// Funkcja oznaczająca wyzwanie jako ukończone
function PodkreslenieFunc() {
    const kolor = document.getElementById("tresc"); // ID tresc
    const historiaBtn = document.getElementById("historia"); // ID historia
    
    historiaBtn.classList.remove("ukryte");
    document.getElementById("wyczysc").classList.remove("ukryte");

    if (!historiaWyzwan.includes(kolor.textContent)) { 
        historiaWyzwan.push(kolor.textContent); 
        localStorage.setItem("historiaWyzwan", JSON.stringify(historiaWyzwan)); 
        
        document.getElementById("sukces").classList.remove("ukryte"); // ID sukces
        AktualizujStatystykiFunc();

        const lista = document.getElementById("lista"); // ID lista
        lista.innerHTML = "";
        historiaWyzwan.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = item;
            lista.appendChild(li);
        });

        const panel = document.getElementById("archiwum"); // ID archiwum
        panel.classList.remove("ukryte");
    } else {
        alert("To wyzwanie zostało już wykonane!");
    }
}

// Funkcja pokaz/ukryj panel historii
function PokazHistFunc() {
    const panel = document.getElementById("archiwum"); // ID archiwum
    panel.classList.toggle("ukryte"); 

    const lista = document.getElementById("lista"); // ID lista
    lista.innerHTML = "";
    historiaWyzwan.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });
}

// Funkcja czyszcząca historię
function WyczyśćHistorieFunc() {
    historiaWyzwan = [];
    localStorage.setItem("historiaWyzwan", JSON.stringify(historiaWyzwan));
    document.getElementById("lista").innerHTML = "";
    document.getElementById("archiwum").classList.add("ukryte");
    document.getElementById("sukces").classList.add("ukryte");
    AktualizujStatystykiFunc();
}

// Podpięcie przycisków zgodnie z nowymi ID
document.getElementById("losuj").addEventListener("click", LosWyzwaniaFunc);
document.getElementById("gotowe").addEventListener("click", PodkreslenieFunc);
document.getElementById("historia").addEventListener("click", PokazHistFunc);
document.getElementById("wyczysc").addEventListener("click", WyczyśćHistorieFunc);

AktualizujStatystykiFunc();