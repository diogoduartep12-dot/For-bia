/* ==========================================
   SKY FOR BIA
   Version 3.0
========================================== */

// ===============================
// CANVAS
// ===============================

const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");

// ===============================
// ELEMENTOS
// ===============================

const music = document.getElementById("music");

const welcome = document.getElementById("welcome");
const story = document.getElementById("story");
const constellation = document.getElementById("constellation");
const ending = document.getElementById("ending");

const typing = document.getElementById("typing");

const startButton = document.getElementById("start");
const restartButton = document.getElementById("restart");

// ===============================
// RESIZE
// ===============================

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// ===============================
// ARRAYS
// ===============================

const stars = [];
const dust = [];
const meteors = [];
const heartParticles = [];

// ===============================
// ESTRELAS
// ===============================

function createStars(){

    stars.length = 0;

    for(let i=0;i<700;i++){

        const depth=Math.random();

        stars.push({

            x:Math.random()*canvas.width,

            y:Math.random()*canvas.height,

            radius:0.4+depth*2.6,

            alpha:0.3+Math.random()*0.7,

            twinkle:0.002+Math.random()*0.018,

            direction:Math.random()>0.5?1:-1,

            depth:depth

        });

    }

}

// ===============================
// POEIRA
// ===============================

function createDust(){

    dust.length=0;

    for(let i=0;i<180;i++){

        dust.push({

            x:Math.random()*canvas.width,

            y:Math.random()*canvas.height,

            radius:Math.random()*2,

            alpha:0.05+Math.random()*0.15,

            speed:0.05+Math.random()*0.25

        });

    }

}

// ===============================
// METEOROS
// ===============================

function createMeteor(){

    meteors.push({

        x:canvas.width+200,

        y:Math.random()*canvas.height*0.45,

        vx:-8-Math.random()*7,

        vy:4+Math.random()*3,

        life:120,

        tail:120+Math.random()*120

    });

}

setInterval(()=>{

    if(Math.random()<0.65){

        createMeteor();

    }

},2600);

// ===============================
// CORAÇÃO
// ===============================

function createHeart(){

    heartParticles.length=0;

    const cx=canvas.width/2;
    const cy=canvas.height/2-40;

    for(let t=0;t<Math.PI*2;t+=0.08){

        const x=16*Math.pow(Math.sin(t),3);

        const y=

        13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t);

        heartParticles.push({

            targetX:cx+x*18,

            targetY:cy-y*18,

            x:Math.random()*canvas.width,

            y:Math.random()*canvas.height,

            size:2+Math.random()*2,

            speed:0.015+Math.random()*0.02

        });

    }

}

createStars();
createDust();
createHeart();
/* ==========================================
   RENDERIZAÇÃO
========================================== */

let showHeart = false;

// ===============================
// FUNDO
// ===============================

function drawBackground(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    const gradient = ctx.createRadialGradient(

        canvas.width*0.82,
        canvas.height*0.16,
        0,

        canvas.width*0.82,
        canvas.height*0.16,
        700

    );

    gradient.addColorStop(0,"rgba(150,170,255,.12)");
    gradient.addColorStop(.35,"rgba(80,110,255,.05)");
    gradient.addColorStop(1,"rgba(0,0,0,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0,0,canvas.width,canvas.height);

}

// ===============================
// ESTRELAS
// ===============================

function drawStars(){

    stars.forEach(star=>{

        star.alpha += star.twinkle * star.direction;

        if(star.alpha >= 1){

            star.direction = -1;

        }

        if(star.alpha <= .20){

            star.direction = 1;

        }

        ctx.beginPath();

        ctx.arc(

            star.x,

            star.y,

            star.radius,

            0,

            Math.PI*2

        );

        ctx.shadowBlur = star.radius*8;

        ctx.shadowColor = "#ffffff";

        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;

        ctx.fill();

        ctx.shadowBlur = 0;

    });

}

// ===============================
// POEIRA
// ===============================

function drawDust(){

    dust.forEach(p=>{

        p.y -= p.speed;

        if(p.y < -5){

            p.y = canvas.height + 5;

            p.x = Math.random()*canvas.width;

        }

        ctx.beginPath();

        ctx.arc(

            p.x,

            p.y,

            p.radius,

            0,

            Math.PI*2

        );

        ctx.fillStyle=`rgba(255,255,255,${p.alpha})`;

        ctx.fill();

    });

}

// ===============================
// METEOROS
// ===============================

function drawMeteors(){

    meteors.forEach((m,index)=>{

        const g = ctx.createLinearGradient(

            m.x,

            m.y,

            m.x+m.tail,

            m.y-40

        );

        g.addColorStop(0,"rgba(255,255,255,1)");

        g.addColorStop(.4,"rgba(255,255,255,.35)");

        g.addColorStop(1,"rgba(255,255,255,0)");

        ctx.strokeStyle=g;

        ctx.lineWidth=2;

        ctx.beginPath();

        ctx.moveTo(m.x,m.y);

        ctx.lineTo(

            m.x+m.tail,

            m.y-40

        );

        ctx.stroke();

        ctx.beginPath();

        ctx.arc(

            m.x,

            m.y,

            2.5,

            0,

            Math.PI*2

        );

        ctx.fillStyle="#ffffff";

        ctx.fill();

        m.x += m.vx;

        m.y += m.vy;

        m.life--;

        if(m.life<=0){

            meteors.splice(index,1);

        }

    });

}

// ===============================
// CORAÇÃO
// ===============================

function drawHeart(){

    if(!showHeart) return;

    heartParticles.forEach(p=>{

        p.x += (p.targetX-p.x)*p.speed;

        p.y += (p.targetY-p.y)*p.speed;

        ctx.beginPath();

        ctx.arc(

            p.x,

            p.y,

            p.size,

            0,

            Math.PI*2

        );

        ctx.shadowBlur=18;

        ctx.shadowColor="#ffffff";

        ctx.fillStyle="#ffffff";

        ctx.fill();

        ctx.shadowBlur=0;

    });

}

// ===============================
// LOOP
// ===============================

function animate(){

    drawBackground();

    drawStars();

    drawDust();

    drawMeteors();

    drawHeart();

    requestAnimationFrame(animate);

}

animate();
/* ==========================================
   UTILIDADES
========================================== */

function sleep(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

/* ==========================================
   MÚSICA
========================================== */

music.volume = 0;

function playMusic(){

    music.currentTime = 0;

    music.play().catch(()=>{});

    let volume = 0;

    const fade = setInterval(()=>{

        volume += 0.01;

        music.volume = Math.min(volume,0.25);

        if(volume >= 0.25){

            clearInterval(fade);

        }

    },100);

}

function stopMusic(){

    let volume = music.volume;

    const fade = setInterval(()=>{

        volume -= 0.01;

        music.volume = Math.max(volume,0);

        if(volume <= 0){

            clearInterval(fade);

            music.pause();

        }

    },60);

}

/* ==========================================
   HISTÓRIA
========================================== */

const messages=[

"Existem pessoas que chegam devagar...",

"Sem fazer muito barulho.",

"Mas quando percebemos...",

"elas já ocupam um cantinho bonito dentro da gente.",

"Você foi exatamente assim para mim.",

"Então pensei em criar um pequeno pedaço de céu.",

"Espero que ele consiga arrancar um sorriso seu."

];

/* ==========================================
   MÁQUINA DE ESCREVER
========================================== */

async function typeMessage(text){

    typing.innerHTML="";

    for(let i=0;i<text.length;i++){

        typing.innerHTML+=text[i];

        await sleep(38);

    }

}

/* ==========================================
   FINAL
========================================== */

async function showEndingText(){

    const paragraph = ending.querySelector("p");

    paragraph.innerHTML = `

Se puder...

fique até a música terminar.

Ela também faz parte deste pequeno presente.

🌙

`;

    await sleep(8000);

    paragraph.innerHTML += `

<br><br>

Obrigado por ter vindo até aqui.

Espero que este pequeno céu
consiga fazer você sorrir
sempre que precisar.

🤍

`;

}

/* ==========================================
   INÍCIO
========================================== */

async function startStory(){

    restartButton.classList.add("hidden");

    showHeart = false;

    welcome.classList.add("hidden");

    story.classList.remove("hidden");

    constellation.classList.add("hidden");

    ending.classList.add("hidden");

    playMusic();

    for(const message of messages){

        await typeMessage(message);

        await sleep(2200);

    }

    story.classList.add("hidden");

    constellation.classList.remove("hidden");

    await sleep(5000);

    constellation.classList.add("hidden");

    ending.classList.remove("hidden");

    showHeart = true;

    await showEndingText();

}

/* ==========================================
   EVENTOS
========================================== */

startButton.addEventListener("click",startStory);

music.addEventListener("ended",()=>{

    restartButton.classList.remove("hidden");

});
/* ==========================================
   REINICIAR
========================================== */

function resetScene(){

    stopMusic();

    showHeart = false;

    typing.innerHTML = "";

    welcome.classList.remove("hidden");
    story.classList.add("hidden");
    constellation.classList.add("hidden");
    ending.classList.add("hidden");

    restartButton.classList.add("hidden");

    meteors.length = 0;

    createStars();
    createDust();
    createHeart();

}

/* ==========================================
   BOTÃO RECOMEÇAR
========================================== */

restartButton.addEventListener("click",()=>{

    resetScene();

});

/* ==========================================
   AJUSTAR TELA FINAL
========================================== */

const endingHeart = document.getElementById("heart");

if(endingHeart){

    endingHeart.style.display = "none";

}

const endingTitle = ending.querySelector("h2");

if(endingTitle){

    endingTitle.innerHTML = "";

}

/* ==========================================
   RECRIAR CORAÇÃO AO REDIMENSIONAR
========================================== */

window.addEventListener("resize",()=>{

    createHeart();

});

/* ==========================================
   SEGURANÇA
========================================== */

restartButton.classList.add("hidden");