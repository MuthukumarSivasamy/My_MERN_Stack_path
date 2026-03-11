const number = 3;
const factorial = function(num){
    let number = 1;
    for(i=1;i<=num;i++){
        number += number*i;
    }
    return number;
}

console.log((factorial(number)));
