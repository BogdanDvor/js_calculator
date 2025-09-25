let CurrentNumber = '0';
let LastNumber = 0;
let CurrentOperation = '';
let screen = document.getElementById("screen");
let buttons = document.getElementById("container");
let last = document.getElementById("last-number");
let operator = document.getElementById("operator");

for (let i = 0; i < 10; i++) {
    if (i % 3 == 0) {
        buttons.appendChild(document.createElement("br"));
    }
    console.log(i);
    
    let button = document.createElement("button");
    button.onclick = onNumberButtonClick;
    button.textContent = i;
    button.classList.add("each-button");
    buttons.appendChild(button);
}

let buttonC = document.createElement("button");
buttonC.onclick = onCButtonClick;
buttonC.textContent = "C";
buttonC.classList.add("c-button");
buttons.appendChild(buttonC);

let buttonClear = document.createElement("button");
buttonClear.onclick = onClearButtonClick;
buttonClear.textContent = "<";
buttonClear.classList.add("each-button");
buttons.appendChild(buttonClear);

buttons.appendChild(document.createElement("br"));
buttons.appendChild(document.createElement("br"));

let buttonPlus = document.createElement("button");
buttonPlus.onclick = onOperationButtonClick;
buttonPlus.textContent = "+";
buttonPlus.classList.add("each-button");
buttons.appendChild(buttonPlus);

let buttonMinus = document.createElement("button");
buttonMinus.onclick = onOperationButtonClick;
buttonMinus.textContent = "-";
buttonMinus.classList.add("each-button");
buttons.appendChild(buttonMinus);

let buttonMultiply = document.createElement("button");
buttonMultiply.onclick = onOperationButtonClick;
buttonMultiply.textContent = "*";
buttonMultiply.classList.add("each-button");
buttons.appendChild(buttonMultiply);

let buttonDivide = document.createElement("button");
buttonDivide.onclick = onOperationButtonClick;
buttonDivide.textContent = "/";
buttonDivide.classList.add("each-button");
buttons.appendChild(buttonDivide);

let buttonEquals = document.createElement("button");
buttonEquals.onclick = onEqualsButtonClick;
buttonEquals.textContent = "=";
buttonEquals.classList.add("each-button");
buttons.appendChild(buttonEquals);

const reloadScreen = update => screen.textContent = update;

function onNumberButtonClick() {
    if (CurrentNumber == '0') {
        reloadScreen('');
        CurrentNumber = '';
    }
    if (this.textContent == '0' && CurrentNumber == '') {
        reloadScreen('0')
        CurrentNumber = '0';
    } else {
        CurrentNumber += this.textContent;
        reloadScreen(CurrentNumber);
    }   
}

function onEqualsButtonClick() {
    switch (CurrentOperation) {
        case '+':
            LastNumber == 0 ? LastNumber = parseInt(CurrentNumber) : LastNumber += parseInt(CurrentNumber);
            break;
        case '-':
            LastNumber == 0 ? LastNumber = parseInt(CurrentNumber) : LastNumber -= parseInt(CurrentNumber);            
            break;
        case '*':
            LastNumber == 0 ? LastNumber = parseInt(CurrentNumber) : LastNumber *= parseInt(CurrentNumber);
            break;
        case '/':
            if (CurrentNumber == '0') {
                console.log("DIVISION BY ZERO!");
            } else {
                LastNumber == 0 ? LastNumber = parseInt(CurrentNumber) : LastNumber /= parseInt(CurrentNumber);
            }
            break;

    }
    CurrentNumber = '0';
    reloadScreen(CurrentNumber);
    last.textContent = LastNumber;
}

function onOperationButtonClick() {
    if (LastNumber == 0) {
        LastNumber = parseInt(CurrentNumber);
        last.textContent = LastNumber;
        CurrentNumber = '0';
        reloadScreen(CurrentNumber);
    }
    if (this.textContent == CurrentOperation) {
        onEqualsButtonClick();
    } else {
        CurrentOperation = this.textContent;
        operator.textContent = CurrentOperation;
    }
}

function onCButtonClick() {
    LastNumber = 0;
    last.textContent = '0';
    CurrentNumber = '0';
    reloadScreen(CurrentNumber);
    CurrentOperation = '?';
    operator.textContent = CurrentOperation;
}

function onClearButtonClick() {
    if (CurrentNumber.length < 2) {
        CurrentNumber = '0';
        reloadScreen(CurrentNumber);
    } else {
        CurrentNumber = CurrentNumber.slice(0, CurrentNumber.length - 1);
        reloadScreen(CurrentNumber);
    }
}