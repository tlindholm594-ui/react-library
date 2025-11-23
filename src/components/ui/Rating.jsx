import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { books } from "../../data";

const Rating = ({ rating }) => {
    return (
        <div className="book__ratings">
        {Array.from({ length: Math.floor(rating) }).map((_, index) => (
          <FontAwesomeIcon icon="star" key={index} />
        ))}
         {books.rating % 1 !== 0 && <FontAwesomeIcon icon="star-half-alt" />} 
      </div>
    );
}
export default Rating;