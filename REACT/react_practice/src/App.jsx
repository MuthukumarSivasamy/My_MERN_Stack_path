import './App.css'
import Car from './Component_Props';
import Hero from './Hero';
import Navbar from './Navbar';
import CarCard from './CarCard';

function App() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Car/>
      <>
        <CarCard name="Ford" model="Mustang" edition="2022" color="Red" />
        <CarCard name="Honda" model="Civic" edition="2024" color="White" />
        <CarCard name="Skoda" model="Lavia" edition="2023" color="Blue" />
      </>
    </>
  );
};

export default App
