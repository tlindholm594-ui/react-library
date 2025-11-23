import React from 'react';
import { books } from '../../data.js';

const Price = ({ salePrice, originalPrice }) => {
    <div className="book__price">
        {books.salePrice ? (
          <>
            <span className="book__price--normal">
              ${books.originalPrice.toFixed(2)}</span>
            ${books.salePrice.toFixed(2)}
          </>
        ) : (
              <>
              ${books.originalPrice}
              </>
            )};
      </div>
}
export default Price;