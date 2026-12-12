

//let means i can change it later!
let fightPage = 'beginnn'; 

  


function setup() {
  createCanvas(800, 600);
  background(50);
  
}

function draw() {
 
  background(0);
  noStroke();
  fill(255);
  textFont('Pixelify Sans');
  

  //rect
  noFill();
  strokeWeight(5);
  stroke(1000);
  stroke(255)
  rect(197, 228, 400, 150); //the dialogue box!
  rect(150, 410, 133, 90); //act box!
  rect(333, 410, 133, 90); //item box !
  rect(510, 410, 133, 90); //spare box!

  
  //the options!
  noStroke();
  fill(255);
  textSize(32);
  text('✿ACT', 175, 463);
  text('☾ITEM', 351, 463);
  text('✦SPARE', 515, 463);

  if (fightPage === 'beginnn') {
    textSize(28)
    text('*NOMI is Filled with BOREDOM... \n help her i beg.', 203, 284); 
  }
  else if (fightPage === 'actscreen') {
    textSize (23)
    text('*You played ROBLOX with NOMI \n her energy regenerated and she\n showed you a silly tycoon!' , 208, 284 )
    
  }

  else if (fightPage === 'itemscreen') {
    textSize (22)
    text('*You tried to give her more work..\nshe INHALED you whole with \nthe power of KIRBY!', 214, 281 )
    
  }

  else if (fightPage === 'freenomiscreenrs') {
    textSize (23)
    text('*You let her take a nap. \n You earned 67XP and got SPARED!' , 208, 284 )
    
    
  }


 }

 function mousePressed() {
  // act !! remember sonion it's x + width and y + height dont mess up the maths like ur gcses!
   
  if (mouseX > 150 
      && mouseY > 410 
      && mouseX < 150+ 133 
      && mouseY < 410 + 90) 
  {
    fightPage = 'actscreen';
  }

  // item button!!
  if (mouseX > 333 
      && mouseY > 410 
      &&  mouseX < 333 + 133 
    && mouseY < 410 +90) {

    fightPage = 'itemscreen';
  }

  // spare button/nap time son
  if (mouseX > 510 
      && mouseX < 510 + 133 
      && mouseY > 410 
      && mouseY < 410 + 90) {
    
    fightPage = 'freenomiscreenrs';
  }
   //ITS BEEN HOURSS(im so happy i can do comments lmao)
}