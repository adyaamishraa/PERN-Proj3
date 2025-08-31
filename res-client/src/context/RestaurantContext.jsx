import React from 'react'
import {useState ,createContext } from 'react'
import RestaurantFinder from '../api/RestaurantFinder'

const RestaurantsContext = createContext(); //Creates a Context object called RestaurantsContext, provide and consume restaurant data across components.
export default RestaurantsContext;

export const RestaurantsContextProvider = props => { //This will wrap parts of your app (like <App />) so that all child components can access the context.
 
  const [restaurants, setRestaurants] = useState([]) // keep track of all restaurants globally, so all components can read and modify it without passing props around.

  const addRestaurant = (restaurant) => {
    setRestaurants([...restaurants, restaurant]) // Function to add a new restaurant to the list.
  }

  const [selectedRestaurant, setSelectedRestaurant] = useState([]); //Detail page ke liye.

  return (
    <RestaurantsContext.Provider 
    value={
    {restaurants: restaurants, 
    setRestaurants: setRestaurants, 
    addRestaurant: addRestaurant, 
    selectedRestaurant: selectedRestaurant, 
    setSelectedRestaurant : setSelectedRestaurant
    }} > {/* key: val */}

      {/* .Provider provides value to the components wraped inside it. */}
      {props.children} 
      {/* These are the components wrapped inside your provider. Example: if you wrap <App />, then <App /> and all its children can access the context. */}

    </RestaurantsContext.Provider>

  )
}

// This component STORES and provides restaurant data to its children using React Context.