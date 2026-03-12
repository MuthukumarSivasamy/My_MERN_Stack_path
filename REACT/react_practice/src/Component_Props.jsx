function Car() {
    const carInfo = {
    name: "Ford",
    model: "Mustang",
    color: "red",
    year: 1969,
    carInf: ["Ford", "Mustang", "Black"]
    };

    return(
        <div>
            <h2>Hi, Hello, Welcome</h2>
            <p>iduvgiuagip bkn iiduhfviuhsoij ozjmxj iosd</p>
            <Garage brand ="Mustang" color = "Red" carInfo={carInfo}/>
        </div>
    );
}

function Garage(props) {
    return(
        <div>
            <p>HeHeHe</p>
            <p>I am {props.brand} in {props.color}</p>
            <p>I am also {props.carInfo.name} in {props.carInfo.carInf[2]}</p>
        </div>
    );
}

export default Car