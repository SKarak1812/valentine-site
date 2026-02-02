const messages = [
"Wait wait 😳",
"That was a misclick, right?",
"Think again, Abantika 👀",
"I made this just for you 🥺",
"Okay but we’d be cute though",
"This is getting emotionally risky 💔",
"My heart is buffering…",
"You’re enjoying pressing No, aren’t you 😏",
"Alright… last chance",
"Okay fine, say YES ❤️"
];

let i = 0;

function handleNoClick() {
const noBtn = document.querySelector('.no-button');
const yesBtn = document.querySelector('.yes-button');
noBtn.textContent = messages[i];
i = (i + 1) % messages.length;
yesBtn.style.fontSize = (parseFloat(getComputedStyle(yesBtn).fontSize) * 1.4) + "px";
}

function handleYesClick() {
window.location.href = "yes_page.html";
}

document.addEventListener("click", () => {
const music = document.getElementById("bg-music");
if (music && music.paused) {
music.volume = 0.4;
music.play();
}
}, { once:true });
