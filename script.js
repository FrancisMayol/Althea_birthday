// TYPEWRITER
const fullMessage = `
 Happy birthday Althea! 

Thanks for being a good listener when I needed it the most, I hope you know that I truly appreciate you as a person. You are one of the most strongest, kindest and, (pag bigyan) cutesttt person I have ever met. Please don't forget that whenever you need someone, I will always be here for you. それは約束だ

お誕生日おめでとう！変わらないでね？時終わりまでお前のそばにいるんだ :p  
`;

let i = 0;

function typeWriter() {
    const msgBox = document.getElementById("birthdayMessage");
    if (i < fullMessage.length) {
        msgBox.innerHTML += fullMessage.charAt(i) === "\n" ? "<br>" : fullMessage.charAt(i);
        i++;
        setTimeout(typeWriter, 20);
    }
}

function startExperience() {
    document.getElementById("msgBtn").disabled = true;

    const msgBox = document.getElementById("birthdayMessage");
    msgBox.classList.add("show");

    document.getElementById("bgMusic").play();

    typeWriter();
    startConfetti();
}

function showImage() {
    document.getElementById("imageBox").classList.toggle("show");
}

// CONFETTI
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pieces = [];

for (let i = 0; i < 100; i++) {
    pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 8 + 2,
        speed: Math.random() * 3 + 2
    });
}

function startConfetti() {
    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.y += p.speed;
            if (p.y > canvas.height) p.y = 0;

            ctx.fillRect(p.x, p.y, p.size, p.size);
        });
        requestAnimationFrame(update);
    }
    update();
}