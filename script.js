
var kartlar = document.querySelectorAll(".kart");

for (var i = 0; i < kartlar.length; i++) {
  kartlar[i].addEventListener("click", function () {
    this.classList.toggle("cevrildi");
  });
}


var buton = document.getElementById("selamButonu");

if (buton) {
  buton.addEventListener("click", function () {
    document.getElementById("selamMesaji").textContent = "Antalya'ya hoş geldin! ☀️";
  });
}


document.getElementById("yil").textContent = new Date().getFullYear();