function handleEnter(event){

    if(event.key === "Enter"){
        askBotchog();
    }

}

function askBotchog(){

    let input = document.getElementById("question");
    let question = input.value.toLowerCase().trim();

    if(question=="") return;

    let answerBox=document.getElementById("answer");
    let button=document.querySelector(".chat-box button");

    button.disabled=true;

    const thinkingMessages=[

        "🐶 Sniffing your question",
        "🦆 Asking the ducks",
        "🍗 Looking for chimken wisdom",
        "🐾 Thinking very hard",
        "😴 Waking up from a nap",
        "🦴 Consulting Jumbo",
        "🦆 Asking Yotei for advice",
        "🐕 Translating hooman language"

    ];

    let thinkingText=
    thinkingMessages[
        Math.floor(Math.random()*thinkingMessages.length)
    ];

    let dots=0;

    let animation=setInterval(function(){

        dots=(dots+1)%4;

        answerBox.innerHTML=
        thinkingText + ".".repeat(dots);

    },350);

    setTimeout(function(){

        clearInterval(animation);

        let answer="";

        // ===========================
        // RESPONSES
        // ===========================

        if(question.includes("food") ||
           question.includes("favorite food") ||
           question.includes("eat") ||
           question.includes("chicken") ||
           question.includes("chimken")){

            answer="🐶 WOOF!! CHIMKEN!! That's the greatest food ever created.";

        }

        else if(question.includes("bakla") ||
                question.includes("bryan")){

            answer="🐶 WOOF! The only gay I know is kuya Bryan! ❤️";

        }

        else if(question.includes("laundry") ||
                question.includes("wash clothes") ||
                question.includes("who washes") ||
                question.includes("taga laba")){

            answer="🧺 Papa always takes care of my laundry. Thanks Papa!";

        }

        else if(question.includes("cook") ||
                question.includes("best cook") ||
                question.includes("masarap magluto")){

            answer="👩‍🍳 Mama! I can smell her delicious cooking from miles away!";

        }

        else if(question.includes("favorite ate") ||
                question.includes("fav ate")){

            answer="💖 Ate Sua! She gives me lots of cuddles.";

        }

        else if(question.includes("favorite kuya") ||
                question.includes("fav kuya")){

            answer="😎 I love BOTH of my kuyas equally!";

        }

        else if(question.includes("papa")){

            answer="🐶 Papa always gives me chimken and belly rubs.";

        }

        else if(question.includes("mama")){

            answer="❤️ Mama spoils me every single day.";

        }

        else if(question.includes("sua")){

            answer="🥰 Ate Sua always hugs me.";

        }

        else if(question.includes("vivs")){

            answer="🐾 Ate Vivs is one of my favorite playmates.";

        }

        else if(question.includes("gold")){

            answer="😎 Kuya Gold trained me to become the Duck Protector.";

        }

        else if(question.includes("duck")){

            answer="🦆 Ducks are under my protection. Nobody can touch them!";

        }

        else if(question.includes("yotei")){

            answer="🦆 Yotei may steal my food... but he's still my favorite nephew.";

        }

        else if(question.includes("jumbo")){

            answer="🐶 Jumbo is always on guard. He never misses anything.";

        }

        else if(question.includes("tribal")){

            answer="🐾 Tribal loves adventures more than sleeping.";

        }

        else if(question.includes("sleep")){

            answer="😴 I sleep almost all day. Being cute is exhausting.";

        }

        else if(question.includes("love")){

            answer="❤️ I love my whole family.";

        }

        else if(question.includes("hello") ||
                question.includes("hi") ||
                question.includes("hey")){

            answer="🐶 WOOF! Hello hooman! Nice to meet you.";

        }

        else if(question.includes("name")){

            answer="🐾 I'm Botchog, the one and only Duck Protector!";

        }

        else if(question.includes("age") ||
                question.includes("old")){

            answer="🎂 I'm old enough to guard ducks and young enough to chase zoomies!";

        }

        else if(question.includes("single")){

            answer="💔 I'm currently focused on protecting ducks.";

        }

        else if(question.includes("girlfriend")){

            answer="🐶 My only true love is chimken.";

        }

        else if(question.includes("smart")){

            answer="🧠 Of course! I'm smarter than I look.";

        }

        else if(question.includes("cute")){

            answer="🥰 I know. Everyone tells me that every day.";

        }

        else if(question.includes("favorite human")){

            answer="🤫 That's a secret... everyone gives me treats.";

        }

        else{

            const randomReplies=[

                "🐶 Woof! I don't know... but do you have chimken?",

                "🦴 I was busy protecting ducks. Ask me another one!",

                "🐾 That's a difficult question. Belly rub first!",

                "😴 Sorry... I was taking a nap.",

                "🦆 My lawyer is Yotei. No comment.",

                "🍗 Can we continue after snack time?",

                "🐶 WOOF! That's above my dog salary.",

                "🐾 I asked Jumbo... he doesn't know either.",

                "🦆 The ducks refused to answer.",

                "🍖 I only answer serious questions... or questions about food."

            ];

            answer=randomReplies[
                Math.floor(Math.random()*randomReplies.length)
            ];

        }

        answerBox.innerHTML=answer;

        button.disabled=false;

        input.value="";

        input.focus();

    },1800);

}