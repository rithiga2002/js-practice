function isPerfectNumber(num) {
    let sum = 0;
    for (let i = 1; i < num; i++) {
        if (num % i === 0) {
            sum = sum + i;
        }
    }

    if (sum === num && num !== 0) {
        console.log("Perfect Number");
    } else {
        console.log("Not a Perfect Number");
    }
}


isPerfectNumber(6);   
isPerfectNumber(10);  