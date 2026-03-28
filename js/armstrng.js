function isArmstrong(num) {
    let original = num;
    let count = 0;
    let temp = num;

    while (temp > 0) {
        count++;
        temp = Math.floor (temp / 10);
    }

    temp = num;
    let sum = 0;

    while (temp > 0) {
        let digit = temp % 10;

       
        let power = 1;
        for (let i = 0; i < count; i++) {
            power = power * digit;
        }

        sum = sum + power;
        temp = Math.floor(temp / 10);
    }
    // Only one output
    if (sum === original) {
        console.log("Armstrong Number");
    } else {
        console.log("Not an Armstrong Number");
    }
}
isArmstrong(153);