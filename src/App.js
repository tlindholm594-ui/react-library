import './App.css';
import {library} from '@fortawesome/fontawesome-svg-core'
import { } from '@fortawesome/free-brands-svg-icons'
import { faBars, faTimes, faBolt, faBookOpen, faTags, faStar, faStarHalfAlt, faSpinner, faArrowLeft, faShoppingCart } from '@fortawesome/free-solid-svg-icons'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from './pages/Home.jsx';
import Nav from './components/Nav.jsx';
import Books from './pages/Books.jsx';
import { books } from './data.js';
import Cart from './pages/Cart.jsx';
import React, { useEffect, useState } from 'react';
import Bookinfo from './pages/BookInfo.jsx';


library.add(faBars, faTimes, faBolt, faBookOpen, faTags, faStar, faStarHalfAlt, faSpinner, faArrowLeft, faShoppingCart)

function App() {
  const [cart, setCart] = useState([]);

function addToCart(book) {
    setCart([...cart, {...book, quantity: 1}]);
}

function changeQuantity(book, quantity) {
    setCart(
        cart.map((item) => 
           item.id === book.id
          ? {
             ...item, quantity: +quantity 
          }
          : item
        )
    );
}
        
        
useEffect(() => {
  console.log(cart);
}, [cart]);

  return (
    <Router>
      <div className="App">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={ <Books books={books} />} />
          <Route path="/books/:id" element={ <Bookinfo books={books}
          addToCart={addToCart} cart={cart} />} /> 
          <Route path="/cart" render={() => <Cart books={books} cart={cart} 
          changeQuantity={changeQuantity} />} /> 
        </Routes>
      </div>
    </Router>
  );
}


export default App;
