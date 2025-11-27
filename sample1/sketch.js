function setup() {
  createCanvas(600, 400); 
  background(180);

  noStroke();

  fill(60, 179, 113);
  rect(320, 100, 180, 140);

  fill(46, 139, 87);
  triangle(400, 260, 520, 360, 300, 360);

  fill(144, 238, 144);
  ellipse(170, 250, 180, 180);

  fill(102, 205, 170);
  ellipse(220, 160, 120, 120);

  fill(152, 251, 152);
  ellipse(120, 120, 100, 100);

  fill(0, 128, 0, 180);
  ellipse(250, 280, 140, 140);

  fill(85, 107, 47);
  ellipse(500, 80, 40, 40);
  ellipse(540, 120, 30, 30);
  ellipse(470, 140, 25, 25);

  stroke(173, 255, 47);
  strokeWeight(4);
  line(80, 50, 520, 350);

  stroke(0, 100, 0);
  strokeWeight(15);
  point(100, 350);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('my_artwork', 'png'); 
  }
}
