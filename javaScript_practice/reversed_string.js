const string = "Muthu";

const reversedString = function(str){
    let reverseString = "";
    for(let i=string.length-1;i>=0;i--){
        reverseString +=str[i];
    }
    return reverseString;
};
console.log(reversedString(string));
