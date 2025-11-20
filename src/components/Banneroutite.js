
// import React, { useState, useEffect } from "react";
// import "./GroceriesMenu.css";

// import Nijampetbanner from './Nijampetbanner';
// import Nijamabout from './Nijamabout';
// import Kphballcomponent from './Kphballcomponent';
// import Kphbabout from './Kphbabout';
// import Ameerpetabout from './Ameerpetabout';
// import NizampetContact from "./Nizampetcontact";
// import AmeerpetContact from "./Ameerpetcontact";
// import Kphbcontact from "./Kphbcontact";
// import SliderAllbanner from './SliderAllbanner';
// import Ameerpetall from './Ameerpetall';

// // Images for each location
// import nizamPetImg from "../Images/googleloc.png";
// import kukatpallyImg from "../Images/googleloc.png";
// import ameerpetImg from "../Images/googleloc.png";

// const NizamPetComponent = () => (
//   <div className="slider-container">
//     <SliderAllbanner />
//   </div>
// );

// const KukatpallyComponent = () => (
//   <div className="slider-container">
//     <Kphballcomponent/>
//   </div>
// );

// const AmeerpetComponent = () => (
//   <div className="slider-container">
//     <Ameerpetall/>
//   </div>
// );

// const GroceriesMenu = () => {
//   const [selectedLocation, setSelectedLocation] = useState("Nizam Pet");

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .groceries-menu {
//         padding-top: 120px;
//         font-family: sans-serif;
//       }

//       .groceries-menu .row {
//         display: flex;
//         align-items: stretch;
//         min-height: 100vh;
//       }

//       .col-lg-10 {
//         padding: 0;
//         position: sticky;
//         top: 120px;
//         height: calc(100vh - 120px);
//         overflow: hidden;
//       }

//       .sidebar {
//         display: flex;
//         flex-direction: column;
//         gap: 20px;
//         padding: 20px;
//         position: sticky;
//         top: 120px;
//         height: calc(100vh - 120px);
//         overflow-y: auto;
//         background-color: #fff;
//       }

//       .category {
//         text-align: center;
//         cursor: pointer;
//         padding: 10px;
//         border-radius: 50px;
//         background-color: #eb3d00;
//         color: white;
//         border: 2px solid transparent;
//         transition: 0.3s;
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         justify-content: center;
//         font-weight: 500;
//       }

//       .category img {
//         width: 80px;
//         height: 80px;
//         object-fit: cover;
//         border-radius: 12px;
//         margin-bottom: 8px;
//         border: 2px solid white;
//       }

//       .category:hover,
//       .category.active {
//         border-color: #fff;
//         background-color: #eb3d00;
//         color: white;
//       }

//       .slider-container {
//   display: flex;
//   flex-direction: column;
//   justify-content: flex-start;
//   height: 100%;
//   background: white;
//   padding: 10px;
//   box-sizing: border-box;
//   overflow-y: auto;
  
//   /* Hide scrollbar */
//   scrollbar-width: none; /* Firefox */
//   -ms-overflow-style: none;  /* IE and Edge */
// }
//   .slider-container::-webkit-scrollbar {
//   display: none; /* Chrome, Safari, Opera */
// }

//       .slider-container > * {
//         margin: 0;
//         padding: 0;
//       }

//       @media (max-width: 768px) {
//         .groceries-menu .row {
//           flex-direction: column;
//           min-height: auto;
//         }

//         .sidebar {
//           position: static;
//           flex-direction: row;
//           overflow-x: auto;
//           overflow-y: hidden;
//           white-space: nowrap;
//           width: 100%;
//           height: auto;
//           top: 0;
//         }

//         .category {
//           flex: 0 0 auto;
//           min-width: 120px;
//           margin-right: 10px;
//         }

//         .col-lg-10 {
//           position: static;
//           height: auto;
//         }

//         .slider-container {
//           position: static;
//           height: auto;
//           overflow-y: visible;
//           top: 0;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const locations = [
//     { name: "Nizam Pet", image: nizamPetImg },
//     { name: "Kukatpally", image: kukatpallyImg },
//     { name: "Ameerpet", image: ameerpetImg },
//   ];

//   const renderLocationComponent = () => {
//     switch (selectedLocation) {
//       case "Nizam Pet":
//         return <NizamPetComponent />;
//       case "Kukatpally":
//         return <KukatpallyComponent />;
//       case "Ameerpet":
//         return <AmeerpetComponent />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="groceries-menu container-fluid">
//       <div className="row">
//         {/* Sidebar */}
//         <div className="col-lg-2 col-md-3 col-sm-12 p-0">
//           <div className="sidebar">
//             {locations.map((location) => (
//               <div
//                 key={location.name}
//                 className={`category ${selectedLocation === location.name ? "active" : ""}`}
//                 onClick={() => setSelectedLocation(location.name)}
//               >
//                 <img src={location.image} alt={location.name} />
//                 {location.name}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="col-lg-10 col-md-9 col-sm-12 p-0">
//           {renderLocationComponent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;



// import React, { useState, useEffect } from "react";
// import "./GroceriesMenu.css";

// import Nijampetbanner from './Nijampetbanner';
// import Nijamabout from './Nijamabout';
// import Kphballcomponent from './Kphballcomponent';
// import Kphbabout from './Kphbabout';
// import Ameerpetabout from './Ameerpetabout';
// import NizampetContact from "./Nizampetcontact";
// import AmeerpetContact from "./Ameerpetcontact";
// import Kphbcontact from "./Kphbcontact";
// import SliderAllbanner from './SliderAllbanner';
// import Ameerpetall from './Ameerpetall';

// // Images for each location
// import nizamPetImg from "../Images/googleloc.png";
// import kukatpallyImg from "../Images/googleloc.png";
// import ameerpetImg from "../Images/googleloc.png";

// const NizamPetComponent = () => (
//   <div className="slider-container">
//     <SliderAllbanner />
//   </div>
// );

// const KukatpallyComponent = () => (
//   <div className="slider-container">
//     <Kphballcomponent />
//   </div>
// );

// const AmeerpetComponent = () => (
//   <div className="slider-container">
//     <Ameerpetall />
//   </div>
// );

// const GroceriesMenu = () => {
//   const [selectedLocation, setSelectedLocation] = useState("Nizam Pet");

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .groceries-menu {
//         padding-top: 120px;
//         font-family: sans-serif;
//       }

//       .groceries-menu .row {
//         display: flex;
//         align-items: stretch;
//         min-height: 100vh;
//       }

//       .col-lg-10 {
//         padding: 0;
//         position: sticky;
//         top: 120px;
//         height: calc(100vh - 120px);
//         overflow: hidden;
//       }

//       .sidebar {
//         display: flex;
//         flex-direction: column;
//         gap: 20px;
//         padding: 20px;
//         position: sticky;
//         top: 120px;
//         height: calc(100vh - 120px);
//         overflow-y: auto;
//         background-color: #fff;
//       }

//       .category {
//         text-align: center;
//         cursor: pointer;
//         padding: 10px;
//         border-radius: 50px;
//         background-color: #eb3d00;
//         color: white;
//         border: 2px solid transparent;
//         transition: 0.3s;
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         justify-content: center;
//         font-weight: 500;

//         opacity: 0;
//         transform: translateY(40px);
//         animation: fadeInUp 0.6s ease forwards;
//       }

//       .category img {
//         width: 80px;
//         height: 80px;
//         object-fit: cover;
//         border-radius: 12px;
//         margin-bottom: 8px;
//         border: 2px solid white;
//       }

//       .category:hover {
//         transform: translateY(-5px) scale(1.05);
//         box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
//       }

//       .category.active {
//         border-color: #fff;
//         background-color: #eb3d00;
//         color: white;
//       }

//       @keyframes fadeInUp {
//         0% {
//           opacity: 0;
//           transform: translateY(40px);
//         }
//         100% {
//           opacity: 1;
//           transform: translateY(0);
//         }
//       }

//       .slider-container {
//         display: flex;
//         flex-direction: column;
//         justify-content: flex-start;
//         height: 100%;
//         background: white;
//         padding: 10px;
//         box-sizing: border-box;
//         overflow-y: auto;

//         scrollbar-width: none;
//         -ms-overflow-style: none;
//       }

//       .slider-container::-webkit-scrollbar {
//         display: none;
//       }

//       .slider-container > * {
//         margin: 0;
//         padding: 0;
//       }

//       @media (max-width: 768px) {
//         .groceries-menu .row {
//           flex-direction: column;
//           min-height: auto;
//         }

//         .sidebar {
//           position: static;
//           flex-direction: row;
//           overflow-x: auto;
//           overflow-y: hidden;
//           white-space: nowrap;
//           width: 100%;
//           height: auto;
//           top: 0;
//         }

//         .category {
//           flex: 0 0 auto;
//           min-width: 120px;
//           margin-right: 10px;
//           transform: none;
//           animation: none;
//           opacity: 1;
//         }

//         .col-lg-10 {
//           position: static;
//           height: auto;
//         }

//         .slider-container {
//           position: static;
//           height: auto;
//           overflow-y: visible;
//           top: 0;
//         }

//         .category:hover {
//           transform: none;
//           box-shadow: none;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const locations = [
//     { name: "Nizam Pet", image: nizamPetImg },
//     { name: "Kukatpally", image: kukatpallyImg },
//     { name: "Ameerpet", image: ameerpetImg },
//   ];

//   const renderLocationComponent = () => {
//     switch (selectedLocation) {
//       case "Nizam Pet":
//         return <NizamPetComponent />;
//       case "Kukatpally":
//         return <KukatpallyComponent />;
//       case "Ameerpet":
//         return <AmeerpetComponent />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="groceries-menu container-fluid">
//       <div className="row">
//         {/* Sidebar */}
//         <div className="col-lg-2 col-md-3 col-sm-12 p-0">
//           <div className="sidebar">
//             {locations.map((location, index) => (
//               <div
//                 key={location.name}
//                 className={`category ${selectedLocation === location.name ? "active" : ""}`}
//                 onClick={() => setSelectedLocation(location.name)}
//                 style={{
//                   animationDelay: `${(locations.length - index) * 0.2}s`
//                 }}
//               >
//                 <img src={location.image} alt={location.name} />
//                 {location.name}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="col-lg-10 col-md-9 col-sm-12 p-0">
//           {renderLocationComponent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;




import React, { useState, useEffect } from "react";
import "./GroceriesMenu.css";

import Nijampetbanner from './Nijampetbanner';
import Nijamabout from './Nijamabout';
import Kphballcomponent from './Kphballcomponent';
import Kphbabout from './Kphbabout';
import Ameerpetabout from './Ameerpetabout';
import NizampetContact from "./Nizampetcontact";
import AmeerpetContact from "./Ameerpetcontact";
import Kphbcontact from "./Kphbcontact";
import SliderAllbanner from './SliderAllbanner';
import Ameerpetall from './Ameerpetall';

// Images for each location
import nizamPetImg from "../Images/googleloc.png";
import kukatpallyImg from "../Images/googleloc.png";
import ameerpetImg from "../Images/googleloc.png";

const NizamPetComponent = () => (
  <div className="slider-container">
    <SliderAllbanner />
  </div>
);

const KukatpallyComponent = () => (
  <div className="slider-container">
    <Kphballcomponent />
  </div>
);

const AmeerpetComponent = () => (
  <div className="slider-container">
    <Ameerpetall />
  </div>
);

const GroceriesMenu = () => {
  const [selectedLocation, setSelectedLocation] = useState("Nizam Pet");

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .groceries-menu {
        padding-top: 50px;
        font-family: sans-serif;
        position: relative;
        margin-bottom:-40px;
      }

      .groceries-menu .row {
        display: flex;
        align-items: stretch;
        min-height: 100vh;
        position: relative;
      }

      // .sidebar {
      //   display: flex;
      //   flex-direction: column;
      //   gap: 20px;
      //   padding: 20px;
      //   position: absolute;
      //   top: 0;
      //   left: 0;
      //   width: 220px;
      //   // height: 100%;
      //   overflow-y: auto;
      //   background-color:white;
      //   margin-bottom:220px;
      //   margin-top:60px
      // }


.sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  position: absolute;
  top: 0;
  left: 0;
  width: 220px;
  height: 530px; /* your desired height */
  overflow-y: auto;  /* Scroll enabled */
  background-color: white;
  margin-bottom: 220px;
  margin-top: 60px;
}


      .col-lg-2 {
        width: 220px;
        padding: 0;
      }

      .col-lg-10 {
        margin-left: 220px;
        padding: 0;
        // height: auto;
        position: static;
      }

      .category {
        text-align: center;
        cursor: pointer;
        padding: 10px;
        border-radius: 50px;
        background-color: #eb3d00;
        color: white;
        border: 2px solid transparent;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-weight: 500;
        padding-top:-10px;
      }

      .category img {
        width: 80px;
        height: 80px;
        object-fit: cover;
        border-radius: 12px;
        margin-bottom: 8px;
        border: 2px solid white;
      }
        .renderLocationComponent{
        padding-top:-60px;
        }

      .category.active {
        border-color: #fff;
        background-color: #eb3d00;
        color: white;
      }

      .slider-container {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        height: 100%;
        background: white;
        padding: 10px;
        box-sizing: border-box;
        overflow-y: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
      }

      .slider-container::-webkit-scrollbar {
        display: none;
      }

      .slider-container > * {
        margin: 0;
        padding: 0;
      }

      @media (max-width: 768px) {
        .groceries-menu .row {
          flex-direction: column;
          min-height: auto;
        }

        .sidebar {
          position: static;
          flex-direction: row;
          overflow-x: auto;
          overflow-y: hidden;
          white-space: nowrap;
          width: 100%;
          height: auto;
          top: 0;
        }

        .col-lg-2 {
          width: 100%;
        }

        .col-lg-10 {
          margin-left: 0;
        }

        .slider-container {
          position: static;
          height: auto;
          overflow-y: visible;
          top: 0;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const locations = [
    { name: "Nizam Pet", image: nizamPetImg },
    { name: "Kukatpally", image: kukatpallyImg },
    { name: "Ameerpet", image: ameerpetImg },
  ];

  const renderLocationComponent = () => {
    switch (selectedLocation) {
      case "Nizam Pet":
        return <NizamPetComponent />;
      case "Kukatpally":
        return <KukatpallyComponent />;
      case "Ameerpet":
        return <AmeerpetComponent />;
      default:
        return null;
    }
  };

  return (
    <div className="groceries-menu container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-lg-2 col-md-3 col-sm-12 p-0">
          <div className="sidebar">
            {locations.map((location) => (
              <div
                key={location.name}
                className={`category ${
                  selectedLocation === location.name ? "active" : ""
                }`}
                onClick={() => setSelectedLocation(location.name)}
              >
                <img src={location.image} alt={location.name} />
                {location.name}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="col-lg-10 col-md-9 col-sm-12 p-0">
          {renderLocationComponent()}
        </div>
      </div>
    </div>
  );
};

export default GroceriesMenu;
