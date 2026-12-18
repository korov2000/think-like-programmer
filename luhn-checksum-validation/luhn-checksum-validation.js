/* moje rješenje **************************************************************/
let number = prompt("Enter a number:");

if (!Number(number)) {
	// ako input nije broj javi
	console.log("Not a number");
} else {
	// ako je input broj napravu luhn provjeru
	let checkNumber = Number(number[number.length - 1]);
	let sum = 0;
	number = number.slice(0, -1);
	
	for (i = number.length - 1; i >= 0; i--) {
		let multiply = 0;
		
		if (!(i % 2)) {
			sum += Number(number[i]);
		} else {
			multiply = number[i] * 2;

			if (multiply > 9) {
				multiply -= 9;
			}

			sum += multiply;
		}
	}

	sum += checkNumber;

	if (!(sum % 10)) {
		console.log("Number is valid.");
	} else {
		console.log("Number is not valid!");
	}
}


/* rješenje iz knjige *************************************************/

// solution for calculating double digits
function doubleDigitValue (digit) {
	doubleDigit = digit * 2;
	let sum;
	
	if (doubleDigit > 10) {
		sum = 1 + doubleDigit % 10;
	} else {
		sum = doubleDigit;
	}

	return sum;
}