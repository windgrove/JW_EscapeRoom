console.log("js file linked");

let boat_counter = 0;
let boatSpeed = 7;
let gameOver = false;
let escaped = false;
let allItemsCollected = false;

const boat = document.getElementById("jw_boat");
const spino = document.getElementById("spinosaurus");
const gameText = document.getElementById("gameText");
const boatSpeechBubble = document.getElementById("boatSpeechBubble");

const gameOverScreen = document.getElementById("gameOverScreen");
const deathSound = document.getElementById("deathSound");

const escapeScreen = document.getElementById("escapeScreen");
const escapeVideo = document.getElementById("escapeVideo");
// CRATE MODAL VARIABLES
let cornerInspected = false;

const rightCornerButton = document.getElementById("rightCornerButton");
const cornerModal = document.getElementById("cornerModal");

// Lock the boat until all five items are collected
boat.classList.add("boat-locked");

// INVENTORY SYSTEM
const collectedItems = new Set();

// REQUIRED ITEM COLLECTION ORDER
const requiredOrder = ["flashlight", "gasTank", "motor", "flare", "propeller"];

let currentItemIndex = 0;

const itemSounds = {
  flashlight: "flashlightSound",
  motor: "motorSound",
  gasTank: "gasTankSound",
  propeller: "propellerSound",
  flare: "flareSound",
};
function collectItem(itemName) {
  if (gameOver || escaped) return;

  // Prevent collecting the same item twice
  if (collectedItems.has(itemName)) return;

  // CHECK THE REQUIRED ORDER
  if (itemName !== requiredOrder[currentItemIndex]) {
    showText("WRONG PART! TRY AGAIN!");
    return;
  }

  // Play item sound
  const sound = document.getElementById(itemSounds[itemName]);

  if (sound) {
    sound.currentTime = 0;
    sound.play().catch((error) => console.log(error));
  }

  // Record collected item
  collectedItems.add(itemName);
  currentItemIndex++;

  // Fade collected item
  document.querySelectorAll(".inventory-item").forEach((img) => {
    if (img.getAttribute("onclick").includes(itemName)) {
      img.classList.add("item-collected");
    }
  });

  // Shake boat
  boat.classList.remove("boat-shake");
  void boat.offsetWidth;
  boat.classList.add("boat-shake");

  setTimeout(() => {
    boat.classList.remove("boat-shake");
  }, 450);

  // Check how many items have been collected
  if (currentItemIndex === requiredOrder.length) {
    allItemsCollected = true;

    // Hide the speech bubble
    boatSpeechBubble.style.display = "none";

    boat.classList.remove("boat-locked");

    showText("ALL 5 ITEMS ASSEMBLED! LETS GET OUT OF HERE!!");
  } else {
    // Update the text after every correct item
    showText("BOAT ASSEMBLED: " + currentItemIndex + "/5");
  }
}
// DISPLAY TEXT
let gameTextTimeout;
// DISPLAY TEXT
function showText(message) {
  if (gameOver || escaped) return;

  // Cancel any previous pending text update
  clearTimeout(gameTextTimeout);

  gameText.style.opacity = 0;

  gameTextTimeout = setTimeout(() => {
    if (gameOver || escaped) return;

    gameText.textContent = message;
    gameText.style.opacity = 1;
  }, 250);
}

// GAME OVER
function showGameOver() {
  if (gameOver || escaped) return;

  gameOver = true;

  gameText.style.display = "none";
  gameOverScreen.style.display = "flex";

  deathSound.currentTime = 0;
  deathSound.play().catch((error) => console.log(error));
}

// CHECK FOR COLLISIONS
function checkCollision() {
  if (gameOver || escaped) return;

  if (!spino.classList.contains("spino-move")) {
    requestAnimationFrame(checkCollision);
    return;
  }

  const boatRect = boat.getBoundingClientRect();
  const spinoRect = spino.getBoundingClientRect();

  const touching =
    boatRect.left < spinoRect.right &&
    boatRect.right > spinoRect.left &&
    boatRect.top < spinoRect.bottom &&
    boatRect.bottom > spinoRect.top;

  if (touching) {
    console.log("SPINOSAURUS CAUGHT THE BOAT!");
    showGameOver();
    return;
  }

  requestAnimationFrame(checkCollision);
}
// VICTORY SCREEN
function showEscape() {
  if (gameOver || escaped) return;

  escaped = true;

  gameText.style.display = "none";
  escapeScreen.style.display = "flex";

  escapeVideo.src =
    "https://www.youtube-nocookie.com/embed/ArAeSg0tNI8?autoplay=1&mute=0&controls=0&rel=0&playsinline=1&cc_load_policy=0&iv_load_policy=3";
}
// Listen for the boat finishing its movement.
// This listener only needs to be created once.
boat.addEventListener("animationend", function (event) {
  if (event.animationName === "boatLeft") {
    showEscape();
  }
});
// OPEN CRATE MODAL
function openCornerModal() {
  if (gameOver || escaped || cornerInspected) return;

  rightCornerButton.style.display = "none";
  cornerModal.style.display = "flex";
}

// CLOSE CRATE MODAL
function closeCornerModal() {
  cornerModal.style.display = "none";

  // Player has now inspected the crate
  cornerInspected = true;

  // Tell the player to click the boat
  showText("LET'S GO!");
}
// GO FASTER BUTTON
function goFaster() {
  if (gameOver || escaped) return;
  if (boat_counter < 10) return;

  boatSpeed = Math.max(1, boatSpeed - 0.5);

  boat.style.animationDuration = boatSpeed + "s";

  console.log("Boat speed:", boatSpeed);
}
// BOAT CLICK FUNCTION
function boat1() {
  if (gameOver || escaped) return;

  if (!allItemsCollected) {
    showText("SEEMS LIKE THR BOAT NEEDS ASSEMBLING...");
    return;
  }

  // Prevent clicking the boat while the modal is open
  if (cornerModal.style.display === "flex") return;

  // FIRST CLICK: Show the right-corner message
  if (boat_counter === 0) {
    boat_counter = 1;

    showText("WHATS THAT IN THE RIGHT CORNER!!!");

    // Make the crate clickable
    rightCornerButton.style.display = "block";

    return;
  }

  // Require the player to inspect the crate first
  if (!cornerInspected) {
    showText("CHECK THE RIGHT CORNER FIRST!");
    return;
  }

  // Count the next boat clicks
  boat_counter++;

  console.log("Boat clicks:", boat_counter);

  // SECOND CLICK: Spinosaurus appears
  if (boat_counter === 2) {
    const spinoSound = document.getElementById("spinoSound");

    spinoSound.currentTime = 0;
    spinoSound.play().catch((error) => console.log(error));

    spino.classList.add("spino-move");

    showText("KEEP CLICKING THE BOAT!!!");

    // Start collision detection
    requestAnimationFrame(checkCollision);
  }

  // SEVENTH CLICK
  if (boat_counter === 7) {
    showText("CLICK CLICK CLICK!!!");
  }

  // TENTH CLICK: Boat starts moving
  if (boat_counter === 10) {
    showText("GO GO GO!!!");

    boat.classList.add("boat-move");
    boat.style.animationDuration = boatSpeed + "s";
  }

  // EVERY CLICK AFTER THE TENTH CLICK MAKES THE BOAT FASTER
  if (boat_counter > 10) {
    boatSpeed = Math.max(1, boatSpeed - 0.5);

    boat.style.animationDuration = boatSpeed + "s";

    console.log("Boat is getting faster:", boatSpeed);
  }

  // THIRTEENTH CLICK
  if (boat_counter === 13) {
    showText("VROOOOM");
  }
}
