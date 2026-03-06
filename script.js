const coundownDate = new Date("APRIL 11, 2026 08:00:00").getTime();

const x = setInterval(function() {

const now = new Date().getTime();

const distance = coundownDate - now;

const days = Math.floor(distance / (1000 * 60 * 60 * 24));

const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

const seconds = Math.floor((distance % (1000 * 60)) / 1000);

document.getElementById("days").innerHTML = days;
document.getElementById("hours").innerHTML = hours;
document.getElementById("minutes").innerHTML = minutes;
document.getElementById("seconds").innerHTML = seconds;

}, 1000);

const menuToggle = document.querySelector('.menu-toggle input');
const nav = document.querySelector('nav ul');

menuToggle.addEventListener('click', function() {
    nav.classList.toggle('slide');
});

function autoBackground(elemntId, images, interval = 5000) {
    let index = 0;
    const el = document.querySelector(elemntId);

    function change() {
        el.style.backgroundImage = `url(${images[index]})`;
        index = (index + 1) % images.length;
    }

    change();
    setInterval(change, interval);
}

autoBackground('#hero', [
    'img/foto1.jpg',
    'img/foto2.jpg',
    'img/foto3.jpg'
]);

autoBackground('#story', [
    'img/story1.jpg',
    'img/story2.jpg',
    'img/story3.jpg'
]);

autoBackground('#gifts', [
    'img/gifts1.jpg',
    'img/gifts2.jpg',
    'img/gifts3.jpg'
]);

// disable scroll //
document.documentElement.classList.add("lock");
document.body.classList.add("lock");

document.getElementById("openInvitation").onclick = () => {
  document.documentElement.classList.remove("lock");
  document.body.classList.remove("lock");

  document.getElementById("hero").style.display = "none";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

window.addEventListener("load", function() {
  const form = document.getElementById('rsvpForm');
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: 'POST',
      body: data,
    })
    .then(() => {
      alert("Konfirmasi Kehadiran Berhasil!");
    })
  });
});

function copyRek(id) {
  var text = document.getElementById(id).innerText;
  navigator.clipboard.writeText(text);
  alert("Nomor rekening berhasil disalin!");
}


const music = document.getElementById("bg-music");
const btn = document.getElementById("music-btn");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");

let isPlaying = false;

btn.addEventListener("click", function() {
  if (!isPlaying) {
    music.play();
    iconPlay.style.display = "none";
    iconPause.style.display = "block";
    btn.classList.add("spin");
  } else {
    music.pause();
    iconPlay.style.display = "block";
    iconPause.style.display = "none";
    btn.classList.remove("spin");
  }
  isPlaying = !isPlaying;
});

const urlParms = new URLSearchParams(window.location.search);
const nama = urlParms.get("nama") || '';
const pronoun = urlParms.get('p') || 'Bapak/Ibu/Saudara/i';
const namaContainer = document.querySelector('#hero h4 span');
namaContainer.innerText = `${pronoun} ${nama},`.replace(/ ,$/, ',');

document.querySelector('#nama').value = nama;




const form = document.getElementById("rsvp-form");
const commentList = document.getElementById("comment-list");

let hadir = 0;
let tidak = 0;
let ragu = 0;

form.addEventListener("submit", function(e){

e.preventDefault();

let nama = document.getElementById("nama").value;
let ucapan = document.getElementById("ucapan").value;
let status = document.getElementById("status").value;

if(nama=="" || ucapan=="" || status==""){
alert("Harap isi semua form");
return;
}

if(status=="Hadir") hadir++;
if(status=="Tidak Hadir") tidak++;
if(status=="Ragu") ragu++;

document.getElementById("hadir-count").innerText = hadir;
document.getElementById("tidak-count").innerText = tidak;
document.getElementById("ragu-count").innerText = ragu;

let now = new Date();
let waktu = now.toLocaleString();

let komentar = document.createElement("div");
komentar.classList.add("comment");

komentar.innerHTML = `
<div class="comment-name">${nama}</div>
<div class="comment-status">${status}</div>
<p>${ucapan}</p>
<div class="comment-time">${waktu}</div>
`;

commentList.prepend(komentar);

form.reset();

});


