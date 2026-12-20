const input = document.querySelector("#input");
const runButton = document.querySelector("button");
const output = document.querySelector("#output");

runButton.addEventListener("click", handleInput);

function handleInput() {
	const inputValue = input.value;
	output.textContent = inputValue;
}
