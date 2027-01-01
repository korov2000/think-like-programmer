// podešenja da bi kod mogao raditi u html-u umjesto u console
const input = document.querySelector("#input");
const runButton = document.querySelector("button");
const output = document.querySelector("#output");

runButton.addEventListener("click", handleInput);

function handleInput() {
	output.textContent = "";
	const inputValue = input.value;

	// ovdje se dodaje kod
	output.textContent = drawHash();

}
// kraj podešenja

// ovdje se dodaje kod
function drawHash() {
	let string = "";

	for (let j = 0; j < 8; j += 2) {
		for (let i = 0; i < 8 - j; i++) {
			string += "#"; 
		}

		string += "\n ";

		let k = j
		while (k > 0) {
			string += " ";
			k -= 2;
		}
	}
	return string;
}