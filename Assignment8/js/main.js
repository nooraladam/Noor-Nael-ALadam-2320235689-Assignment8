const display = document.getElementById('display');

function append(value) {
    if (display.innerText === '0') display.innerText = value;
    else display.innerText += value;
}

function clearDisplay() { display.innerText = '0'; }

function deleteLast() {
    display.innerText = display.innerText.slice(0, -1) || '0';
}

function calculate() {
    try {
        // استبدال الرموز لتعمل دالة eval البرمجية
        let result = display.innerText.replace('×', '*').replace('÷', '/');
        display.innerText = eval(result);
    } catch {
        display.innerText = 'Error';
    }
}