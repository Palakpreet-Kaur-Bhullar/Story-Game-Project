let step = "s1";
let box = document.getElementById("box");
let startbtn = document.getElementById("start-game-button");

let scores = document.getElementById("current_score");
let scoreBox = document.getElementById("score");

function restart() {
  box.innerHTML += `<button id = "restart">Restart Game</button>`;
  let restartBut = document.getElementById("restart");
  restartBut.addEventListener("click", () => {
    scores.innerHTML = 7;
    step = "s1";
    startbtn.style.visibility = "visible";
    box.innerHTML = "";
    restartBut.style.display = "none";
  });
}
function callConfetti() {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
  });
}
function reduceScore() {
  scores.innerHTML = Number(scores.innerHTML) - 1;
  if (Number(scores.innerHTML) == 0) {
    show("YOU HAVE LOST THE GAME");
    step = "s";
    restart();
  }
}
function show(text) {
  if (text == "yes") box.innerHTML += `<p style="color:green">${text}</p>`;
  else if (text === "no") box.innerHTML += `<p style="color:red">${text}</p>`;
  else box.innerHTML += `<h3>${text}</h3>`;
}

function askquestion(text) {
  show(text);
  setTimeout(() => {
    let res = prompt("Enter Yes/no").trim().toLowerCase();
    while (res != "yes" && res != "no") {
      res = prompt("Enter Yes/no").trim().toLowerCase();
    }
    show(res);
    some(res);
  }, 2000);
}

function current(text) {
  box.innerHTML += `<h4 style="color:blue">${text}</h4>`;
}
function some(ans) {
  if (step == "s1") {
    if (ans == "yes") {
      step = "s11";
      current("You have reached the bathroom");
      askquestion("Check in the shower?");
      reduceScore();
    } else {
      step = "s12";
      current("You are still there");
      askquestion("Check in the drawing room?");
      reduceScore();
    }
  } else if (step == "s11") {
    if (ans == "yes") {
      current("You FOUND IT!!!!!");
      restart();
      setTimeout(() => {
        callConfetti();
      }, 300);
    } else {
      step = "s1";
      current("woopsie no");
      askquestion("Try again cutu,Go to the bathroom?");
      reduceScore();
    }
  } else if (step == "s12") {
    if ((ans = "yes")) {
      step = "s1";
      current("woopsie no");
      askquestion("Try again cutu,Go to the bathroom?");
      reduceScore();
    } else {
      step = "s1";
      current("woopsie no");
      askquestion("Try again cutu,Go to the bathroom?");
      reduceScore();
    }
  }
}
startbtn.addEventListener("click", function () {
  askquestion("Go to the bathroom?");
  startbtn.style.visibility = "hidden";
});