const elementStatus = document.getElementById("status");
const elementNumberOfObjects = document.getElementById("numberOfObjects");
var img = "";
var statuss = false;
var objects = [];
var people = false

function preload(){
    alarm = loadSound("Alarm.mp3");
    alarm.setVolume(1.0);
    alarm.rate(1.0);
 
}

function setup() {
    canvas = createCanvas(380,380);
    canvas.center();

    video = createCapture(VIDEO);
    video.size(380, 380);
    video.hide();
    

    
}

function start(){
    objectDetectorr = ml5.objectDetector("cocossd", modelLoaded);
    elementStatus.innerHTML = "Status : Detecting Objects";
}

function modelLoaded(){
    console.log("Model Loaded!");
    statuss = true;
    objectDetectorr.detect(video, gotResult);
}

function gotResult(error, results){
    if(error){
        console.error(error);
    } else
        console.log(results);
        objects = results;
}

function draw(){
    canvas.center();
    image(video, 0, 0, 380, 380);

    if(statuss){
        let amountOfPeopleHere = 0;
        objectDetectorr.detect(video ,gotResult);
        for(i = 0; i < objects.length; i++){
            console.log(i);
            console.log("Object " + i + " = " + objects[i].label);
            console.log("Object " + i + "'s X = " + objects[i].x);
            console.log("Object " + i + "'s Y = " + objects[i].y);
            console.log("Object " + i + "'s Width = " + objects[i].width);
            console.log("Object " + i + "'s Height = " + objects[i].height);

            if(objects[i].label == "person"){
                amountOfPeopleHere++; 
                console.log("Amount of people here = " + amountOfPeopleHere);
            }

            let r = random(255);
            let g = random(255);
            let b = random(255);

            
            elementNumberOfObjects.innerHTML = "Number of People Detected: " + amountOfPeopleHere;

            


            
            fill(r, g, b);
            strokeWeight(1);
            let percent = floor(objects[i].confidence * 100);
            text(objects[i].label + " " + percent + "%", objects[i].x + 15, objects[i].y + 15)
            noFill();
            strokeWeight(5);
            stroke(r, g, b);
            rect(objects[i].x, objects[i].y, objects[i].width, objects[i].height);
        }
        if (amountOfPeopleHere > 1){
                elementStatus.innerHTML = "Status : Possible Intruder Detected!";
                console.log("TOO MANY PEOPLE.");
                if(!alarm.isPlaying()){
                    alarm.play();
                }
            } else if (amountOfPeopleHere < 1) {
                elementStatus.innerHTML = "Status : Baby Not Detected!";
                console.log("WHERE DID YOU ALL GO");
                if(!alarm.isPlaying()){
                    alarm.play();
                }
            } else if (amountOfPeopleHere == 1){
                elementStatus.innerHTML = "Status : Exactly one person is here!";
                console.log("GOLDILOCKS ZONE");
                alarm.pause();
            }

    }
    //fill("#000000");text("dog", 250, 55);noFill();stroke("#ff0000");rect(250, 60, 235, 380);
}