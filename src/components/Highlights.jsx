import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import Highlight from "./ui/Highlight";

const Highlights = () => {
  return (
    <section id="highlights">
      <div className="container">
        <h2 className="section__title">
          Why choose <span className="purple">Library</span>
        </h2>
        <div className="highlight__wrapper">
            <Highlight
            icon={<FontAwesomeIcon icon="bolt" />}
            title="Easy and Quick" 
            para="Get instant access to books purchased online" />
            <Highlight
            icon={<FontAwesomeIcon icon="book-open" />}
            title="10,000+ Books"
            para="Library has books from all genres" />
            <Highlight
            icon={<FontAwesomeIcon icon="tags" />}
            title="Affordable"
            para="Get your hands on popular books at low prices" />
        </div>
      </div>
    </section>
  );
};

export default Highlights;
