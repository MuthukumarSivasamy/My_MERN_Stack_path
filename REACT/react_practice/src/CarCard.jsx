function CarCard(props) {
    return(
        <div className="card">
            
            <h3>I am {props.name}</h3>
            <p>{props.model} {props.edition} {props.color} edition</p>
        </div>
    );
}

export default CarCard