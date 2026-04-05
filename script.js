let currentSong = "";
let speech = null;
let isPaused = false;

function generateSong() {
  const text = document.getElementById("text").value;
  const genre = document.getElementById("genre").value;

  if (!text) {
    alert("Matn yoz 😅");
    return;
  }

  currentSong = `
🎵 Qo‘shiq

🎶 1-qism:
${text} yuragimda aks sado beradi,
Har bir so‘zim seni eslaydi.

🎶 Nakarat:
Sen mening orzularimsan,
Har kecha seni o‘ylayman,
${text}, meni tark etma,
Yuragim seni sog‘inadi...

🎶 2-qism:
Tunlar jim, lekin qalb gapiradi...

🎶 Yakun:
Bu qo‘shiq faqat sen uchun ❤️
  `;

  document.getElementById("output").innerText = currentSong;
}

function playSong() {
  if (!currentSong) {
    alert("Avval qo‘shiq yarat 😅");
    return;
  }

  speechSynthesis.cancel(); // eski ovozni tozalash

  speech = new SpeechSynthesisUtterance(currentSong);

  const voices = speechSynthesis.getVoices();
  let selectedVoice = voices.find(v => v.name.includes("Google")) || voices[0];

  speech.voice = selectedVoice;
  speech.rate = 0.85;

  speechSynthesis.speak(speech);
  isPaused = false;
}

function pauseSong() {
  if (speechSynthesis.speaking && !speechSynthesis.paused) {
    speechSynthesis.pause();
    isPaused = true;
  }
}

function resumeSong() {
  if (isPaused) {
    speechSynthesis.resume();
    isPaused = false;
  }
}

function stopSong() {
  speechSynthesis.cancel();
  isPaused = false;
}
let audio = null;

async function playRealVoice() {
  if (!currentSong) {
    alert("Avval qo‘shiq yarat 😅");
    return;
  }

  const res = await fetch("http://localhost:3000/tts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: currentSong
    })
  });

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);

  audio = new Audio(url);
  audio.play();
}

// 🔥 pause
function pauseReal() {
  if (audio) audio.pause();
}

// 🔥 play/resume
function resumeReal() {
  if (audio) audio.play();
}

// 🔥 stop
function stopReal() {
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
}