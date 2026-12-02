

const num1Input = prompt("Введите первое число:");
const operator = prompt("Введите операцию (+, -, *, /):");
const num2Input = prompt("Введите второе число:");

const num1 = Number(num1Input);
const num2 = Number(num2Input);

if (
  num1Input === null ||
  num2Input === null ||
  num1Input.trim() === "" ||
  num2Input.trim() === "" ||
  Number.isNaN(num1) ||
  Number.isNaN(num2)
) {
  alert("Ошибка: введите корректные числа.");
} else if (operator === "+") {
  alert(`Результат: ${num1 + num2}`);
} else if (operator === "-") {
  alert(`Результат: ${num1 - num2}`);
} else if (operator === "*") {
  alert(`Результат: ${num1 * num2}`);
} else if (operator === "/") {
  if (num2 === 0) {
    alert("Ошибка: деление на ноль невозможно.");
  } else {
    alert(`Результат: ${num1 / num2}`);
  }
} else {
  alert("Ошибка: неизвестная операция. Используйте +, -, * или /.");
}

