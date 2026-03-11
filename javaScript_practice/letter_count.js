const fruit = "banana";
const countOccurances = function(str){
    return str.split('').reduce((acc,current)=>{
        acc[current]=(acc[current] || 0) +1;
        return acc;
        }, {});
};
console.log(countOccurances(fruit));




const countOccurancesForIf = function(string){
    let letters = {};
    for(char of string.toLowerCase()){
        if(/[a-z]/.test(char)){
            letters[char] = (letters[char] || 0)+1;
        }
    }return letters;
};
console.log(countOccurancesForIf("banana"));




const countOccurancesForIf2 = function(str){
    letters = {};
    for(let char of str){
        if(letters[char]){
            letters[char]++;
        }else {
            letters[char]=1;
        }
    }return letters;
};
console.log(countOccurancesForIf2("apple"));


