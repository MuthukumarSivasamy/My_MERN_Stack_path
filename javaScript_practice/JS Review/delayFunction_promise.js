function delayFunc(message,delay){
   return new Promise((resolve)=>{
        setTimeout(()=>{          
            resolve(message);
        },delay);
    });
};

async function delay() {
    const result = await delayFunc("Done", 1000);
    console.log(result)
};

delay();


