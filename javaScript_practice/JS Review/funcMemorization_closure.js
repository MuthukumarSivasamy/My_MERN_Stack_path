function memoize(fn){
     let cache ={};
     return function(...args){
        const values = JSON.stringify(args);
        if(cache[values]!==undefined){
            return cache[values];
        }else{
            cache[values] = fn(...args);
            return fn(...args);
        }
     } 
};

const memoizeAdd = memoize((a,b)=>a+b);
console.log(memoizeAdd(2,3));
