let display = document.getElementById("display");
let ans = 0;

// Load saved value on refresh
window.onload = function () {
  let saved = localStorage.getItem("calcValue");
  if (saved) {
    display.value = saved;
  }
};

 
// Add value
function appendValue(value) {
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
  localStorage.setItem("calcValue", display.value);
}

// Calculate result
function calculate() {
  try {
    ans = eval(display.value);
    display.value = ans;
    localStorage.setItem("calcValue", display.value);
  } catch {
    display.value = "Error";
  }
}

// Clear display
function clearDisplay() {
  display.value = "";
  localStorage.removeItem("calcValue");
}

// Turn ON
function turnOn() {
  display.value = "0";
  localStorage.setItem("calcValue", display.value);
}

// Backspace
function backspace() {
  display.value = display.value.slice(0, -1);
  localStorage.setItem("calcValue", display.value);
}
 document.addEventListener("keydown", function (event) {
    let key = event.key;

    if (!isNaN(key) || ["+", "-","*", "/", "."].includes(key)) {
        appendValue (key);
    }
    else if (key === "Enter") {
        calculate();
    
    }
    else if (key === "Backspace") {
        backspace();
    }
    else if (key ==="Delete"){
        clearDisplay();
    }
 }) ;



   
   