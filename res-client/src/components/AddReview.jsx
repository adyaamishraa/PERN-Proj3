import React, { useEffect, useState } from 'react'
import RestaurantFinder from '../api/RestaurantFinder'


const AddReview = () => {
  const [name, setName] = useState('')
  const [rating, setRating] = useState("Rating")
  const [review, setReview] = useState('')

 


  return (
    <>
    <div className="mb-4 ">
      <form action="" className='form-control'>
        
        <div className="form-row">
          <div className="form-grp col-8 mb-5">
            <label htmlFor="name" className='mb-2'>Name:</label>
            <input 
            onChange={e => setName(e.target.value)}
            value={name}
            type="text" 
            className='form-control' 
            id='name' placeholder='name' />
          </div>

          <div className="form-grp col-4 mb-5">
            <label htmlFor="rating" className='m-3'>Rating</label>
            <select 
            onChange={e => setRating(e.target.value)}
            value={rating}
            type="text" 
            className='custom-select' id='rating' placeholder='rating'>
              <option disabled>Rating</option>
              <option value="">1</option>
              <option value="">2</option>
              <option value="">3</option>
              <option value="">4</option>
              <option value="">5</option>
            </select>
          </div>
        </div>



        <div className="form-group mb-5">
          <label htmlFor="review" className='mb-2'>Review</label>
          <textarea 
          onChange={e => setReview(e.target.value)}
          value={review}
          className='form-control' 
          id='review' rows={3}></textarea>
        </div>
      
        <button className='btn btn-primary' >Submit</button>

      </form>
    </div>
    </>
  )
}

export default AddReview