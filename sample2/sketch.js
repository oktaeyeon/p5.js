function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  // ===== 간단 과학실 배경 =====
  background(236, 242, 248);                // 벽
  noStroke();
  fill(214, 223, 232);
  rect(0, 280, 600, 120);                    // 바닥/하부
  fill(200);
  rect(0, 260, 600, 14);                     // 작업대 윗면
  fill(80);
  rect(0, 274, 600, 12);                     // 작업대 모서리 그림자

  // 얇은 선반 + 병 3개 (아주 심플)
  fill(220);
  rect(80, 70, 200, 12, 6);
  drawBottle(110, 70, 18, "#79C6FF");
  drawBottle(150, 70, 18, "#FFA96B");
  drawBottle(190, 70, 18, "#8BE28A");

  // 포스터(간단 사각형)
  fill(255);
  rect(450, 60, 90, 60, 8);
  fill(40);
  rect(458, 70, 74, 8, 3);
  rect(458, 86, 74, 8, 3);
  rect(458, 102, 74, 8, 3);

  // ===== 인물 =====
  // 머리 (짧은 머리)
  fill(0);
  ellipse(300, 170, 160, 160);
  rect(220, 170, 160, 60, 60);

  // 얼굴
  fill(255, 224, 189);
  noStroke();
  ellipse(300, 210, 130, 160);

  // 눈 (자연스럽게: 흰자 > 동공)
  stroke(0);
  strokeWeight(1.2);
  fill(255);
  ellipse(265, 200, 28, 18);
  ellipse(335, 200, 28, 18);
  noStroke();
  fill(30);
  ellipse(265, 200, 10, 10);
  ellipse(335, 200, 10, 10);

  // 안경
  noFill();
  stroke(0);
  strokeWeight(3);
  ellipse(265, 200, 45, 30);
  ellipse(335, 200, 45, 30);
  line(290, 200, 310, 200);

  // 코, 입
  stroke(120);
  strokeWeight(1.6);
  line(300, 210, 300, 228);
  noFill();
  stroke(150, 0, 0);
  strokeWeight(2);
  arc(300, 245, 40, 15, 0, PI);

  // 귀(테두리 없음)
  noStroke();
  fill(255, 224, 189);
  ellipse(220, 210, 22, 35);
  ellipse(380, 210, 22, 35);

  // 목
  rect(275, 270, 50, 40);

  // ===== 실험실 가운(심플) =====
  fill(250);
  rect(220, 310, 160, 120, 20);
  fill(235);
  rect(290, 310, 20, 120); // 중앙 여밈

  // ===== 오른팔 + 삼각 플라스크 =====
  // 팔
  fill(250);
  rect(360, 310, 20, 60, 10);
  // 장갑
  fill(100, 150, 255);
  ellipse(370, 370, 30, 20);

  // 삼각 플라스크 (간단 형태)
  stroke(0);
  strokeWeight(2);
  fill(180, 220, 255, 180); // 파란 용액
  beginShape();
  vertex(360, 340);         // 윗좌
  vertex(380, 340);         // 윗우
  vertex(398, 376);         // 아래우
  vertex(342, 376);         // 아래좌
  endShape(CLOSE);

  // 바닥 그림자(소프트)
  noStroke();
  fill(0, 40);
  ellipse(300, 368, 210, 18);
}

// 아주 간단한 병(선반용)
function drawBottle(x, y, w, col) {
  push();
  translate(x, y);
  noStroke();
  fill(230);
  rect(-w/2, -24, w, 24, 3);
  fill(col);
  rect(-w/2 + 2, -22, w - 4, 20, 2);
  fill(80);
  rect(-w/2 + 4, -30, w - 8, 6, 2);
  pop();
}
