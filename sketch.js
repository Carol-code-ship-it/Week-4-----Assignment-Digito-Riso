/*
For this exercise, I tried using stochastic techiniques to create small animations to a graphic design. I decided to use this technique as I found the grainy quality to be very reminiscent of risograph or screen printing. I wanted to hence achieve a similar effect by playing with overlap, density, and fading. 

I used random distributions for the wavy lines, and a Gaussian distribution for the background for contrast. Indicating the sea body and a thin line for reflection from the sun

As for the circle, I made it into a Sunset, I found that a random distribution through -1 and 1 already had a natural bias towards the more central values around 0, causing an uneven spot in the centre. 

Finally, for the box that is dropping down towards the sea surface. I applied a bottom bias distribution with angle to create the action effect. 

Moving on, I could improve in making the sketch more dynamic, in which one distribution could transition into another. Experimenting more of the colours as well

Overall, I was very surprised at the effectiveness of stochastic techiniques to create visual texture and interest and I would definitely use this method for graphic design projects and many other things in the future. 
*/

function setup() {
    createCanvas(512, 512);
    frameRate(20);
    noFill();
}

function draw() {
    background(245, 245, 245);

    // background
    stroke(0);
    var standardDeviation = 400;
    for (var i = 0; i < 5000; i++) {
        var backDist = randomGaussian(0, standardDeviation);
        var b = createVector(backDist, random(-height, height));
        point(b.x, b.y);
    }

    // circle
    stroke(227, 28, 35);
    translate(width / 25, height / 15);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }

    // square
    stroke(216, 157, 148);
    for (var i = 0; i < 5000; i++) {
        var sqX = random(100, 250);
        var sqY = random(80, 230);
        push();
        rotate(-PI / 8);
        point(sqX, sqY);
        pop();
    }

    // square shadow
    stroke(226, 245, 215);
    for (var i = 0; i < 5000; i++) {
        var sqBX = min(random(100, 250), random(100, 250));
        var sqBY = max(random(80, 230), random(80, 230));
        push();
        rotate(-PI / 12);
        point(sqBX, sqBY);
        pop();
    }

    // wave black
    push();
    stroke(0, 0, 128);
    translate(0, height / 2 + 10);
    var amp = 20;
    for (var i = 0; i < 2000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-30, 190);
        point(waveX, waveY);
    }
    pop();

    // wave yellow
    push();
    stroke(255, 213, 0);
    translate(0, height / 2);
    var amp = 20;
    for (var i = 0; i < 5000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-15, 1);
        point(waveX, waveY);
    }
    pop();
}
