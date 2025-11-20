import React from "react";
import { Link } from "react-router-dom";
import Features from "../components/Features"; 
import Intro from "../components/Intro";
import Footer from "../components/Footer";
import HomeBanner from "../components/HomeBanner";
import Homeabout from './Homeabout';
import Testimonial from './Testimonial';
import Offershome from './Offershome';
import Ourspcl from './Ourspcl';
import Food from './Food';
import Why2 from './Why2';
import Testimonial3 from './Testimonial3';
function Home() {
  return (
    <div style={{ width: '100%', maxWidth: '100vw',backgroundColor:'white' }}>
      <HomeBanner/>
        
        {/* <Intro/> */}
        <Why2/>
        {/* <Homeabout/> */}
        <Ourspcl/>
        <Food/>
        
        <Offershome/>
    {/* <Testimonial/> */}
        {/* <Test/> */}
        <Testimonial3/>
<br/>

      <Footer/>
    </div>
  );
}

export default Home;