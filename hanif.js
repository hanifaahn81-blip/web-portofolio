
// PESAN SELAMAT DATANG
alert("Selamat datang di portofolio Hanif!");

console.log("Website berhasil dijalankan!");

// TAHUN OTOMATIS
let tahun = new Date().getFullYear();

document.querySelector("footer p").innerHTML =
    "&copy; " + tahun + " Hanif. Semua Hak Dilindungi.";

// EFEK SAPAAN
let tombol = document.querySelector("#home a");

tombol.addEventListener("click", function() {
    alert("Terima kasih sudah mengunjungi portofolio saya!");
});

// PESAN SAAT MENU DIKLIK
let menu = document.querySelectorAll("nav ul li a");

menu.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Kamu membuka bagian: " + link.innerText);
    });
});
