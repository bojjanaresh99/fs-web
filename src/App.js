import React from 'react';
import { BrowserRouter as Router, Routes, Route,Outlet} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Franchise from'./components/Franchise';
import Signup from'./components/Signup';
import Recipe from'./components/Recipe';
import About from './components/About';
import Menu from './components/Menu';
import Outlite from "./components/Outlite";
import Contact from './components/Contact';
function App() {
  return (
    <div>
      <Router>
      <Navbar /> 
      <Routes>
        <Route path="/" element={<Home/>} />
        {/* <Route path="/login" element={<Login />} /> */}
          <Route path="/franchise" element={<Franchise/>} />
          {/* <Route path="/outletpage" element={<Outlet/>} /> */}
          <Route path="/about" element={<About/>}/>
          <Route path="/menu" element={<Menu/>}/>
          <Route path="/outlite" element={<Outlite/>}/>
<Route path="/contact" element={<Contact/>}/>

         
      </Routes>
    </Router>
    </div>
  );
}

export default App;
