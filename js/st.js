let randomNumber = Math.floor(Math.random() * 10) + 1;
    function checkGuess() {

    let guess = document.getElementById("guess").value;
    let message = document.getElementById("message");

    if (guess == randomNumber) {
        message.innerHTML = "Correct!";
    }
    else if (guess < randomNumber) {
        message.innerHTML = "Too low";
    }
    else {
        message.innerHTML = "Too high";
    }
}