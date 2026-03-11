function sumEvenNumbers(arr){
    return arr
    .filter((num)=>{return num%2 ===0})
    .reduce((total,num)=>{return total+num},0);
};

const numbers = [1,2,3,4,5];
const even = sumEvenNumbers(numbers);
console.log(even);
