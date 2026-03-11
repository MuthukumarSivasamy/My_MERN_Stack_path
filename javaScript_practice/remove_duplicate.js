// using set method

function removeDuplicates(arr) {
    let array = [...new Set(arr)];
    return array;
};

const duplicateArray = [1,2,3,3,3,4,4,7,7,1,8,4,9];
const duplicatesRemoved = removeDuplicates(duplicateArray);
console.log(duplicatesRemoved);

// using reduce

function removeDuplicates2(arr){
    return arr.reduce((acc,current)=>{
        return acc.includes(current) ? acc : [...acc,current]
    }, [])
};

const duplicateArray2 = [1,2,3,3,3,4,4,7,7,1,8,4,9];
const duplicatesRemoved2 = removeDuplicates2(duplicateArray2);
console.log(duplicatesRemoved2);


// using filter,indexof

function removeDuplicates3(arr){
    return arr.filter((val,index,self)=>{
        return self.indexOf(val) == index;
    })
};

const duplicateArray3 = [1,2,3,3,3,4,4,7,7,1,8,4,9];
const duplicatesRemoved3 = removeDuplicates3(duplicateArray3);
console.log(duplicatesRemoved3);