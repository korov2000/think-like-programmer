// podešenja da bi kod mogao raditi u html-u umjesto u console
const input = document.querySelector("#input");
const runButton = document.querySelector("button");
const output = document.querySelector("#output");

runButton.addEventListener("click", handleInput);

function handleInput() {
	const inputValue = input.value;

	output.textContent = convertToInt(inputValue);
}

// prvi problem: pretvori char u integer
function convertToInt (charGroup) {
	let finalNumber = 0;

	while (charGroup.length > 0) {
		let number = Number(charGroup[0]);

		if (charGroup.length > 0) {
			finalNumber = finalNumber * 10 + number;
		} 

		charGroup = charGroup.slice(1);
	}

	return finalNumber;
}

// drugi problem: pronađi broj do zareza

// treći problem: pretvori broj u character

// četvrti problem: pretvori broj u znak

// peti problem: mijenjaj mod programa