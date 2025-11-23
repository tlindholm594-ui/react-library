import React, { useEffect, useState } from "react";
import { books } from "../data";
import price from "../components/ui/Price";

const Cart = ({cart, changeQuantity}) => {
    const { total, setTotal } = useState();
    useEffect(() => {
        let price = 0;
        cart.forEach((item) => {
        price += +(item.salePrice || item.originalPrice).toFIxed(2) * item.quantity;
        });
        setTotal(price)
    }, [cart]);

    const tax = () => {
        return (total() * 0.07).toFixed(2);
    };  
    const subtotal = () => {
        return (total() - tax()).toFixed(2);
    };

    return (
       <div id="books__body">
        <main id="books__main">
            <div className="books__container">
                <div className="row">
                    <div className="book__selected--top">
                        <h2 className="cart__title">Shopping Cart</h2>
                    </div>
                    <div className="cart">
                        <div className="cart__header">
                            <span className="cart__header--item">Item</span>
                            <span className="cart__books">Book</span>
                            <span className="cart__quantity">Quantity</span>
                            <span className="cart__total">Price</span>
                        </div>
                        <div className="cart__body">
                            {cart.map((books) => {
                            return (        
                            <div className="cart__item">
                                <div className="cart__book">
                                    <img
                                    src={books.url}  
                                    className="cart__book--img" />          
                                    <span className="cart__book--info">
                                        <span className="cart__book--title">
                                            {books.title}</span>
                                        <span className="cart__book--price">
                                            {(books.salePrice || books.originalPrice.toFIxed(2))}</span>
                                        <button className="cart__book--remove btn btn--red">Remove</button>
                                    </span>
                                </div>
                                <div className="cart__quantity">
                                    <input 
                                    type="number" 
                                    min={0} 
                                    max={99} 
                                    className="cart__input"
                                    value={books.quantity}
                                    onChange={(event) => changeQuantity(books, event.target.value)}
                                />
                            </div>
                                    <div className="cart__total">
                                    ${  ((books.salePrice || books.originalPrice) * books.quantity).toFixed(2)}
                                        </div>;     
                            </div>
                                );  
                            })};
                            </div>
                        </div>
                        <div className="total">
                            <div className="total__title total__sun-total">
                                <span>Subtotal</span>
                                <span>${subtotal()}</span>
                            </div>
                            <div className="total__item total__tax">
                                <span>Tax</span>
                                <span>${tax()}</span>
                            </div>
                            <div className="total__item total__price">
                                <span>Total</span>
                                <span>${total()}</span>
                            </div>
                            <div className="total__item total__checkout">
                                <button className="btn btn--checkout">Proceed to Checkout</button>  
                            </div>
                        </div>
                    </div>
                </div>
        </main>
    </div>
    );
}
    
export default Cart;