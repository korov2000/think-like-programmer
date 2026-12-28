// podešenja da bi kod mogao raditi u html-u umjesto u console
const input = document.querySelector("#input");
const runButton = document.querySelector("button");
const output = document.querySelector("#output");

runButton.addEventListener("click", handleInput);

function handleInput() {
	output.textContent = "";
	const inputValue = input.value;

	//output.textContent = convertToInt(inputValue);
	findNumbers(inputValue);
}

// prvi problem: pretvori char u integer
function convertToInt (charGroup) {
	let finalNumber = 0;

	while (charGroup.length > 0) {
		let number = Number(charGroup[0]);
		finalNumber = finalNumber * 10 + number;
		charGroup = charGroup.slice(1);
	}

	return finalNumber;
}

// drugi problem: pronađi broj do zareza
function findNumbers(message) {
	let charGroup = "";

	for (let i = 0; i <= message.length; i++) {

		if (message[i] !== "," && message[i] !== undefined) {
			charGroup += message[i];
		} else {
			let number = convertToInt(charGroup);
			let letter = convertToChar(number, "sign");

			output.textContent += letter;

			// charGroup treba prazniti nakon svake obrade 
			charGroup = "";
		}
	}
}

// treći problem: pretvori broj u character
// četvrti problem: pretvori broj u znak
function convertToChar(number, mod) {
	// da bi ovo mogli napraviti u JavaScript-u treba mi array character-a
	const uppercaseLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
	const lowercaseLetters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
	const signs = ["!", "?", ",", ".", " ", ";", "\"", "'"];
	let char = "";

	if (mod === "uppercase") {
		char = uppercaseLetters[number % 27 - 1];
	} else if (mod === "lowercase") {
		char = lowercaseLetters[number % 27 - 1];
	} else if (mod === "sign") {
		char = signs[number % 9 - 1];
	}

	return char;
}

// peti problem: mijenjaj mod programa