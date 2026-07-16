// ==========================
// SURPRISE POPUP (ENGLISH & ROMANTIC)
// ==========================
let popup = document.getElementById("popup");
let popupTitle = document.getElementById("popupTitle");
let popupText = document.getElementById("popupText");

function showSurprise(number){
    popup.style.display = "flex";

    if(number === 1){
        popupTitle.innerHTML = "✨ The Magic Day ✨";
        popupText.innerHTML = `
        Hey Shanaya ❤️
        <br><br>
        Today, the world became a million times brighter because a beautiful soul with the kindest eyes was born. 
        <br><br>
        Thank you for existing and making my life so incredibly wonderful. Happy Birthday! 🎂
        `;
    }
    else if(number === 2){
        popupTitle.innerHTML = "💌 My Favorite View 💌";
        popupText.innerHTML = `
        I don't know if anyone has ever told you this, but when you smile, everything else just fades into the background. 
        <br><br>
        Keep shining and keep smiling, because your happiness is my favorite view ✨
        `;
    }
    else {
        popupTitle.innerHTML = "💖 A Promise To You 💖";
        popupText.innerHTML = `
        No matter where life takes us or how busy the world gets, I promise to always hold your hand through it all. 
        <br><br>
        Your joy, your tears, and your dreams—I am in this with you, always. 
        <br><br>
        — With all my love, Jay ❤️
        `;
    }
    createHearts();
}

function closePopup(){
    popup.style.display = "none";
}

// ==========================
// START BUTTON SCROLL
// ==========================
document.getElementById("start").addEventListener("click", () => {
    document.querySelector(".surprise-section").scrollIntoView({ 
        behavior: "smooth" 
    });
});

// ==========================
// HEART RAIN
// ==========================
function createHearts(){
    for(let i=0; i<40; i++){
        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.pointerEvents = "none"; // বাটন ক্লিক যেন ব্লক না হয়
        heart.style.left = Math.random()*100+"vw";
        heart.style.bottom = "-20px";
        heart.style.fontSize = Math.random()*25+15+"px";
        heart.style.zIndex = "2000";
        document.body.appendChild(heart);

        let animation = heart.animate([
            { transform: "translateY(0)", opacity: 1 },
            { transform: `translateY(-100vh) translateX(${Math.random()*200-100}px) rotate(360deg)`, opacity: 0 }
        ], {
            duration: 3000,
            easing: "ease-out"
        });

        animation.onfinish = () => {
            heart.remove();
        };
    }
}

// ==========================
// CAKE WISH
// ==========================
let wishBtn = document.getElementById("wish");
let wishText = document.getElementById("wishText");

wishBtn.addEventListener("click", () => {
    wishText.innerHTML = `
    ✨ Wish Accepted ✨
    <br><br>
    May all your dreams come true, my love ❤️
    `;
    createHearts();
    fireworks();
});

// ==========================
// FIREWORKS
// ==========================
function fireworks(){
    for(let i=0; i<35; i++){
        let star = document.createElement("div");
        star.innerHTML = "✨";
        star.style.position = "fixed";
        star.style.pointerEvents = "none";
        star.style.left = "50%";
        star.style.top = "50%";
        star.style.fontSize = "30px";
        star.style.zIndex = "3000";
        document.body.appendChild(star);

        let x = (Math.random()-0.5)*600;
        let y = (Math.random()-0.5)*600;

        star.animate([
            { transform: "translate(0,0)", opacity: 1 },
            { transform: `translate(${x}px,${y}px)`, opacity: 0 }
        ], {
            duration: 1500
        });

        setTimeout(() => {
            star.remove();
        }, 1500);
    }
}

// ==========================
// SONG CONTROL
// ==========================
let song = document.getElementById("birthdaySong");
let play = document.getElementById("playSong");
let pause = document.getElementById("pauseSong");

play.addEventListener("click", () => {
    song.play();
    play.innerHTML = "🎵 Playing Our Song ❤️";
});

pause.addEventListener("click", () => {
    song.pause();
    play.innerHTML = "▶ Play Our Song";
});

// ==========================
// GIFT BOX (UPDATED & SMOOTH)
// ==========================
let gift = document.getElementById("giftBox");
let giftMessage = document.getElementById("giftMessage");

gift.addEventListener("click", () => {
    // গিফটে ক্লিক করলে সেটি '💖' হয়ে যাবে এবং CSS অ্যানিমেশন ক্লাস যুক্ত হবে
    gift.innerHTML = "💖";
    gift.classList.add("gift-opened");
    
    // ডিরেকশন টেক্সটটি হাইড করে দেওয়া
    let instruction = document.querySelector(".tap-instruction");
    if(instruction) {
        instruction.style.display = "none";
    }

    // মেসেজটি আস্তে আস্তে সুন্দরভাবে ফুটে উঠবে
    giftMessage.style.opacity = "1";
    giftMessage.innerHTML = `
    💌 Secret Message
    <br><br>
    Shanaya ❤️
    <br>
    You are, and will always be, the absolute best part of my life. 
    <br><br>
    Thank you for being you. Happy Birthday, my favorite person!
    <br><br>
    — Jay ❤️
    `;
    
    createHearts();
    fireworks();
});

// ==========================
// AUTO HEART EFFECT
// ==========================
setInterval(() => {
    let heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.pointerEvents = "none";
    heart.style.left = Math.random()*100+"vw";
    heart.style.bottom = "-10px";
    heart.style.fontSize = "20px";
    heart.style.zIndex = "1";
    document.body.appendChild(heart);

    heart.animate([
        { transform: "translateY(0)", opacity: 1 },
        { transform: "translateY(-100vh)", opacity: 0 }
    ], {
        duration: 6000
    });

    setTimeout(() => {
        heart.remove();
    }, 6000);
}, 1000);

// ==========================
// LOVE EXIT TRAP (RUNAWAY BUTTON)
// ==========================
const yesBtn = document.getElementById("exitYes");

function moveButton() {
    // স্ক্রিনের ভিউপোর্ট সাইজ মেপে বাটনটির জন্য সেফ র‍্যান্ডম পজিশন তৈরি করা
    const padding = 50;
    const x = Math.random() * (window.innerWidth - yesBtn.offsetWidth - padding);
    const y = Math.random() * (window.innerHeight - yesBtn.offsetHeight - padding);
    
    yesBtn.style.position = "fixed";
    yesBtn.style.left = `${x}px`;
    yesBtn.style.top = `${y}px`;
    yesBtn.style.zIndex = "5000";
}

// মাউস দিয়ে ট্রাই করলে
yesBtn.addEventListener("mouseenter", moveButton);

// ফোনে টাচ করার চেষ্টা করলে
yesBtn.addEventListener("touchstart", (e) => {
    e.preventDefault(); // ফোনের ডিফল্ট টাচ ও জুম ইভেন্ট বন্ধ রাখবে
    moveButton();
});

// যদি কোনো উপায়ে খুবই দ্রুত ক্লিক করে ফেলে, তবুও ট্র্যাপে পড়বে!
yesBtn.addEventListener("click", () => {
    alert("Error 404: Exit Not Found! 🔒❤️\n\nNice try, Shanaya! But there is no way out of my heart.");
    stayForever();
});

function stayForever() {
    let messageBox = document.getElementById("finalLoveMessage");
    messageBox.style.display = "block";
    messageBox.scrollIntoView({ behavior: "smooth" });
   
    document.querySelector(".exit-zone").style.display = "none";
    yesBtn.style.display = "none";
    
    createHearts();
    fireworks();
    
    setTimeout(fireworks, 400);
    setTimeout(fireworks, 800);
}