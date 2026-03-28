function countDigits(num) {
    let count = 0;

    if (num === 0) {
        count = 1;
    } else {
        while (num > 0) {
            count++;
            num = (num - (num % 10)) / 10;
        }
    }

    console.log("Number of digits:", count);
}
countDigits(12345); 