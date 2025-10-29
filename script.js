// Scroll halus
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
    });
    });
});

// Tombol interaktif di hero
document.getElementById("learnMoreBtn").addEventListener("click", () => {
    alert("Terima kasih telah mengunjungi portofolio saya! 🎉");
});

// Agar warna background berubah-ubah
const bg = document.getElementById("liquid-bg");
let hue = 0;

function animateHue() {
    hue += 0.2;
    bg.style.filter = `hue-rotate(${hue}deg) blur(120px) saturate(180%)`;
    requestAnimationFrame(animateHue);
}
animateHue();
