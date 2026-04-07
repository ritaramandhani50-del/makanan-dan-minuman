function orderWA(name, price){

let text = "Halo saya ingin pesan " + name + " - Rp " + price;

let url = "https://wa.me/6281234567890?text=" + encodeURIComponent(text);

window.open(url, "_blank");

}

/* SLIDER OTOMATIS */

let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(){

slides.forEach((slide) => {
slide.classList.remove("active");
});

index++;

if(index >= slides.length){
index = 0;
}

slides[index].classList.add("active");

}

// ganti gambar tiap 3 detik
setInterval(showSlide, 3000);

// SCROLL ANIMATION
function revealOnScroll(){
  let reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {
    let windowHeight = window.innerHeight;
    let elementTop = el.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// KIRIM KE WHATSAPP + NOTIF
function sendToWA(event){
  event.preventDefault();

  let nama = document.getElementById("nama").value;
  let pesan = document.getElementById("pesan").value;

  let nomor = "6281299892704"; // ganti nomor kamu

  let url = `https://wa.me/${nomor}?text=Halo, saya ${nama}. ${pesan}`;
  
  window.open(url, "_blank");

  showToast("Pesan berhasil dikirim ✅");
}


// NOTIF
function showToast(text){
  let toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = text;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}


