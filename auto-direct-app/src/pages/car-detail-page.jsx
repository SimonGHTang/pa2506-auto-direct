// CarDetail component: Shows detailed view for selected car
import { useParams } from "react-router"
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";

function CarDetailPage() {
    // useParams() retrieves the 'id' from the URL path e.g., /car/1
    const { id } = useParams();
    
    // Find the car in the list that matches the ID
    const car = cars.find(c => c.id === parseInt(id));
  
    // If no car is found with the given ID, show a message to the user
    if (!car) return <div className="p-8">Car not found.</div>;
  
    return (
      <div className="p-8 max-w-3xl mx-auto">
        <img src={getImageUrl(`../images/${car.image}`)} alt={car.name} className="w-full h-64 object-cover rounded-md mb-4" />
        <h2 className="text-3xl font-bold text-purple-700 mb-2">{car.name}</h2>
        <p className="text-lg text-gray-800 mb-2">{car.description}</p>
        <p className="text-2xl text-pink-600 font-semibold">{car.price}</p>
      </div>
    );
  }
  export default CarDetailPage;