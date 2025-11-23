import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useParams } from "react-router-dom";
import Rating from "../components/ui/Rating";

library.add(faBars, faTimes, faBolt, faBookOpen, faTags, faStar, faStarHalfAlt, faSpinner, faArrowLeft, faShoppingCart)

const Bookinfo = ({ Books, addToCart, setAdded, cart, Price }) => {
    const { id } = useParams();
    const books = books.find(books => +books.id === +id);

    function addBookToCart(books) {
        setAdded(true);
        addToCart(books);
    }

    function bookExistsOnCart() {
        return cart.find(books => +books.id === +id);
    }

    return (
       <div id="books__body">
            <main id="boooks__main">
                    <div className="books__container">
                        <div className="row">
                            <div className="book__selected--top">
                                <Link to="/books" className="book__link">
                                <FontAwesomeIcon icon="arrow-left" />
                                </Link>
                                <Link to="/books" className="book__link">
                                <h2 className="book__selected--title--top">Books</h2>
                                </Link> 
                            </div>
                            <div className="book__selected">
                                <figure className="book__selected--figure">
                                    <img src={books.url} alt=""
                                     className="book__selected--img" />
                                </figure>
                                <div className="book__selected-description">
                                    <h2 className="book__selected--title">
                                         {books.title}
                                    </h2>
                                    <Rating rating={books.rating} />
                                    <div className="books__selected--price">
                                        <Price 
                                        originalPrice={books.originalPrice}
                                        salePrice={books.salePrice}
                                        />
                                    </div>
                                    <h3 className="book__summary--title">
                                        Summary
                                    </h3>
                                    <p className="book__summary--para">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, et?
                                    </p>
                                    <p className="book__summary--para">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, et?
                                    </p>
                                </div>
                                {bookExistsOnCart() ? (
                                    <Link to={`/cart`} className="book__link">
                                        <button className="btn">View Cart</button>
                                </Link>
                                    ) : (
                                <button className="btn" onClick={() => 
                                    addToCart(books)}>Add to Cart</button>
                                    )}
                            </div>
                        </div>
                    </div>
                    <div className="books__container">
                        <div className="row">
                            <div className="book__selected--top">
                                <h2 className="book__selected--title--top">
                                    Recommended Books
                                </h2>
                            </div>
                            <div className="books">
                            {books
                                .filter(book => books.rating === 5 && +book.id !== +id)
                                .slice(0,4)
                                .map((books) => (
                                    <Books books={books} key={books.id} />
                                ))  
                            }
                            </div>
                        </div>
                    </div>
            </main>     
       </div>
    );
}

export default Bookinfo;