import React, { useState } from 'react';

const modelData = [
  {
    id: 1,
    title: 'Franchise Kiosk',
    image: '../images/franchise.jpg',
    space: '100-150 sqft',
    price: 200000,
    investment: 'Low',
    idealFor: 'Malls, Airports, Small Shops',
    features: ['Compact setup', 'Low rent', 'Easy to manage'],
  },
  {
    id: 2,
    title: 'Takeaway Model',
    image: '../images/franchise.jpg',
    space: '150-200 sqft',
    price: 350000,
    investment: 'Medium',
    idealFor: 'Market areas, food streets',
    features: ['Quick service', 'Minimal staff', 'High turnover'],
  },
  {
    id: 3,
    title: 'Quick Service Restaurant (QSR)',
    image: '../images/franchise.jpg',
    space: '200-300 sqft',
    price: 500000,
    investment: 'High',
    idealFor: 'Urban zones, colleges',
    features: ['Fast food model', 'Counter service', 'High ROI'],
  },
  {
    id: 4,
    title: 'Dine-In Restaurant',
    image: '../images/franchise.jpg',
    space: '500+ sqft',
    price: 900000,
    investment: 'High',
    idealFor: 'Family audience, city centers',
    features: ['Table service', 'Full kitchen', 'Ambience-focused'],
  },
  {
    id: 5,
    title: 'Drive-Thru Model',
    image: '../images/franchise.jpg',
    space: '300-500 sqft',
    price: 800000,
    investment: 'High',
    idealFor: 'Highway locations',
    features: ['Fast delivery', 'Minimal contact', 'Car-friendly'],
  },
  {
    id: 6,
    title: 'Cloud Kitchen',
    image: '../images/franchise.jpg',
    space: '200-300 sqft',
    price: 300000,
    investment: 'Medium',
    idealFor: 'Online-only delivery zones',
    features: ['No dine-in', 'Multiple brands', 'Low rent'],
  },
  {
    id: 7,
    title: 'Food Truck',
    image: '../images/franchise.jpg',
    space: '150-250 sqft',
    price: 400000,
    investment: 'Medium',
    idealFor: 'Events, colleges, parks',
    features: ['Mobility', 'Street reach', 'Low fixed cost'],
  },
  {
    id: 8,
    title: 'Express Counter in Shared Space',
    image: '../images/franchise.jpg',
    space: '100-150 sqft',
    price: 150000,
    investment: 'Low',
    idealFor: 'Corporate buildings, food courts',
    features: ['Quick service', 'Low setup cost', 'Shared space rent'],
  },
  {
    id: 9,
    title: 'College/Corporate Cafeteria',
    image: '../images/franchise.jpg',
    space: '200-500 sqft',
    price: 600000,
    investment: 'Medium',
    idealFor: 'Offices, universities',
    features: ['Bulk meals', 'Daily contracts', 'Steady demand'],
  },
  {
    id: 10,
    title: 'Multi Brand Kitchen',
    image: '../images/franchise.jpg',
    space: '400-600 sqft',
    price: 750000,
    investment: 'High',
    idealFor: 'Multi cuisine, delivery hubs',
    features: ['Operate multiple brands', 'Shared resources', 'Centralized delivery'],
  },
];

const Franchisecards= () => {
  const [selectedModel, setSelectedModel] = useState(null);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [investment, setInvestment] = useState('');
  const [space, setSpace] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const modelsPerPage = 6;
  const filteredModels = modelData.filter((model) => {
    const priceOk =
      (!minPrice || model.price >= parseInt(minPrice)) &&
      (!maxPrice || model.price <= parseInt(maxPrice));
    const investmentOk = !investment || model.investment === investment;
    const spaceOk = !space || model.space.includes(space);
    return priceOk && investmentOk && spaceOk;
  });

  const totalPages = Math.ceil(filteredModels.length / modelsPerPage);
  const startIndex = (currentPage - 1) * modelsPerPage;
  const paginatedModels = filteredModels.slice(startIndex, startIndex + modelsPerPage);

  const styles = {
    container: {
      display: 'flex',
      flexWrap: 'wrap',
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      backgroundColor: '#f5f5f5',
      marginTop:'90px',
    },
    sidebar: {
      flex: '1 1 250px',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      backgroundColor: '#fff',
      marginRight: '20px',
      marginBottom: '20px',
      minWidth: '250px',
    },
    contentWrapper: {
      flex: '3 1 600px',
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
    },
    content: {
      display: 'grid',
      gap: '20px',
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
    card: {
      backgroundColor: '#fff',
      border: '1px solid #ddd',
      borderRadius: '10px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    },
    cardImage: {
      width: '100%',
      height: '160px',
      objectFit: 'cover',
    },
    cardBody: {
      padding: '15px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    button: {
      marginTop: '10px',
      padding: '10px',
      backgroundColor: '#007bff',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
    },
    pagination: {
      marginTop: '20px',
      display: 'flex',
      justifyContent: 'center',
      gap: '10px',
      flexWrap: 'wrap',
    },
    pageButton: {
      padding: '8px 12px',
      border: '1px solid #007bff',
      borderRadius: '4px',
      backgroundColor: '#fff',
      cursor: 'pointer',
      color: '#007bff',
    },
    activePage: {
      backgroundColor: '#007bff',
      color: '#fff',
      fontWeight: 'bold',
    },
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: '100vw',
      backgroundColor: '#fff',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '0',
    },
    modalContent: {
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'row',
      padding: '40px 20px',
      overflowY: 'auto',
      position: 'relative',
      backgroundColor: '#fff',
    },
    modalLeft: {
      flex: '1 1 45%',
    },
    modalRight: {
      flex: '1 1 50%',
      paddingLeft: '20px',
    },
    closeButton: {
      position: 'absolute',
      top: '10px',
      right: '20px',
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#333',
      cursor: 'pointer',
    },
    bookButton: {
      marginTop: '20px',
      padding: '12px 20px',
      backgroundColor: 'green',
      color: '#fff',
      fontSize: '16px',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
    },
    secondaryButton: {
      marginTop: '10px',
      padding: '10px 16px',
      backgroundColor: '#f0f0f0',
      border: '1px solid #ccc',
      borderRadius: '6px',
      cursor: 'pointer',
      display: 'inline-block',
      marginRight: '10px',
    },
    label: {
      fontWeight: 'bold',
      marginTop: '10px',
      display: 'block',
    },
    input: {
      width: '100%',
      padding: '8px',
      marginTop: '4px',
      borderRadius: '4px',
      border: '1px solid #ccc',
    },
    select: {
      width: '100%',
      padding: '8px',
      marginTop: '4px',
      borderRadius: '4px',
      border: '1px solid #ccc',
    },
    featureList: {
      marginTop: '10px',
      paddingLeft: '20px',
    },
  };

  return (
    <>
      <div style={styles.container}>
        <div style={styles.sidebar}>
          <h3>Filters</h3>
          <label style={styles.label}>Space Required</label>
          <input type="text" style={styles.input} value={space} onChange={(e) => setSpace(e.target.value)} />
          <label style={styles.label}>Investment Type</label>
          <select style={styles.select} value={investment} onChange={(e) => setInvestment(e.target.value)}>
            <option value="">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <label style={styles.label}>Min Price</label>
          <input type="number" style={styles.input} value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
          <label style={styles.label}>Max Price</label>
          <input type="number" style={styles.input} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        </div>

        <div style={styles.contentWrapper}>
          <div style={styles.content}>
            {paginatedModels.map((model) => (
              <div key={model.id} style={styles.card}>
                <img src={model.image} alt={model.title} style={styles.cardImage} />
                <div style={styles.cardBody}>
                  <h4>{model.title}</h4>
                  <p><strong>Space:</strong> {model.space}</p>
                  <p><strong>Price:</strong> ₹{model.price.toLocaleString()}</p>
                  <button style={styles.button} onClick={() => setSelectedModel(model)}>Know More</button>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.pagination}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                style={{ ...styles.pageButton, ...(currentPage === i + 1 ? styles.activePage : {}) }}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedModel && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <span style={styles.closeButton} onClick={() => setSelectedModel(null)}>&times;</span>
            <div style={styles.modalLeft}>
              <img src={selectedModel.image} alt={selectedModel.title} style={{ width: '100%', borderRadius: '10px' }} />
            </div>
            <div style={styles.modalRight}>
              <h2>{selectedModel.title}</h2>
              <p><strong>Ideal For:</strong> {selectedModel.idealFor}</p>
              <p><strong>Space Required:</strong> {selectedModel.space}</p>
              <p><strong>Investment:</strong> {selectedModel.investment}</p>
              <h4>Features:</h4>
              <ul style={styles.featureList}>
                {selectedModel.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
              <button style={styles.bookButton}>Book Now</button>
              <div style={{ marginTop: '20px' }}>
                <button style={styles.secondaryButton}>📞 Call Us</button>
                <button style={styles.secondaryButton}>🌐 Visit Website</button>
              </div>
              <div style={{ marginTop: '40px', borderTop: '1px solid #ccc', paddingTop: '20px', fontSize: '14px', textAlign: 'center', color: '#333' }}>
                <img src="https://via.placeholder.com/50x50?text=IIA" alt="Logo" style={{ verticalAlign: 'middle', marginRight: '10px' }} />
                <span>Copyright © 2024, All Rights Reserved To HUNGER FRIED </span>
                <a href="#" style={{ color: 'orange', marginLeft: '8px' }}>Terms of Use</a> |
                <a href="#" style={{ color: 'orange', marginLeft: '8px' }}>Privacy</a>
                <a href="#" style={{ color: 'orange', marginLeft: '8px' }}>Environmental Policy</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Franchisecards;