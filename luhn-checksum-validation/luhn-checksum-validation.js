let number = prompt("Enter a number:");

if (!Number(number)) {
	// ako input nije broj javi
	console.log("Not a number");
} else {
	// ako je input broj napravu luhn provjeru
	//console.log(number);
	/*
	number = 1762483
	sačuvaj zadnji broj u nizu; checkNumber = 3
	izbriši ga iz number varijable number = 176248
	ponavljaj do kraja brojeva:
		kreni od kraja uzmi neparni broj i pomnoži ga sa 2
			-> ako je veći od devet zbroji znamenke 8 * 2 = 16 > 9: 1 + 6 = 7
			-> ako nije veći nemoj ga zbrajati
		-> sačuvaj rezultat
		uzmi parni broj i zbroji ga sa rezultatom 7 + 4 = 11
	zbroji rezultat sa checkNumber
	ako je checkNumber djeljiv sa 10 provjera je uspješna
	*/
	
	let checkNumber = number[number.length - 1];
	//console.log(checkNumber);
	let sum = 0;
	number = number.slice(0, -1);
	
	for (i = number.length - 1; i > 0; i--) {
		let multiply = 0;


		// potrebno je pretvoriti sum u broj, da ne bude string
		if (!(i % 2)) {
			sum += number[i];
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
