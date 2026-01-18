const display = document.querySelector(".display input");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

/* Convert UI symbols to JS operators */
function formatExpression(exp) {
  return exp
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/(\d+(\.\d+)?)%/g, "($1/100)");
}

/* DELETE logic */
function handleDelete() {
  expression = expression.slice(0, -1);
  display.value = expression;
}

/* BUTTON CLICKS */
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.innerText;

    if (value === "AC") {
      expression = "";
      display.value = "";
      return;
    }

    if (value === "DEL") {
      handleDelete();
      return;
    }

    if (value === "=") {
      try {
        const result = eval(formatExpression(expression));
        expression = result.toString();
        display.value = expression;
      } catch {
        display.value = "Error";
        expression = "";
      }
      return;
    }

    expression += value;
    display.value = expression;
  });
});

/* KEYBOARD SUPPORT */
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if ("0123456789.".includes(key)) {
    expression += key;
  }

  if (key === "*") {
    expression += "×";
  }

  if (key === "/") {
    expression += "÷";
  }

  if (key === "-") {
    expression += "−";
  }

  if (key === "+") {
    expression += "+";
  }

  if (key === "%") {
    expression += "%";
  }

  if (key === "Enter") {
    try {
      const result = eval(formatExpression(expression));
      expression = result.toString();
      display.value = expression;
    } catch {
      display.value = "Error";
      expression = "";
    }
    return;
  }

  if (key === "Backspace") {
    handleDelete();
    return;
  }

  if (key === "Escape") {
    expression = "";
  }

  display.value = expression;
});
