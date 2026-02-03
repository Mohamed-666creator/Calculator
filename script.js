const calculatorContainer = document.getElementById('calculator_container');
const displayArea = document.getElementById('display_area');

calculatorContainer.addEventListener('click', (e) => {
    if (e.target.nodeName === 'BUTTON') {
        const value = e.target.textContent;

        switch (value) {
            case 'C':
                clearDisplay();
                break;

            case 'DEL':
                deleteOne();
                break;

            case '=':
                calculate();
                break;

            default:
                addValue(value);
        }
    }
});

function clearDisplay() {
    displayArea.textContent = '';
}

function addValue(value) {
    displayArea.textContent += value;
}

function deleteOne() {
    displayArea.textContent =
        displayArea.textContent.slice(0, -1);
}

function calculate() {
    try {
        displayArea.textContent =
            math.evaluate(displayArea.textContent);
    } catch {
        displayArea.textContent = 'Error';
    }
}
