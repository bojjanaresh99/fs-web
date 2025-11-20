import React from "react";
import { Link } from "react-router-dom";
// import Features from "../components/Features"; 
// import Intro from "../components/Intro";
import Footer from "../components/Footer";
import Contactforms from "../components/Contactforms";
import Contactbanner from "../components/Contactbanner";
function Contact() {
  return (
    <div style={{ width: '100%', maxWidth: '100vw',backgroundColor:'#eb3d00' }}>
    
     
   

       <Contactbanner/>
       <Contactforms/>
          <Footer/> 
    </div>
  );
}

export default Contact;