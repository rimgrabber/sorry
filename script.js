const apologyMessage =
"My dearest Raina, I'm really very sorry... from my heart. " +
"I never wanted to hurt you. You mean the world to me, " +
"jadi emti kare then call me immediately, sodhe gali de but please don't stay quiet or vanish. " +
"I never want to loose you. Tu hi complete karu mate. " +
"Please forgive me? I promise to make it up to you. ❤️";

let charIndex = 0;
const typingSpeed = 40;

function showApology() {

    // Play Background Music (User interaction required for mobile)
    const music = document.getElementById('bg-music');
    music.volume = 0.6;

    music.play().catch(() => {
        console.log("Autoplay blocked until interaction.");
    });

    // Switch views
    document.getElementById('initial-view').classList.add('hidden');
    const apologyView = document.getElementById('apology-view');
    apologyView.classList.remove('hidden');
    apologyView.classList.add('fade-in');

    // Reset typing
    charIndex = 0;
    document.getElementById("typed-text").innerHTML = "";

    startTyping();
}

function startTyping() {
    const textElement = document.getElementById("typed-text");

    if (charIndex < apologyMessage.length) {
        textElement.innerHTML += apologyMessage.charAt(charIndex);
        charIndex++;
        setTimeout(startTyping, typingSpeed);
    }
}
