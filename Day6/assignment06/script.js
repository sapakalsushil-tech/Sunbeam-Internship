let counter = 0;
let incrementCount = 0;
let decrementCount = 0;
let resetCount = 0;
function updateCounter() {

    let display = document.getElementById("count");

    display.innerHTML = counter;

    if (counter > 0) {
        display.style.color = "green";
    }
    else if (counter < 0) {
        display.style.color = "red";
    }
    else {
        display.style.color = "black";
    }


document.getElementById("positive").innerHTML = incrementCount > 0 ? incrementCount : 0;
document.getElementById("negative").innerHTML = decrementCount > 0 ? decrementCount : 0;
document.getElementById("zero").innerHTML = resetCount > 0 ? resetCount : 0;
}
function increment() {
    incrementCount++;
    counter++;
    updateCounter();
}

function decrement() {
    decrementCount++;
    counter--;
    updateCounter();
}

function reset() {

    counter = 0;
    resetCount++;
    updateCounter();
}