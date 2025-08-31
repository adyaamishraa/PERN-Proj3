import React from 'react'

const StarRating = ({rating}) => {
  const stars = [];

  for(let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars.push(<i className="fas fa-star" key={i} aria-hidden="true"></i>); // filled star
    } 
    else if (i === Math.ceil(rating) && !Number.isInteger(rating)) { 
      stars.push(<i className="fas fa-star-half-alt" key={i} aria-hidden="true"></i>); // half star
    }
    else{
      stars.push(<i className="far fa-star" key={i} aria-hidden="true"></i>); // empty star
    }
  }
  //if rating is 3, then 3 filled stars and 2 empty stars
  //else if rating is 3.5, then math.ceil(3.5) = 4, 4th star will be half star. !Number.isInteger(rating) checks if rating is not integer or is in decimal.


  return (
    <>
    {stars}
    </>
  )
}

export default StarRating