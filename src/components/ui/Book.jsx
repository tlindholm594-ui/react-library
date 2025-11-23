import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Rating from "./Rating";
import Price from "./Price";
import { Link } from "react-router-dom";
import { books } from "../../data";
import Books from "../../pages/Books";

const Features = ({ book, title, description, image, ctaText, onCtaClick }) => {
  return (
    <div className="book">
      <Link to={`/books/${books.id}`}>
        <figure className="book__img--wrapper">
          <img src={books.url} alt="" className="book__img" />
        </figure>
      </Link>
      <div className="book__title">
        <Link to={`/books/${books.id}`} className="book__title--link">
          {books.title}
        </Link>
      </div>
      <Rating rating={books.rating}/>
      <Price salePrice={book.salePrice} originalPrice={book.originalPrice}/>
    </div>
  );
};

export default Features;
