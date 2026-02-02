let leftTurner;
let rightTurner;

let message = "Where the bluebirds call, And the sunbeams fall, And the daisies lure The soul to be pure";
let staticText = "Click and Relax";
let fontSize = 150;

// typewriter
let typeIndex = 0;
let typeSpeed = 4;
let typeCounter = 0;
let typedText = "";
let typeX;
let typeY;

// sounds
let clickSound;
let music;

function preload() {
  // images
  let leftImgs = [
    loadImage("images/image8.jpeg"),
    loadImage("images/image9.jpeg"),
    loadImage("images/image10.jpeg"),
    loadImage("images/image11.jpeg")
  ];

  let rightImgs = [
    loadImage("images/image0.jpeg"),
    loadImage("images/image1.jpeg"),
    loadImage("images/image2.jpeg"),
    loadImage("images/image3.jpeg")
  ];

  leftTurner = new PageTurner(leftImgs);
  rightTurner = new PageTurner(rightImgs);

  // FIXED sound loading
  clickSound = loadSound("sound/rain.mp3");
  music = loadSound("sound/rain.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  angleMode(DEGREES);

  typeX = -300;
  typeY = height * 0.92;

  // FIX: Start music safely
  music.setLoop(true);
  music.play();
}

function draw() {
  background(0);

  // left + right animations
  leftTurner.draw(width * 0.25, height * 0.5);
  rightTurner.draw(width * 0.75, height * 0.5);

  // static text
  fill(255);
  textSize(fontSize * 0.4);
  textAlign(CENTER, CENTER);
  text(staticText, width / 2, height * 0.1);

  // scrolling typewriter
  fill(255);
  textSize(fontSize * 0.33);
  textAlign(LEFT, CENTER);

  if (typeIndex < message.length) {
    typeCounter++;
    if (typeCounter % typeSpeed === 0) {
      typeIndex++;
      typedText = message.substring(0, typeIndex);
    }
  }

  typeX += 1.2;

  if (typeX > width + textWidth(typedText)) {
    typeIndex = 0;
    typedText = "";
    typeX = -300;
  }

  text(typedText, typeX, typeY);
}
//page turn animation
class PageTurner {
  constructor(imgArray) {
    this.frames = imgArray;
    this.index = 0;
    this.turning = false;
    this.angle = 0;
    this.speed = 4;
    this.targetW = 800;
    this.targetH = 800;
  }

  start() {
    if (!this.turning) {
      this.turning = true;
      clickSound.play(); // FIX: play turn sound
    }
  }

  draw(x, y) {
    let img1 = this.frames[this.index];
    let img2 = this.frames[(this.index + 1) % this.frames.length];

    push();
    translate(x, y);

    let w = this.targetW;
    let h = this.targetH;

    image(img2, 0, 0, w, h);
    image(img1, 0, 0, w, h);

    if (this.turning) {
      this.angle += this.speed;

      if (this.angle >= 180) {
        this.angle = 0;
        this.turning = false;
        this.index = (this.index + 1) % this.frames.length;
        pop();
        return;
      }

      let halfSlice = img1.get(img1.width / 2, 0, img1.width / 2, img1.height);
      let bend = sin(this.angle * 1.2) * 25;

      push();
      translate(w / 2, 0);
      rotate(this.angle);
      imageMode(CORNER);
      image(halfSlice, -w / 2 + bend, -h / 2, w / 2, h);
      pop();
    }

    pop();
  }
}
//button to turn the page
function mousePressed() {
  if (mouseX < width / 2) leftTurner.start();
  else rightTurner.start();
}


