import React from "react";
import Footer from './Footer';
import Ourcheff from './Ourcheff';
import MeetTeam from './MeetTeam';
import Staff from './Staff';
import  AboutBanner from './AboutBanner';
import  Aboutus2 from './Aboutus2';
import  Vision from './Vision';
import Homeabout from './Homeabout';
import Story from './Story'; 
import Ourphil from './Ourphil';
import  Award from './Award';
import Kphbleadership from "./Kphbleadership";

function About() {
  return (
    <div style={{backgroundColor:"#16c4c4"}}>
        <AboutBanner/>
        {/* <Story/> */}
        {/* <MeetTeam/> */}
        {/* <Homeabout/> */}
      <Aboutus2/>
      <Vision/>
      <Kphbleadership/>
      {/* <Ourcheff/> */}
      {/* <Staff/> */}
      <Ourphil/>
      <Award/>
      <Footer/>
    </div>
  );
}

export default About;