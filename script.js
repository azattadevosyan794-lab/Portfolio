const display = document.getElementById("display");
const buttons = document.querySelectorAll(".calculator__button[data-value]");

for (const button of buttons) {
  button.addEventListener("click", function () {
    if (justcalculated) {
      display.textContent = "0";
      justcalculated = false;
    }
    if (display.textContent === "0") {
      display.textContent = button.dataset.value;
    } else {
      display.textContent += button.dataset.value;
    }
  });
}

const ecualbutton = document.getElementById("equal-button");
ecualbutton.addEventListener("click", function () {
  const expression = display.textContent;
  const result = calculate(expression);
  display.textContent = result;
  justcalculated = true;
});

function calculate(expression) {
  const tokens = [];
  let currentNumber = "";

  for (const char of expression) {
    if ((char >= "0" && char <= "9") || char === ".") {
      currentNumber += char;
    } else if (char === "+" || char === "-" || char === "*" || char === "/") {
      tokens.push(parseFloat(currentNumber));
      tokens.push(char);
      currentNumber = "";
    }
  }
  tokens.push(parseFloat(currentNumber));

  const result1 = [];

  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] === "*" || tokens[i] === "/") {
      const left = result1.pop();
      const right = tokens[i + 1];
      if (tokens[i] === "*") {
        result1.push(left * right);
      } else {
        if (right === 0) {
          return "на ноль делить нельзя";
        }
        result1.push(left / right);
      }
      i++;
    } else {
      result1.push(tokens[i]);
    }
  }

  let result = result1[0];

  for (let i = 1; i < result1.length; i += 2) {
    const operator = result1[i];
    const next = result1[i + 1];
    if (operator === "+") {
      result += next;
    } else {
      result -= next;
    }
  }

  return result;
}

const clearButton = document.getElementById("clear");
clearButton.addEventListener("click", function () {
  display.textContent = "0";
});
let justcalculated = false;

const cells = document.querySelectorAll(".tic-tac-toe__cell");
let currentPlayer = "x";
let isComputerTurn = false;

function checkWin(board, player) {
  const win__combinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  return win__combinations.some(pattern => {
    return pattern.every(index => board[index] === player);
  });
}

for (const cell of cells) {
  cell.addEventListener("click", function () {
    if (isComputerTurn) return;
    if (cell.textContent !== "") {
      return;
    }
    cell.textContent = currentPlayer;

    const board = Array.from(cells, cell => cell.textContent);
    if (checkWin(board, currentPlayer)) {
      alert(`win player ${currentPlayer}`);
      for (const cell of cells) {
        cell.textContent = "";
      }
      currentPlayer = "x";
      return;
    }

    let isDraw = true;
    for (const cell of cells) {
      if (cell.textContent === "") {
        isDraw = false;
      }
    }
    if (isDraw) {
      alert("ничья");
      for (const cell of cells) {
        cell.textContent = "";
      }
      currentPlayer = "x";
      return;
    }

    currentPlayer = "o";
    isComputerTurn = true;

    setTimeout(function () {
      const emptyindexes = [];
      for (let i = 0; i < cells.length; i++) {
        if (cells[i].textContent === "") {
          emptyindexes.push(i);
        }
      }

      const randomindex = emptyindexes[Math.floor(Math.random() * emptyindexes.length)];
      cells[randomindex].textContent = currentPlayer;

      const board2 = Array.from(cells, cell => cell.textContent);
      if (checkWin(board2, currentPlayer)) {
        alert(`win player ${currentPlayer}`);
        for (const cell of cells) {
          cell.textContent = "";
        }
        currentPlayer = "x";
        isComputerTurn = false;
        return;
      }

      let isDraw2 = true;
      for (const cell of cells) {
        if (cell.textContent === "") {
          isDraw2 = false;
        }
      }
      if (isDraw2) {
        alert("ничья");
        for (const cell of cells) {
          cell.textContent = "";
        }
        currentPlayer = "x";
        isComputerTurn = false;
        return;
      }

      currentPlayer = "x";
      isComputerTurn = false;
    }, 500);
  });
}
// ===============header=================
const headerButtons = document.querySelectorAll(".header__button");
const sections = document.querySelectorAll("main section");

for (const button of headerButtons) {
  button.addEventListener("click", function () {
    for (const section of sections) {
      section.classList.add("hidden");
    }
    const target = document.querySelector("." + button.dataset.section);
    target.classList.remove("hidden");
  });
}
//============tabs=============
const tabButtons = document.querySelectorAll(".tabs__button");
const detailsBlocks = document.querySelectorAll(".details__block");

for (const button of tabButtons) {
  button.addEventListener("click", function () {
    for (const block of detailsBlocks) {
      block.classList.add("hidden");
    }
    for (const tab of tabButtons) {
      tab.classList.remove("tabs__button--active");
    }

    const target = button.dataset.tab;
    const activeBlock = document.querySelector(`[data-content="${target}"]`);
    activeBlock.classList.remove("hidden");
    button.classList.add("tabs__button--active");
  });
}
// ============theme=============
function updateTheme() {
    const ticTacToeSection = document.querySelector(".tic-tac-toe");
    const calculatorSection = document.querySelector(".calculator");
    const detailsSection = document.querySelector(".project-details");
    const ticTacToeDetails = document.querySelector('[data-content="tic-tac-toe__details"]');

    const isGameOpen = !ticTacToeSection.classList.contains("hidden");
    const isCalculatorOpen = !calculatorSection.classList.contains("hidden");
    const isDetailsOpen = !detailsSection.classList.contains("hidden") && !ticTacToeDetails.classList.contains("hidden");

    document.body.classList.toggle("theme-chalk", isGameOpen || isDetailsOpen);
    document.body.classList.toggle("theme-retro", isCalculatorOpen);
}
for (const button of headerButtons) {
button.addEventListener("click", updateTheme);
}

for (const button of tabButtons) {
button.addEventListener("click", updateTheme);
}