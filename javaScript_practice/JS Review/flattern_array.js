function flatternArray(arr){
    let array=[];
    for(let element of arr){
        if(Array.isArray(element)){
            array=array.concat(flatternArray(element));
        }else{
            array.push(element);
        }
    }
    return array;
};
const nestedArray = [1,[2,[3,4],5],6];
console.log(flatternArray(nestedArray));

console.log(nestedArray.flat(Infinity));

