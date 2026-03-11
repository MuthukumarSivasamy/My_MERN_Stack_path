const number = 1330;
const isPalindrome = function(num){
    if(num>=0){
        if(num.toString().split("").reverse().join("") == num){
            return true;
        }
    }return false;
};

console.log(isPalindrome(number));
