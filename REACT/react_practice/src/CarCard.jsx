import { useState } from "react";


function CarCard(props) {

    const [Clickable,setClickable] = useState(false)

    function Clicked(Props,e) {
        console.log("purchased", Props);
        console.log(e);
        setClickable(true)
    }

    return(
        props.name && <div className="bg-blue-300 p-5 m-3 rounded shadow-lg">   
            <h3>I am {props.name}</h3>
            <p>{props.model} {props.edition} {props.color} edition</p>
            <button className="bg-white px-3 py-1 rounded hover:bg-gray-200"
            onClick={(event)=>
            Clicked(10,event)}>Touch Me</button>
            <p>{Clickable ? "You Clicked":"Please Click"}</p>
        </div>
    );
}

export default CarCard