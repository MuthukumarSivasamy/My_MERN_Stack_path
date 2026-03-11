function delayedMessage(message, delay) {
    return new Promise((resolve) => {
        setTimeout(()=>{
            console.log(message);           
            resolve();
        }, delay);
    });
};

async function startCounter() {
    console.log("Counter Started ...");
    
    await 
    delayedMessage("Patient 1: Checked in", 1000);

    await 
    delayedMessage("Patient 2: Vitals taken", 2000);

    await 
    delayedMessage("Patient 3: seeing doctor", 1000);

    console.log("All Patients Processed");
    
};

const patientCounter = startCounter();
console.log(patientCounter);
