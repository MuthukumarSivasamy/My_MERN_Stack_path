import CarCard from './CarCard';

function CarList(Props) {

    const Cars = [
        {name:"Ford", model:"Mustang", edition:2022, color:"Red" },
        {name:"Honda", model:"Civic", edition:2021, color:"White" },
        {name:"Scoda", model:"Lavia", edition:2023, color:"Black" },
        {}
    ];


    {/*Sort by year, filter by year*/}
    Cars.sort((x,y)=> x.edition - y.edition)
    const FilterCars = Cars.filter(car => car.edition>=2021)

    const AllCars = FilterCars.map((cars,index)=> 
    <CarCard key={index} name={cars.name} model={cars.model} edition={cars.edition} color={cars.color}/> )

    return(
        <div className='flex gap-5 p-5'>
            {AllCars}
        </div>
        
    );
}

export default CarList