const btn = document.querySelector(".btn-generator");
const output = document.querySelector(".key-Output");
const text = document.getElementById("password");

const charButtons = document.querySelectorAll(".char-btn");
const copyBtn = document.querySelector(".btn-copy");

const slider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");

const settingsBtn = document.querySelector(".btn-settings");
const lengthControl = document.querySelector(".length-control");


// local storage
function saveSettings() {
  const selectedChars = Array.from(charButtons)
    .filter(btn => btn.classList.contains("active"))
    .map(btn => btn.dataset.char);

  const length = slider.value;

  localStorage.setItem("symbols", JSON.stringify(selectedChars));
  localStorage.setItem("length", length);
}

function loadSettings() {
  const savedSymbols = JSON.parse(localStorage.getItem("symbols"));
  const savedLength = localStorage.getItem("length");

  // restore symbols
  if (savedSymbols) {
    charButtons.forEach(btn => {
      if (savedSymbols.includes(btn.dataset.char)) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  // restore length
  if (savedLength) {
    slider.value = savedLength;
    lengthValue.textContent = savedLength;
  }
}


// toggle symbols
charButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    saveSettings(); // auto-save
  });
});


// link generar password
let isAnimating = false;

btn.addEventListener("click", async () => {
  if (isAnimating) return;
  isAnimating = true;

  const selectedChars = Array.from(charButtons)
    .filter(btn => btn.classList.contains("active"))
    .map(btn => btn.dataset.char)
    .join("");

  const length = slider.value;

  output.classList.add("animate");

  try {
    const res = await fetch(`/api/password?symbols=${encodeURIComponent(selectedChars)}&length=${length}`);
    const data = await res.json();

    if (!res.ok) {
      console.error("API error:", data.error);
      text.textContent = "- Error -";
      return;
    }

    // delay visual
    setTimeout(() => {
      text.textContent = data.password;

      // strength bar
      const strengthBar = document.getElementById("strength-bar");
      if (strengthBar) {
        strengthBar.classList.remove("weak", "medium", "strong", "very_strong");
        strengthBar.classList.add(data.strength);
        console.log(data.strength)

      }

      // test glow
      // output.classList.remove("weak", "medium", "strong", "very_strong");
      // output.classList.add(data.strength);
    }, 500);

  } catch (err) {
    console.error("Error en fetch:", err);
    text.textContent = "Error";
  }

  setTimeout(() => {
    output.classList.remove("animate");
    isAnimating = false;
  }, 600);
});

// copy

copyBtn.addEventListener("click", async () => {
  const password = text.textContent;

  try {
    await navigator.clipboard.writeText(password);

  } catch (err) {
    // fallback
    const textarea = document.createElement("textarea");
    textarea.value = password;
    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand("copy");
    } catch (err) {
      console.error("Fallback copy failed", err);
    }

    document.body.removeChild(textarea);
  }

  // vibrate mobile
  if (navigator.vibrate) {
    navigator.vibrate(50);
  }

  // feedback visual
  copyBtn.classList.add("success");

  setTimeout(() => {
    copyBtn.classList.remove("success");
  }, 1500);
});


// slider ui

slider.addEventListener("input", () => {
  lengthValue.textContent = slider.value;
  saveSettings(); // guardar automáticamente
});


// key enter = generate

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && document.activeElement !== slider) {
    btn.click();
  }
});


// toggle settings
settingsBtn.addEventListener("click", () => {
  lengthControl.classList.toggle("active");
});


// init
loadSettings();

const cantidad = window.innerWidth < 600 ? 10 : 20;

for (let i = 0; i < cantidad; i++) {

    const circulito = document.createElement("div");
    circulito.className = "circulitoFondo";

    // random position circle
    circulito.style.top = Math.random() * 100 + "vh";
    circulito.style.left = Math.random() * 100 + "vw";

    // glabal movement
    const radio = Math.random() * 200 + 50;
    const duracion = Math.random() * 10 + 8;
    const delay = Math.random() * -20;

    circulito.style.setProperty("--radio", radio + "px");
    circulito.style.setProperty("--duracion", duracion + "s");
    circulito.style.setProperty("--delay", delay + "s");

    // variable size
    const size = Math.random() * 8 + 4;
    circulito.style.width = size + "px";
    circulito.style.height = size + "px";

    // visual depth
    const blur = Math.random() * 2;
    circulito.style.filter = `blur(${blur}px)`;
    circulito.style.opacity = Math.random() * 0.6 + 0.2;

    // type of animation
    if (Math.random() > 0.5) {
        circulito.style.animation = "flotar 6s ease-in-out infinite alternate";
    } else {
        circulito.style.animation = "orbita var(--duracion) linear infinite";
        circulito.style.animationDelay = "var(--delay)";
    }

    document.body.appendChild(circulito);
}