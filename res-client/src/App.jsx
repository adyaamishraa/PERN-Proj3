import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './routes/Home';
import Update from './routes/Update';
import RestaurantDetail from './routes/RestaurantDetail';
import { RestaurantsContextProvider } from './context/RestaurantContext';

function App() {

  return (
   
     <RestaurantsContextProvider>
      <div className='container'>

        <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/restaurants/:id/update' element={<Update />}/>
        <Route path='/restaurants/:id' element={<RestaurantDetail />}/>
        </Routes>

      </div>
     </RestaurantsContextProvider>
    
  )
}

export default App
