import React from 'react';
import Featured from '../components/Featured';
import Landing from '../components/Landing';
import Highlights from '../components/Highlights';
import Discounted from '../components/Discounted';
import Explore from '../components/Explore';    
import Footer from '../components/Footer';
import Price from '../components/ui/Price';

const Home = () => {
    return (
        <>
            <Landing />
            <Highlights />
            <Featured />    
            <Discounted />
            <Price />
            <Explore />
            <Footer />
        </>
    );
}   
export default Home;
    
