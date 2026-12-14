let triangle = "";

for (let j = 1; j <= 4; j++) {
	for (let i = 0; i < j; i++) {
		triangle += "#";
	}
	triangle += "\n";
}

for (let j = 3; j > 0; j--) {
	for (let i = 0; i < j; i++) {
		triangle += "#";
	}
	triangle += "\n";
}

console.log(triangle);

// još jedno riješene kao što je upisano u knjizi
let triangle2 = "";

for (let j = 1; j <= 8; j++) {
	for (let i = 1; i <= 4 - (Math.abs(4 - j)); i++) {
		triangle2 += "#";
	}
	triangle2 += "\n";
}

console.log(triangle2);