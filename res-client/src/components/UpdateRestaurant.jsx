import React, { useContext, useEffect, useState } from 'react'
import { useParams , useNavigate} from 'react-router'
import RestaurantsContext from '../context/RestaurantContext'
import RestaurantFinder from '../api/RestaurantFinder';

const UpdateRestaurant = (props) => {

  const {id} = useParams();
  console.log(id); // useParams hook to access URL parameters, useful for identifying which restaurant to update.

  const navigation = useNavigate();

  const {restaurants} = useContext(RestaurantsContext); // Access the restaurants data from context 

  const [name, setName] = useState(""); 
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("");




  useEffect(() => {
    const fetchdata = async() => {
      try {
        const response = await RestaurantFinder.get(`/${id}`); // wrote this to fetch individual restaurant details based on the id from the URL
        console.log(response.data.restaurant);

        setName(response.data.restaurant.name);
        setLocation(response.data.restaurant.location);
        setPriceRange(response.data.restaurant.price_range);
        

      } catch (error) {
        console.error(error.message);
        
      }
    }

    fetchdata();
  }, [])




  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await RestaurantFinder.put(`/${id}`, {
        name: name,
        location: location,
        price_range: priceRange
      });

      console.log(response.data);

      navigation("/"); // Navigate back to the main page after updating.

    } catch (error) {
      console.error(error.message);
      
    }
  }
  
  return (
    <>
    <h1>Restaurant : {name}</h1>
    <form action="">
      <div className="form-group mt-5">
        <label htmlFor="name" >Name</label>
        <input type="text" id='name' className='form-control' 
        value={name} 
        onChange={(e) => setName(e.target.value)}/>
      </div>

      <div className="form-group mt-5">
        <label htmlFor="location" >Location</label>
        <input type="text" id='location' className='form-control'  
        value={location} 
        onChange={(e) => setLocation(e.target.value)}/>
      </div>

      <div className="form-group mt-5">
        <label htmlFor="price_range" >Price Range</label>
        <input type="number" id='price_range' className='form-control' 
        value={priceRange} 
        onChange={(e) => setPriceRange(e.target.value)}/>
      </div>

      <button className='btn btn-primary mt-5' onClick={handleSubmit}>Submit</button>
    </form>
    </>
  )
}

export default UpdateRestaurant