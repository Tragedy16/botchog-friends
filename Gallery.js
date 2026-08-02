const photos = document.querySelectorAll(".photo");

photos.forEach(photo => {

    photo.addEventListener("mouseenter", () => {

        photos.forEach(p => {
            p.classList.add("dim");
            p.classList.remove("active");
        });

            photo.classList.remove("dim");
            photo.classList.add("active");

    });

    photo.addEventListener("mouseleave", () => {

            photos.forEach(p => {
            p.classList.remove("dim");
            p.classList.remove("active");
        });
    });
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const close = document.getElementById("close");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

            lightbox.style.display = "flex";
            lightboxImg.src = photo.src;

    });
});

close.addEventListener("click", () => {

            lightbox.style.display = "none";

});


lightbox.addEventListener("click", function(e){

            if(e.target === lightbox){
            lightbox.style.display="none";

    }
});

document.addEventListener("keydown", function(e){

            if(e.key === "Escape"){
            lightbox.style.display = "none";
    }
});


const botchogQuotes = [

"🐶 The true wisdom is knowing you know nothing.",

"🐶 Life is ruff, but snacks make it better.",

"🐶 Every duck deserves respect.",

"🐶 If someone gives you food, they're your best friend.",

"🐶 Sleep first. Problems later.",

"🐶 Belly rubs heal everything.",

"🐶 Happiness smells like chimken.",

"🐶 Don't chase every problem. Sometimes chase butterflies instead.",

"🐶 Wag kang susuko. Kahit ako ilang beses nadulas bago matutong tumakbo.",

"🐶 Woof less. Love more.",

"🐶 Every day is a good day to wag your tail.",

"🐶 Kindness always comes back.",

"🐶 Sometimes all you need is a long nap.",

"🐶 You don't have to be perfect to be loved."

];

const quoteBox = document.getElementById("quote");
const askButton = document.getElementById("askBotchog");

let isThinking = false;

askButton.addEventListener("click", function(){
            if(isThinking) return;
            isThinking = true;
askButton.textContent = "🤔 Botchog is thinking...";

    setTimeout(function(){

const random = botchogQuotes[Math.floor(Math.random() * botchogQuotes.length)];
               quoteBox.textContent = random;
askButton.textContent = "🐶 Ask Again";
        isThinking = false;
    },1200);
});
