
const generateButton = document.getElementById('generate');
const lottoNumbersContainer = document.getElementById('lotto-numbers');

function generateLottoNumbers() {
    lottoNumbersContainer.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }
        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
        const gameDiv = document.createElement('div');
        gameDiv.classList.add('lotto-game');
        sortedNumbers.forEach(number => {
            const numberSpan = document.createElement('span');
            numberSpan.classList.add('lotto-number');
            numberSpan.textContent = number;
            gameDiv.appendChild(numberSpan);
        });
        lottoNumbersContainer.appendChild(gameDiv);
    }
}

generateButton.addEventListener('click', generateLottoNumbers);

// Generate initial numbers on page load
generateLottoNumbers();
