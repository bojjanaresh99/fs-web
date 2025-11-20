import React from "react";
import { Link } from "react-router-dom";
// import Features from "../components/Features"; 
// import Intro from "../components/Intro";
import Footer from "../components/Footer";
import Franchisebanner from "../components/Franchisebanner";
import InfoCard from "../components/InfoCard";
import Why from "../components/Why";
import Faq from "../components/Faq";
import Wantfranchise from "./Wantfranchise";
function Franchise() {
  return (
    <div style={{ width: '100%', maxWidth: '100vw',backgroundColor:'white' }}>
     <Franchisebanner/>
     <Wantfranchise/>
     <Why/>

      <InfoCard/>
     <Faq/>
     
      <Footer/> 
    </div>
  );
}

export default Franchise;