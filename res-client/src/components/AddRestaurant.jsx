import React, { useState } from 'react'
import RestaurantFinder from '../api/RestaurantFinder';
import { useContext } from 'react';
import  RestaurantsContext  from '../context/RestaurantContext';

const AddRestaurant = () => {
  
  const [name, setName] = useState(""); // State to hold the name input
  const [location, setLocation] = useState(""); // State to hold the location input
  const [priceRange, setPriceRange] = useState(""); // State to hold the price range input

  const {addRestaurant} = useContext(RestaurantsContext); // Access the addRestaurant function from context

  const handleSubmit = async(e)=> {

    e.preventDefault(); // Prevent the default form submission behavior
    //console.log(name, location, priceRange); 

    try {
      const response = await RestaurantFinder.post ('/', {
        name: name,
        location: location,
        price_range: priceRange
      })
      
      console.log(response.data);
      
      addRestaurant(response.data.restaurant); 

      setName(""); 
      setLocation(""); 
      setPriceRange(""); // clear input fields

    } catch (error) {
      console.error(error.message);
      
    }

  }

  return (
    <div className='mb-5 mt-5 overflow-x-hidden'>
      
      <form action=""> 
        <div className="row g-2 align-items-center mx-5">
          
          <div className="col d-flex gap-2">
            <input type="text" className="form-control" placeholder="Name" 
            value={name} onChange={e => setName(e.target.value)}/>

            <input type="text" className="form-control" placeholder="Location" 
            value={location} onChange={e => setLocation(e.target.value)} />

            <select className="form-select" value={priceRange} onChange={e => setPriceRange(e.target.value)}>
              <option value="" disabled>Price Range</option>
              <option value="1">$</option>
              <option value="2">$$</option>
              <option value="3">$$$</option>
              <option value="4">$$$$</option>
              <option value="5">$$$$$</option>
            </select>
          </div>

          <div className="col-auto">
            <button className='btn btn-primary' type='submit' onClick={handleSubmit}>Add</button>
          </div>

        </div>
      </form>
      
    </div>
  )
}

export default AddRestaurant