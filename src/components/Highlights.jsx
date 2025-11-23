import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Highlight from "./ui/Highlight";

function Highlights() {
    return (
        <section className="highlights">
            <div className="container">
                <div className="row">
                    <h2 className="section__title">
                        Why choose <span className="purple">Library</span>?
                    </h2>
                    <div className="highlight__wrapper">
                        <Highlight
                        icon={<FontAwesomeIcon icon="bolt" />}
                        title="Easy and Quick"
                        para="Find your desired book in just a few clicks."
                        />  
                        <Highlight
                        icon={<FontAwesomeIcon icon="book-open" />}
                        title="10,000+ Books"
                        para="Library has a vast collection of books across various genres."
                        />  
                        <Highlight
                        icon={<FontAwesomeIcon icon="tags" />}
                        title="Affordable"
                        para="Find great books at unbeatable prices."
                        />  
                        </div>
                </div>
            </div> 
        </section>
    );
}

export default Highlights;