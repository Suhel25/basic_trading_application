import React from 'react';
import Hero from './Hero';
import Awards from './Awards';
import Stats from './Stats';
import Pricing from './Pricing';
import Eduaction from './Education';
import Navbar from '../Navbar';
import Openaccounts from '../Openaccounts';
import Footer from '../Footer';


function HomePage() {
    return ( 
        <>
        
        <Hero />
        <Awards/>
        <Stats/>
        <Pricing/>
        <Eduaction/>
        <Openaccounts/>
        
        </>
     );
}

export default HomePage;