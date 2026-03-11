function longestWord (sentence){
    let splitted = sentence.split(" ");
    let longest = "";
    for (let word of splitted){
        if (longest.length < word.length){
            longest = word;
        };
    } return longest;
};

const para = longestWord("this is my property");
console.log(para);
