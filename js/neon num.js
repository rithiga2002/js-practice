function isNeonNumber(num) {
    let square = num * num;
    let sum = 0;
    while (square > 0) {
        let digit = square % 10;
        sum = sum + digit;
        square = (square - digit) / 10;
    }

    if (sum === num) {
        console.log("Neon Number");
    } else {
        console.log("Not a Neon Number");
    }
}


isNeonNumber(9); 
isNeonNumber(10);