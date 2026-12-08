var n1 = document.getElementById("num1");
var n2 = document.getElementById("num2");
var n3 = document.getElementById("num3");
var n4 = document.getElementById("num4");
var n5 = document.getElementById("num5");
var n6 = document.getElementById("num6");
var n7 = document.getElementById("num7");
var n8 = document.getElementById("num8");
var n9 = document.getElementById("num9");
var n0 = document.getElementById("num0");

var correctAccessCode = false;
var input1;
var input2;
var input3;
var input4;
var input5;

// incorrect code numbers
function numClick1() {
  n1.classList.add("opaque", "red");
}

// correct code numbers
function numClick2() {
  n2.classList.add("opaque", "green");
}
function numClick3() {
  n3.classList.add("opaque", "green");
}
function numClick4() {
  n4.classList.add("opaque", "green");
}

// open the paper to provide a hint
function paper() {
  document.getElementById("").src = "images/openPaper.PNG";
}

// check if the user pressed the code correctly
function checkCode() {
  console.log(
    "Current Passcode: " + input1 + input2 + input3 + input4 + input5
  );
}

// change the image of the door
function leaveRoom() {
  document.getElementById("red-button").classList.add("opaque");
  document.getElementById("red-button").classList.add("clicked");
}

// the code below will print "The 'green" class is on the element" IF it contains the "green" class
// if (document.getElementById("your-id-here").classList.contains("green")) {
//   console.log("The 'green' class is on the element!");
// }
