import React from 'react'
import StarRating from './StarRating'

const Reviews = ({reviews}) => {



  return (
    <>
    <div className='row row-cols-3 mb-2 d-flex justify-content-center' style={{maxWidth: "100%"}}>
     
     
      {reviews.map((review) => {
        return(
          <div className="card text-white bg-dark mb-5 mt-5 m-4" style={{maxWidth: "20rem"}} key={review.id}>
            <div className="card-header d-flex justify-content-between">
              <span>{review.name}</span>
              <span><StarRating rating={review.rating}/></span>
            </div>

            <div className="card-body">
              <p className="card-text">{review.review}</p>
            </div>
          </div>
        )

      })}


    </div>
    </>
  )
}

export default Reviews