// 🌬️ Breathing Animation
function startBreathing() {
  const circle = document.getElementById("breathe-circle");
  if (circle) {
    circle.animate([
      { transform: "scale(1)" },
      { transform: "scale(1.5)" },
      { transform: "scale(1)" }
    ], {
      duration: 6000,
      iterations: Infinity,
      easing: "ease-in-out"
    });
  }
}

// 📖 Affirmations
const affirmations = [
  "You are capable of amazing things.",
  "Every step you take brings you closer to your goal.",
  "Believe in yourself and all that you are.",
  "You are stronger than you think.",
  "Today is your fresh start."
];
function showRandomAffirmation() {
  const quoteEl = document.getElementById("affirmation-text");
  const randomIndex = Math.floor(Math.random() * affirmations.length);
  if (quoteEl) quoteEl.textContent = affirmations[randomIndex];
}

// 🖼️ Visual Relaxer
const relaxImages = [
  "https://i.pinimg.com/736x/29/10/88/291088e29fca3159140847f992bf2f14.jpg",
  "https://i.pinimg.com/736x/df/85/c1/df85c15b970bc4774db67e66a9e1eae8.jpg",
  "https://i.pinimg.com/736x/33/de/d1/33ded104d42764acd034af438f2a87f9.jpg",
  "https://i.pinimg.com/736x/fa/24/45/fa2445dc41dd9720183f7f747127c4d1.jpg",
  "https://i.pinimg.com/736x/a1/b4/18/a1b41816174549ea008d1bf643fe31e6.jpg"
];
let currentImageIndex = 0;
function nextRelaxImage() {
  const img = document.getElementById("relax-image");
  if (img) {
    currentImageIndex = (currentImageIndex + 1) % relaxImages.length;
    img.src = relaxImages[currentImageIndex];
  }
}
setInterval(nextRelaxImage, 7000); // auto slide every 7 sec

// 🧠 AI Motivator Dialog
// AI Motivation Categories (optional, can customize quotes per category)
let lastMotivationQuote = null;
const aiQuotes = {
  focus: [
    { text: "Focus is your superpower.", emoji: "🎯" },
    { text: "Block the noise. Embrace the flow.", emoji: "🎧" }
  ],
  anxiety: [
    { text: "Breathe in calm. Breathe out stress.", emoji: "🌬️" },
    { text: "You are safe, and everything is okay.", emoji: "🧘" }
  ],
  productivity: [
    { text: "Progress > Perfection.", emoji: "⚡" },
    { text: "Just 10 minutes of action starts momentum.", emoji: "🚀" }
  ],
  general: [
    { text: "You're doing better than you think.", emoji: "💖" },
    { text: "Small steps every day lead to greatness.", emoji: "🦾" }
  ]
};



document.getElementById("ai-motivate").addEventListener("click", () => {
  const category = document.getElementById("motivation-category").value;
  const quotes = aiQuotes[category] || aiQuotes.general;
  const random = Math.floor(Math.random() * quotes.length);
  const quote = quotes[random];

  // Save quote for later use
  lastMotivationQuote = quote.text;

  document.getElementById("popup-text").textContent = `AI Coach says: "${quote.text}"`;
  document.getElementById("ai-emoji").textContent = quote.emoji;
  document.getElementById("ai-popup").classList.add("show");
});


document.getElementById("save-quote").addEventListener("click", () => {
  if (!lastMotivationQuote) {
    alert("⚠️ No quote to save yet!");
    return;
  }

  const storedQuotes = JSON.parse(localStorage.getItem("savedQuotes")) || [];
  storedQuotes.push(lastMotivationQuote);
  localStorage.setItem("savedQuotes", JSON.stringify(storedQuotes));

  alert(`✅ Saved: "${lastMotivationQuote}"`);
});



function closePopup() {
  document.getElementById("ai-popup").classList.remove("show");
}

// ⏱️ Pomodoro Timer
let timerInterval;
let timeLeft = 25 * 60;
let isRunning = false;
let sessionCount = 0;

function updateTimerDisplay() {
  const timerEl = document.getElementById("timer-display");
  if (timerEl) {
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");
    timerEl.textContent = `${minutes}:${seconds}`;
  }
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      alert("⏰ Time's up! Take a break.");
      isRunning = false;
      sessionCount++;
      document.getElementById("session-num").textContent = sessionCount;
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  timeLeft = 25 * 60;
  updateTimerDisplay();
}

// 🔊 Background Sound
function toggleSound() {
  const bgSound = document.getElementById("bg-sound");
  const btn = document.getElementById("toggle-sound");
  if (!bgSound || !btn) return;

  if (bgSound.paused) {
    bgSound.play().catch(console.error);
    btn.classList.add("active");
  } else {
    bgSound.pause();
    btn.classList.remove("active");
  }
}

// ✅ Final Load
window.onload = () => {
  startBreathing();
  showRandomAffirmation();
  updateTimerDisplay();
};
