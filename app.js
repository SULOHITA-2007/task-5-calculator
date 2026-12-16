function add(x, y) {
  return x + y;
}

function subtract(x, y) {
  return x - y;
}

function multiply(x, y) {
  return x * y;
}

function divide(x, y) {
  return x / y;
}

const output = document.getElementById('result');

function showMessage(text, isError = false) {
  output.textContent = text;
  output.classList.remove('error', 'success');
  output.classList.add(isError ? 'error' : 'success');
}

document.getElementById('operations').onclick = (e) => {
  const op = e.target.dataset.op;
  if (!op) return;

  const rawA = document.getElementById('a').value.trim();
  const rawB = document.getElementById('b').value.trim();

  if (rawA === '' || rawB === '') {
    showMessage('Please enter both numbers.', true);
    return;
  }

  const numA = Number(rawA);
  const numB = Number(rawB);

  if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
    showMessage('Please enter valid finite numbers.', true);
    return;
  }

  switch (op) {
    case '+':
      showMessage(`Result: ${add(numA, numB)}`);
      break;
    case '-':
      showMessage(`Result: ${subtract(numA, numB)}`);
      break;
    case '*':
      showMessage(`Result: ${multiply(numA, numB)}`);
      break;
    case '/':
      if (numB === 0) {
        showMessage('Cannot divide by zero.', true);
        return;
      }
      showMessage(`Result: ${divide(numA, numB)}`);
      break;
    default:
      showMessage('Unsupported operation.', true);
  }
};

document.getElementById('clear-btn').onclick = () => {
  document.getElementById('a').value = '';
  document.getElementById('b').value = '';
  output.textContent = 'Result will appear here';
  output.classList.remove('error', 'success');
};
