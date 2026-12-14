
/* =================================
   THE LAST NIGHT
   Build: 2026-12-14.3
   ================================= */

const startButton = document.getElementById("startButton");
const titleScreen = document.getElementById("titleScreen");
const movieScreen = document.getElementById("movieScreen");

const sceneNumber = document.getElementById("sceneNumber");
const sceneTitle = document.getElementById("sceneTitle");
const sceneDescription = document.getElementById("sceneDescription");
const dialogue = document.getElementById("dialogue");

const nextButton = document.getElementById("nextButton");
const controls = document.querySelector(".controls");
const scene = document.getElementById("scene");

let currentScene = 0;
let firstChoice = "";
let ending = "";

const scenes = [
  {
    number: "SCENE 1",
    title: "THE BEGINNING",
    description:
      "A lonely road stretches through a dark forest. Rain falls heavily. Mencho Jr.'s car suddenly stops.",
    dialogue:
      "Mencho Jr.: Seriously? Not tonight..."
  },
  {
    number: "SCENE 2",
    title: "THE HOUSE",
    description:
      "Mencho Jr. walks through the rain and discovers an abandoned house. Its front door is slightly open.",
    dialogue:
      "Mencho Jr.: Hello? Is anybody here?"
  },
  {
    number: "SCENE 3",
    title: "THE DISCOVERY",
    description:
      "Inside the house, he finds old photographs and a forgotten voice recorder. Suddenly, it starts playing.",
    dialogue:
      "Recorder: If you're listening to this, you shouldn't be here."
  },
  {
    number: "SCENE 4",
    title: "SOMEONE IS HERE",
    description:
      "Footsteps echo from upstairs. A shadow disappears behind a closed door.",
    dialogue:
      "Mencho Jr.: Who's there?"
  }
];

/* START MOVIE */

startButton.addEventListener("click", function () {
  titleScreen.classList.add("hidden");
  movieScreen.classList.remove("hidden");

  currentScene = 0;
  firstChoice = "";
  ending = "";

  showScene();
});

/* DISPLAY SCENES */

function showScene() {
  const selectedScene = scenes[currentScene];

  sceneNumber.textContent = selectedScene.number;
  sceneTitle.textContent = selectedScene.title;
  sceneDescription.textContent = selectedScene.description;
  dialogue.textContent = selectedScene.dialogue;

  nextButton.textContent = "NEXT SCENE";
  nextButton.style.display = "inline-block";

  clearExtraButtons();

  scene.style.background = getSceneBackground(currentScene);
}

/* SCENE BACKGROUNDS */

function getSceneBackground(number) {
  const backgrounds = [
    "linear-gradient(to bottom, #17212d, #080a0e 85%)",
    "linear-gradient(to bottom, #26313a, #090b10 85%)",
    "linear-gradient(to bottom, #24252d, #08090c 85%)",
    "linear-gradient(to bottom, #351d23, #08090c 85%)"
  ];

  return backgrounds[number] || "#080a0e";
}

/* NEXT SCENE BUTTON */

nextButton.addEventListener("click", function () {
  if (currentScene < scenes.length - 1) {
    currentScene++;
    showScene();
  } else {
    showFirstChoice();
  }
});

/* REMOVE EXTRA BUTTONS */

function clearExtraButtons() {
  const extraButtons = controls.querySelectorAll(".choice-button");

  extraButtons.forEach(function (button) {
    button.remove();
  });
}

/* FIRST DECISION */

function showFirstChoice() {
  sceneNumber.textContent = "YOUR FIRST DECISION";
  sceneTitle.textContent = "WHAT WILL YOU DO?";
  sceneDescription.textContent =
    "You hear another sound behind the mysterious door. You must decide what to do.";
  dialogue.textContent = "Mencho Jr.: I need to find a way out.";

  nextButton.style.display = "none";
  clearExtraButtons();

  createChoiceButton("OPEN THE DOOR", function () {
    firstChoice = "door";

    sceneTitle.textContent = "THE HIDDEN RECORDING";
    sceneDescription.textContent =
      "Behind the door, Mencho Jr. discovers another recording with a warning about the house.";
    dialogue.textContent =
      "Recorder: The truth is hidden in the final room.";

    showContinueButton();
  });

  createChoiceButton("LOOK FOR AN EXIT", function () {
    firstChoice = "exit";

    sceneTitle.textContent = "THE BLOCKED EXIT";
    sceneDescription.textContent =
      "Mencho Jr. searches for another way out, but the main exit is blocked. He finds a note pointing toward the final room.";
    dialogue.textContent =
      "Mencho Jr.: There has to be another way.";

    showContinueButton();
  });
}

/* CONTINUE AFTER FIRST CHOICE */

function showContinueButton() {
  clearExtraButtons();

  createChoiceButton("CONTINUE", function () {
    showFinalChoice();
  });
}

/* FINAL DECISION */

function showFinalChoice() {
  sceneNumber.textContent = "SCENE 5";
  sceneTitle.textContent = "THE FINAL CHOICE";

  if (firstChoice === "door") {
    sceneDescription.textContent =
      "The recording reveals that the house holds a secret. Mencho Jr. reaches the final room.";
  } else {
    sceneDescription.textContent =
      "The note leads Mencho Jr. to the final room, where he discovers another mysterious recording.";
  }

  dialogue.textContent =
    "Mencho Jr.: I need to make a decision. Now.";

  clearExtraButtons();
  nextButton.style.display = "none";

  createChoiceButton("LEAVE THE HOUSE", function () {
    ending = "escape";
    showEnding();
  });

  createChoiceButton("INVESTIGATE THE ROOM", function () {
    ending = "secret";
    showEnding();
  });
}

/* CREATE CHOICE BUTTONS */

function createChoiceButton(label, action) {
  const button = document.createElement("button");

  button.textContent = label;
  button.className = "choice-button";

  button.addEventListener("click", action);

  controls.appendChild(button);
}

/* ENDINGS */

function showEnding() {
  clearExtraButtons();

  sceneNumber.textContent = "THE END";

  if (ending === "escape") {
    sceneTitle.textContent = "ENDING 1: ESCAPE";

    sceneDescription.textContent =
      "Mencho Jr. runs outside and reaches the road. The rain begins to slow. He looks back at the house one last time.";

    dialogue.textContent =
      "Mencho Jr.: I made it out... but what was that place?";
    
    scene.style.background =
      "linear-gradient(to bottom, #293744, #090b10)";
  } else {
    sceneTitle.textContent = "ENDING 2: THE SECRET";

    sceneDescription.textContent =
      "Mencho Jr. discovers the truth hidden inside the house. Suddenly, the door closes behind him. The mystery is not over.";

    dialogue.textContent =
      "Mencho Jr.: Now I understand...";

    scene.style.background =
      "linear-gradient(to bottom, #39171d, #050507)";
  }

  nextButton.style.display = "none";

  createChoiceButton("RESTART MOVIE", function () {
    currentScene = 0;
    firstChoice = "";
    ending = "";

    clearExtraButtons();

    movieScreen.classList.add("hidden");
    titleScreen.classList.remove("hidden");

    nextButton.style.display = "inline-block";
  });
}

