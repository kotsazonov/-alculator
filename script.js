document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("display");

    let expression = "";

    document.querySelectorAll(".knopka").forEach(btn => {
        btn.addEventListener("click", () => {
            const value = btn.textContent;

            if (!isNaN(value)) {
                addToExpression(value);
            } else if (["+", "-", "*", "/", "%", "(", ")"].includes(value)) {
                addOperator(value);
            } else if (value === "=") {
                calculate();
            }
        });
    });

    function addToExpression(value) {
        expression += value;
        display.textContent = expression;
    }

    function addOperator(op) {
        if (expression === "") return;

        const lastChar = expression.slice(-1);
        if (["+","-","*","/","%"].includes(lastChar)) return;

        expression += op;
        display.textContent = expression;
    }

    function calculate() {
        try {
            const result = Function(`"use strict"; return (${expression})`)();
            display.textContent = expression + "=" + result;
            expression = result.toString();
        } catch {
            display.textContent = "Ошибка";
            expression = "";
        }
    }
});
