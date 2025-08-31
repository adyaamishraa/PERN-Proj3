import React, { useEffect, useState } from 'react'
import RestaurantsContext from '../context/RestaurantContext'
import RestaurantFinder from '../api/RestaurantFinder'
import { useContext } from 'react'
import { useParams } from 'react-router'
import StarRating from '../components/StarRating'
import Reviews from '../components/Reviews'
import AddReview from '../components/AddReview'

const RestaurantDetail = () => {

  const {id} = useParams();

  const {selectedRestaurant, setSelectedRestaurant} = useContext(RestaurantsContext);

  useEffect(() => {
    console.log(`id is ${id}`);

    const fetchData = async() => {
      try {
        const response = await RestaurantFinder.get(`/${id}`);
        console.log(response.data.data.restaurant);
        console.log(response.data.data.reviews);

        setSelectedRestaurant(response.data.data);
        
      } catch (error) {
        console.log(error.message);
        
      }
    }

    fetchData();
  }, [id])
  
  
  if (!selectedRestaurant || !selectedRestaurant.restaurant) {
    return <h2>Loading restaurant...</h2>;
  }

  return (
    <>
    <h1 className='mt-5 mb-5 text-center'>RestaurantDetail : {selectedRestaurant.restaurant.name}</h1>
    <div><Reviews reviews={selectedRestaurant.reviews || []}/></div>
    <div><AddReview/></div>
    </>
  )
}

export default RestaurantDetail