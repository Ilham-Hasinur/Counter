let counterValue = 0;

function updateCounter() {
  const input = document.getElementById('inputValue');
  counterValue = parseInt(input.value);
  document.getElementById('counter').innerText = counterValue;
}

function increase() {
  counterValue++;
  document.getElementById('counter').innerText = counterValue;
  document.getElementById('inputValue').value = counterValue;
}

function decrease() {
  counterValue--;
  document.getElementById('counter').innerText = counterValue;
  document.getElementById('inputValue').value = counterValue;
}

document.getElementById('counter').innerText = counterValue;