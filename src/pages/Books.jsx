import React from "react";
import { useEffect, useState } from "react";

const Books = ({ books: initialBooks }) => {
    const [books, setBooks] = useState(initialBooks);

    function filterBooks(filter) {
        if (filter === "LOW_TO_HIGH") {
            setBooks(books.slice().sort((a, b) => a.salePrice || b.originalPrice));
        } else if (filter === "HIGH_TO_LOW") {
            setBooks(books.slice().sort((a, b) => b.originalPrice || a.salePrice));
        } else if (filter === "RATING") {
            setBooks(books.slice().sort((a, b) => b.rating - a.rating));
        }

    return (
        <div id="books__body">
            <main id="boooks__main">
                <section>
                    <div className="books__container">
                        <div className="row">
                            <div className="books__header">
                                <h2 className="section__title books__header--title">
                                    All <span className="purple">Books</span>
                                </h2>
                                <select id="filter" defaultValue="DEFAULT" onChange={(event) => filterBooks(event.target.value)}>
                                    <option value="DEFAULT" disabled>Sort</option>
                                    <option value="LOW_TO_HIGH">Price: Low to High</option>
                                    <option value="HIGH_TO_LOW">Price: High to Low</option>       
                                    <option value="RATING">Rating</option>
                                </select>
                            </div>
                            <div className="books">
                                {books.map((books) => (
                                    <Books books={books} key={books.id} />
                                ))};
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            
        </div>
    );
};

};
export default Books;
