let number = prompt("Enter a number:");

if (!Number(number)) {
	// ako input nije broj javi
	console.log("Not a number");
} else {
	// ako je input broj napravu luhn provjeru
	console.log(number);
}
