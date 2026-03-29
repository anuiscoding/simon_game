var userClickedPattern = [];
var gamepattern = [];
var buttoncolors = ["red", "blue", "green", "yellow"];
var level = 0;
var started = false;

//this function chooses a random color, does the animation and play the sound
function nextSequence() {
  userClickedPattern = [];
  let randomnumber = Math.floor(Math.random() * 4);
  level = level+1;
  $("h1").text("Level - "+ level);
  // console.log(randomnumber);
  let randomchosencolour = buttoncolors[randomnumber]
  console.log(randomchosencolour);
  gamepattern.push(randomchosencolour);
  console.log(gamepattern);
  $("div#" + randomchosencolour).animate({ opacity: 0.6 }, 100).animate({ opacity: 1 }, 100);
   playsound(randomchosencolour);
  return randomnumber;
}

//this is the function to play audio
function playsound(x) {
  let sound = new Audio("sounds/" + x + ".mp3")
  sound.play()
}

//this function animates the button pressing effect
function animatePress(currentColor) {
  $("#" + currentColor).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}

//this function is to restart the game when game over
function startover(){
  gamepattern = [];
  level = 0;
  started = false;
}

function checkanswer(currentlevel){
  if(gamepattern[currentlevel]==userClickedPattern[currentlevel]){
    console.log("success");
    if(gamepattern.length==userClickedPattern.length){
      setTimeout(function () { nextSequence(); }, 1000);
    }
  }
  else{
    console.log("wrong");
    playsound("wrong");
    $("h1").text("Game Over, Press Any Key to Restart")
    $("body").addClass("game-over");
    setTimeout(function(){
      $("body").removeClass("game-over");
    }, 200);
    startover()
  }
}

$(document).keypress(function () {
  if (started == false) {
    // $("h1").text("Level - "+ level);
    nextSequence();
    started = !started;
  }
})
$(".btn").click(function () {
  $(this).animate({ opacity: 0.6 }, 100).animate({ opacity: 1 }, 100);
  let userChosenColor = $(this).attr("id");
  animatePress(userChosenColor);
  console.log(userChosenColor);
  playsound(userChosenColor);
  userClickedPattern.push(userChosenColor);
  console.log(userClickedPattern);
  checkanswer(userClickedPattern.length-1)
});





