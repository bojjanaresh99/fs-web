
import React from "react";
// import ComponentSlider from "./ComponentSlider";

// Import your actual components
import Ameerpetban from "./Ameerpetban";
import Ameerpetcontact from "./Ameerpetcontact";
import Ameerpetabout from "./Ameerpetabout";
// import Nizampetvision from "./Nizampetvision";
import Ameerpetleadership from "./Ameerpetleadership";
import Ameerpetcomponentslider from "./Ameerpetcomponentslider";

const Ameerpetallcomponents= () => {
  return (
    <Ameerpetcomponentslider
      slides={[

        <Ameerpetban/>,

        <Ameerpetabout />,
        // <Nizampetvision />, 
        <Ameerpetleadership/>,
        <Ameerpetcontact />,
      ]}
      autoPlay={true}
      interval={3000}
    />
  );
};

export default Ameerpetallcomponents;