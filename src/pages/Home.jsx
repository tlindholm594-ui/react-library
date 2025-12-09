import React from "react";
import Landing from "../components/Landing";
import Highlights from "../components/Highlights";
import Discounted from "../components/Discounted";
import Explore from "../components/Explore";
import Featured from "../components/Features";

const Home = () => {
    return (
        <>
        <Landing />
        <main>
        <Highlights />
        <Featured />
        <Discounted />
        <Explore />
        </main>
        </>
    );
}

export default Home;