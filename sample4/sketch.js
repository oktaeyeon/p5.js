function setup() {
  createCanvas(400, 267);
  frameRate(12);
  noStroke();
}

function draw() {
  background(180);

  let t = millis() / 1000.0;

  let c1 = color(60, 179, 113);
  let c2 = color(144, 238, 144);
  let amt = (sin(t * 0.5) + 1) / 2;
  let rectColor = lerpColor(c1, c2, amt);
  fill(rectColor);

  let rectX = 230 + sin(t * 1.5) * 40;
  rect(rectX, 60, 120, 90);

  fill(46, 139, 87);
  let triMove = sin(t * 1.5) * 30;
  triangle(
    260, 170 + triMove,
    360, 240 + triMove,
    200, 240 + triMove
  );

  fill(144, 238, 144);
  let size1 = 140 + 40 * sin(t * 1.2);
  ellipse(100, 170, size1, size1);

  fill(102, 205, 170);
  let size2 = 90 + 30 * sin(t * 1.5);
  ellipse(150, 110, size2, size2);

  fill(152, 251, 152);
  let size3 = 70 + 25 * sin(t * 1.8);
  ellipse(70, 90, size3, size3);

  fill(0, 128, 0, 180);
  let size4 = 110 + 35 * sin(t);
  ellipse(150, 210, size4, size4);

  fill(85, 107, 47);
  let smallMove = sin(t * 2.0) * 15;
  ellipse(320, 40 + smallMove, 30, 30);
  ellipse(350, 80 + smallMove, 22, 22);
  ellipse(300, 90 + smallMove, 18, 18);

  colorMode(HSB, 360, 100, 100);
  let h = (frameCount * 3) % 360;
  stroke(h, 80, 90);
  strokeWeight(4);
  line(40, 30, 360, 240);

  stroke(120, 100, 90);
  strokeWeight(15 + 5 * sin(t * 3.0));
  point(70, 240);

  colorMode(RGB);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('my_artwork', 'png'); 
  }
  if (key === 'g' || key === 'G') {
    saveGif('my_artwork_animation', 10, { delay: 80 });
  }
}
