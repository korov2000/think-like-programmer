let hash = ""

for (let j = 5; j > 0; j--) {
	for (let i = 0; i < j; i++) {
		hash += "#";
	}

	hash += "\n";
}

console.log(hash);