const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ww = canvas.width;
const hh = canvas.height;

const text = "Happy Birthday";
const fontSize = 36;
ctx.font = `${fontSize}px Arial`;
ctx.textAlign = "center";
ctx.textBaseline = "middle";

class BalloonLetter {
  constructor(char, x, y) {
    this.char = char;
    this.x = x;
    this.y = y;
    this.floatSpeed = 0.5 + Math.random();
    this.offset = Math.random() * 1000;
    this.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
  }

  update() {
    this.y -= this.floatSpeed;
    this.x += Math.sin((Date.now() + this.offset) / 500) * 0.5;
    if (this.y < -100) {
      this.y = hh + 100;
    }
  }

  draw(ctx) {
    
    ctx.beginPath();
    ctx.ellipse(this.x, this.y - 40, 20, 30, 0, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();

    
    ctx.beginPath();
    ctx.moveTo(this.x, this.y - 10);
    ctx.lineTo(this.x, this.y);
    ctx.strokeStyle = "#555";
    ctx.stroke();
    ctx.closePath();


    ctx.fillStyle = "#000";
    ctx.font = `${fontSize}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(this.char, this.x, this.y);
  }
}

const letters = [];
const totalTextWidth = ctx.measureText(text).width;
let startX = (ww - totalTextWidth) / 2;

for (let i = 0; i < text.length; i++) {
  const char = text[i];
  const charWidth = ctx.measureText(char).width;

  const x = startX + charWidth / 2;
  const y = hh / 2;  

  letters.push(new BalloonLetter(char, x, y));
  startX += charWidth;
}

let animationStarted = false;

function drawStaticText() {
  ctx.clearRect(0, 0, ww, hh);
  ctx.fillStyle = "#000";
  ctx.font = `${fontSize}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, ww / 2, hh / 2);
}

function animate() {
  ctx.clearRect(0, 0, ww, hh);
  for (const letter of letters) {
    letter.update();
    letter.draw(ctx);
  }
  requestAnimationFrame(animate);
}

document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('startBtn').style.display = 'none';
  document.getElementById('birthday-audio').play();

  drawStaticText();

  setTimeout(() => {
    animationStarted = true;
    animate();
  }, 2000);
});

 