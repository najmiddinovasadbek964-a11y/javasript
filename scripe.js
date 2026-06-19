let login = prompt("Login kiriting:");

if (login === "admin") {
    console.log("Xush kelibsiz admin");
}else {
    console.log("Login xato");
}

let parol = prompt("Parol kiriting:");

if (parol === "12345") {
    console.log("Parol to'g'ri");
}else {
    console.log("Parol xato");
}
let baho = prompt("Baho kiriting:");

if (baho === 5) {
    console.log("A'lo");
} else if (baho === 4) {
    console.log("Yaxshi");
} else {
    console.log("Noto'g'ri baho");
}
let son = prompt("Son kiriting:");

if (son > 100) {
    console.log("100 dan katta");
} else if (son < 100) {
    console.log("100 dan kichik");
} else {
    console.log("100 ga teng");
}
let ism = prompt("uz Ismingizni kiriting:");

if (ism === "Asadbek") {
    console.log("Salom Asadbek");
}else {
    console.log("ism xato");
}
let mahsulot = prompt("Mahsulot sonini kiriting:");

if (mahsulot >= 10) {
    console.log("Chegirma beriladi");
}else {
    console.log("Chegirma berilmaydi");
}
let pul = prompt("Pulingizni kiriting:");

if (pul >= 50000) {
    console.log("Sotib olishingiz mumkin");
}else {
    console.log("Sotib olishingiz mumkin emas");
}
let batareya = prompt("Batareya foizini kiriting:");

if (batareya < 20) {
    console.log("Telefonni zaryad qiling");
}else {
    console.log("Telefonni zaryad qilishingiz shart emas");
}
let ball = prompt("Ball kiriting:");

if (ball >= 90) {
    console.log("Siz a'lo natija oldingiz");
}else if (ball >= 75) {
    console.log("Siz yaxshi natija oldingiz");
}else if (ball >= 50) {
    console.log("Siz qoniqarli natija oldingiz");
}else {
    console.log("Siz yomon natija oldingiz");
}
let harorat = prompt("Haroratni kiriting:");

if (harorat > 25) {
    console.log("Havo issiq");
}else if (harorat < 25) {
    console.log("Havo sovuq");
}else {
    console.log("Havo normal");
}
