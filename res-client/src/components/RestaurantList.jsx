import React from 'react'
import { useEffect } from 'react'
import RestaurantFinder from '../api/RestaurantFinder'
import { useContext } from 'react'
import RestaurantsContext from '../context/RestaurantContext'
import { useNavigate } from "react-router-dom";


const RestaurantList = () => {

  const {restaurants, setRestaurants} = useContext(RestaurantsContext); // useContext hook to access the RestaurantsContext, which provides restaurant data and functions to update it.

  let navigate = useNavigate(); // useNavigate used for programmatic navigation.

  useEffect(() => {

    const fetchData = async () => {
      try {
        const response = await RestaurantFinder.get("/")

        // console.log(response);
        console.log(response.data.data.restaurants);// Fetches all restaurants from the server when the component mounts. 
        
        setRestaurants(response.data.data.restaurants); // Updates the restaurants state with the fetched data.

      }catch (error) {
        console.error(error.message)

      }
    }

    fetchData();

  }, []) // useEffect to fetch restaurant data when component mounts.



  const handleDelete = async (e, id) => {
    e.stopPropagation(); // Prevents the click event from bubbling up to parent elements, so clicking delete doesn't trigger row click.
    
    try {
      const response = await RestaurantFinder.delete(`/${id}`);
      console.log(response);
      
      setRestaurants(restaurants.filter(restaurant => {
        return restaurant.id !== id 
      })); // Update state to remove deleted restaurant from the list.

    } catch (error) {
      console.error(error.message);
      
    }
  }
  

  const handleUpdate = (e, id) => {
    e.stopPropagation(); // Prevents the click event from bubbling up to parent elements, so clicking delete doesn't trigger row click.

    try {
      navigate(`/restaurants/${id}/update`); // Navigate to the update page for the selected restaurant. 

    } catch (error) {
      console.error(error.message);

    }
  }



  const handleResSelect = (id) => {
    try {
      navigate(`/restaurants/${id}`); // Navigate to the detail page for the selected restaurant.

    } catch (error) {
      console.error(error.message);
      
    }
  }


  return (
    <div className="list-group mx-5">

      <table className="table table-hover">
        
        <thead className="table-primary text-white">
          <tr>
            <th scope="col">Restaurant</th>
            <th scope="col">Location</th>
            <th scope="col">Price Range</th>
            <th scope="col">Rating</th>
            <th scope="col">Update</th>
            <th scope="col">Delete</th>
          </tr>
        </thead>

        <tbody className='table-dark'>
          {restaurants && restaurants.map(restaurant => {
            return(
              <tr key={restaurant.id} onClick={() => handleResSelect( restaurant.id)}>
                <td>{restaurant.name}</td>
                <td>{restaurant.location}</td>
                <td>{"$".repeat(restaurant.price_range)}</td>
                <td>Rating</td>
                <td><button className='btn btn-warning' onClick={(e) => handleUpdate(e, restaurant.id)}>Update</button></td>
                <td><button className='btn btn-danger' onClick={(e) => handleDelete(e, restaurant.id)}>Delete</button></td>
              </tr>
            )
          })}
        </tbody>

      </table>
      
    </div>
  )
}

export default RestaurantList
