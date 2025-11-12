const display = document.getElementById('display');
let current = '0';
let previous = null;
let operator = null;
let shouldReset = false;

function updateDisplay(){
  display.textContent = current;
}

function appendNumber(num){
  if(shouldReset){
    current = '0';
    shouldReset = false;
  }
  if(num === '.' && current.includes('.')) return;
  if(current === '0' && num !== '.') current = num;
  else current = current + num;
}

function chooseOperator(op){
  if(operator !== null){
    compute();
  }
  previous = current;
  operator = op;
  current = '0';
}

function compute(){
  if(operator === null || previous === null) return;
  const prev = parseFloat(previous);
  const curr = parseFloat(current);
  if(isNaN(prev) || isNaN(curr)) return;
  let result = 0;
  switch(operator){
    case '+': result = prev + curr; break;
    case '-': result = prev - curr; break;
    case '*': result = prev * curr; break;
    case '/':
      if(curr === 0){
        alert('Cannot divide by zero');
        clearAll();
        updateDisplay();
        return;
      }
      result = prev / curr; break;
    default: return;
  }
  current = String(parseFloat(result.toFixed(12)));
  operator = null;
  previous = null;
  shouldReset = true;
}

function clearAll(){
  current = '0';
  previous = null;
  operator = null;
  shouldReset = false;
}

function backspace(){
  if(shouldReset){
    current = '0';
    shouldReset = false;
    return;
  }
  if(current.length === 1) current = '0';
  else current = current.slice(0,-1);
}

const buttons = document.querySelector('.buttons');
buttons.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if(!btn) return;
  if(btn.dataset.number !== undefined){
    appendNumber(btn.dataset.number);
    updateDisplay();
    return;
  }
  if(btn.dataset.operator !== undefined){
    chooseOperator(btn.dataset.operator);
    updateDisplay();
    return;
  }
  if(btn.dataset.action === 'clear'){
    clearAll();
    updateDisplay();
    return;
  }
  if(btn.dataset.action === 'back'){
    backspace();
    updateDisplay();
    return;
  }
  if(btn.dataset.action === 'equals'){
    compute();
    updateDisplay();
    return;
  }
});

window.addEventListener('keydown', (e) => {
  if((e.key >= '0' && e.key <= '9') || e.key === '.'){
    appendNumber(e.key);
    updateDisplay();
    return;
  }
  if(['+','-','*','/'].includes(e.key)){
    chooseOperator(e.key);
    updateDisplay();
    return;
  }
  if(e.key === 'Enter'){
    compute();
    updateDisplay();
    return;
  }
  if(e.key === 'Backspace'){
    backspace();
    updateDisplay();
    return;
  }
  if(e.key === 'Escape'){
    clearAll();
    updateDisplay();
    return;
  }
});

updateDisplay();