
import React from "react";
// import ComponentSlider from "./ComponentSlider";

// Import your actual components
import Nijampetbanner from "./Nijampetbanner";
import Nizampetcontact from "./Nizampetcontact";
import Nijamabout from "./Nijamabout";
// import Nizampetvision from "./Nizampetvision";
import Nizampetleadership from "./Nizampetleadership";
import Componanatslider from "./Componanatslider";

const App = () => {
  return (
    <Componanatslider
      slides={[

        <Nijampetbanner />,
        // <Nizampetcontact />,
        <Nijamabout />,
        // <Nizampetvision />, 
        <Nizampetleadership />,
        <Nizampetcontact />,
      ]}
      autoPlay={true}
      interval={3000}
    />
  );
};

export default App;

