import React from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaShareAlt,
  FaTwitter,
  FaFacebook,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
  FaShippingFast,
  FaHistory,
  FaHeart,
  FaShoppingCart,
  FaWhatsapp,
  FaGlobeAsia
} from "react-icons/fa";

const ContactSection = () => {
  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        {/* Header Section */}
        <div style={styles.header}>
          <h2 style={styles.title}>Get In Touch With Us</h2>
          <p style={styles.subtitle}>
            We're here to serve you with the freshest seafood experience
          </p>
        </div>

        {/* Business Profile Section */}
        <div style={styles.profileSection}>
          <div style={styles.profileCard}>
            <div style={styles.profileHeader}>
              <h3 style={styles.profileTitle}>ARK & ASR SEA FOODS</h3>
              <p style={styles.profileTagline}>Supplying Quality Since 2006</p>
            </div>
            <div style={styles.profileContent}>
              <div style={styles.profileItem}>
                <FaHistory style={styles.profileIcon} />
                <div>
                  <h4 style={styles.profileSubtitle}>Our Journey</h4>
                  <p style={styles.profileText}>
                    Before launching our online business, we proudly supplied fresh seafood to 
                    markets across India including Ongole, Vijayawada, Guntur, Hyderabad, Kerala, 
                    Pune, Chennai, Bangalore, Howrah, Delhi, and Mumbai.
                  </p>
                </div>
              </div>
              <div style={styles.profileItem}>
                <FaShippingFast style={styles.profileIcon} />
                <div>
                  <h4 style={styles.profileSubtitle}>Direct Online Sales</h4>
                  <p style={styles.profileText}>
                    To make our products more accessible and affordable, we've now started 
                    direct online sales—bringing quality seafood to your doorstep at reasonable prices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information Boxes */}
        <div style={styles.infoBoxes}>
          {/* Address Box */}
          <div style={styles.infoBox}>
            <div style={styles.iconWrapper}>
              <FaMapMarkerAlt style={styles.icon} />
            </div>
            <h3 style={styles.infoTitle}>Business Address</h3>
            <p style={styles.infoText}>
              D.No: 10-81, Giripuram, Tallapalem Panchayati<br />
              Machilipatnam Mandal, Krishna District – 521001
            </p>
            <div style={styles.branchInfo}>
              <strong>📍 Hyderabad Branch:</strong><br />
              Kukatpally, KPHB Colony, Hyderabad, Telangana - 500072
            </div>
          </div>

          {/* Contact Numbers Box */}
          <div style={styles.infoBox}>
            <div style={styles.iconWrapper}>
              <FaPhone style={styles.icon} />
            </div>
            <h3 style={styles.infoTitle}>Contact Numbers</h3>
            
            <div style={styles.contactGroup}>
              <h4 style={styles.contactSubtitle}>👨‍💼 Proprietors:</h4>
              <div style={styles.contactItem}>
                <strong>Bommidi Satyanarayana</strong><br />
                📞 91827 14798
              </div>
              <div style={styles.contactItem}>
                <strong>Bommidi Rithvik</strong><br />
                📞 99898 25768, 93477 25768
              </div>
            </div>

            <div style={styles.contactGroup}>
              <h4 style={styles.contactSubtitle}>🌐 Online Operations – Hyderabad:</h4>
               <div style={styles.contactItem}>📞 63031 82629</div>
              <div style={styles.contactItem}>📞 97011 55444</div>
              <div style={styles.contactItem}> 📞 96031 03943</div>
              <div style={styles.contactItem}>📞 63050 37220</div>
             
            </div>
          </div>

          {/* Email & Online Box */}
          <div style={styles.infoBox}>
            <div style={styles.iconWrapper}>
              <FaEnvelope style={styles.icon} />
            </div>
            <h3 style={styles.infoTitle}>Email & Online</h3>
            <p style={styles.infoText}>
              <strong>Email:</strong><br />
              <a href="mailto:arkasrseafoods@gmail.com" style={styles.link}>
                arkasrseafoods@gmail.com
              </a>
            </p>
            <p style={styles.infoText}>
              <strong>Website:</strong><br />
              <a href="https://www.arkandasrseafoods.com" style={styles.link}>
                www.arkandasrseafoods.com
              </a>
            </p>
            <div style={styles.features}>
              <div style={styles.featureItem}>
                <FaWhatsapp style={styles.featureIcon} />
                <span>WhatsApp Available</span>
              </div>
              <div style={styles.featureItem}>
                <FaGlobeAsia style={styles.featureIcon} />
                <span>Telugu/English/ Hindi Support</span>
              </div>
            </div>
          </div>

          {/* Social Media & Services Box */}
          <div style={styles.infoBox}>
            <div style={styles.iconWrapper}>
              <FaShareAlt style={styles.icon} />
            </div>
            <h3 style={styles.infoTitle}>Connect & Services</h3>
            
            {/* <div style={styles.socialIcons}>
              <FaFacebook style={styles.socialIcon} />
              <FaInstagram style={styles.socialIcon} />
              <FaTwitter style={styles.socialIcon} />
              <FaYoutube style={styles.socialIcon} />
              <FaLinkedin style={styles.socialIcon} />
            </div> */}

            <div style={styles.services}>
              <h4 style={styles.servicesTitle}>Our Services:</h4>
              <div style={styles.serviceItem}>
                <FaShoppingCart style={styles.serviceIcon} />
                <span>Wholesale • Retail • Bulk Orders</span>
              </div>
              <div style={styles.serviceItem}>
                <FaShippingFast style={styles.serviceIcon} />
                <span>Online Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Section */}
        {/* <div style={styles.ctaSection}>
          <div style={styles.ctaCard}>
            <FaHeart style={styles.ctaIcon} />
            <h3 style={styles.ctaTitle}>Thank You for Choosing Us!</h3>
            <p style={styles.ctaText}>
              We are committed to delivering quality, trust, and timely service across 
              Machilipatnam, Vijayawada, Guntur, Bangalore, Hyderabad, and surrounding areas.
            </p>
            <div style={styles.ctaHighlight}>
              <strong>📞 For bookings, bulk orders, or delivery coordination, please contact our team.</strong><br />
              We're happy to assist you with fresh, dressed seafood—delivered with care.
            </div>
          </div>
        </div> */}

        {/* Map & Contact Form Section */}
        <div style={styles.contactContent}>
          <div style={styles.contactMap}>
            <h3 style={styles.sectionTitle}>Find Us Here</h3>
          <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.324729564262!2d81.139328!3d16.187676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a2b9d6f8f2f7f%3A0x5e89c13fb9a0a403!2sTallapalem%2C%20Machilipatnam%2C%20Krishna%20District%2C%20Andhra%20Pradesh%20521001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              style={styles.map}
              allowFullScreen=""
              loading="lazy"
              title="Google Map"
            ></iframe>
          </div>

          <div style={styles.contactForm}>
            <h3 style={styles.sectionTitle}>Send Us a Message</h3>
            <input type="text" placeholder="Your Name" style={styles.input} />
            <input type="email" placeholder="Your Email" style={styles.input} />
            <input type="text" placeholder="Subject" style={styles.input} />
            <textarea placeholder="Your Message" style={styles.textarea} rows="5"></textarea>
            <button style={styles.sendButton}>Send Message</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: "100%",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
    boxSizing: "border-box",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: "50px",
  },
  title: {
    fontSize: "42px",
    fontWeight: "bold",
    marginBottom: "15px",
    background: "linear-gradient(45deg, #16c4c4, #ff6b35)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  subtitle: {
    fontSize: "18px",
    color: "#666",
    maxWidth: "600px",
    margin: "0 auto",
    lineHeight: "1.6",
  },
  profileSection: {
    marginBottom: "50px",
  },
  profileCard: {
    background: "white",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    border: "1px solid #e0e0e0",
  },
  profileHeader: {
    textAlign: "center",
    marginBottom: "30px",
    borderBottom: "2px solid #16c4c4",
    paddingBottom: "20px",
  },
  profileTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "8px",
  },
  profileTagline: {
    fontSize: "18px",
    color: "#16c4c4",
    fontWeight: "600",
  },
  profileContent: {
    display: "grid",
    gap: "30px",
  },
  profileItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "20px",
  },
  profileIcon: {
    fontSize: "24px",
    color: "#16c4c4",
    marginTop: "5px",
    flexShrink: 0,
  },
  profileSubtitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "10px",
  },
  profileText: {
    fontSize: "16px",
    color: "#666",
    lineHeight: "1.7",
    margin: 0,
  },
  infoBoxes: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
    marginBottom: "50px",
  },
  infoBox: {
    background: "white",
    borderRadius: "15px",
    padding: "30px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
    border: "1px solid #f0f0f0",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  infoBoxHover: {
    transform: "translateY(-5px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  },
  iconWrapper: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "80px",
  height: "80px",
  borderRadius: "50%",
  background: "linear-gradient(135deg, #ff6b35, #16c4c4)",
  margin: "0 auto 20px auto",   // center horizontally
},

icon: {
  fontSize: "35px",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
},

  
  infoTitle: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "15px",
    textAlign: "center",
  },
  infoText: {
    fontSize: "15px",
    color: "#555",
    lineHeight: "1.6",
    marginBottom: "15px",
  },
  branchInfo: {
    background: "#fff8f6",
    padding: "12px",
    borderRadius: "8px",
    borderLeft: "4px solid #16c4c4",
    fontSize: "14px",
    color: "#666",
    marginTop: "15px",
  },
  contactGroup: {
    marginBottom: "20px",
  },
  contactSubtitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#16c4c4",
    marginBottom: "10px",
  },
  contactItem: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "8px",
    paddingLeft: "10px",
  },
  link: {
    color: "#16c4c4",
    textDecoration: "none",
    fontWeight: "500",
  },
  features: {
    marginTop: "20px",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "8px",
    fontSize: "14px",
    color: "#555",
  },
  featureIcon: {
    color: "#25D366",
    fontSize: "16px",
  },
  socialIcons: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    margin: "20px 0",
  },
  socialIcon: {
    fontSize: "22px",
    color: "#16c4c4",
    cursor: "pointer",
    transition: "transform 0.3s ease",
  },
  socialIconHover: {
    transform: "scale(1.2)",
  },
  services: {
    marginTop: "20px",
  },
  servicesTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "10px",
  },
  serviceItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "8px",
    fontSize: "14px",
    color: "#555",
  },
  serviceIcon: {
    color: "#16c4c4",
    fontSize: "14px",
  },
  ctaSection: {
    marginBottom: "50px",
  },
  ctaCard: {
    background: "linear-gradient(135deg, #16c4c4, #ff6b35)",
    borderRadius: "20px",
    padding: "40px",
    textAlign: "center",
    color: "white",
    boxShadow: "0 10px 30px rgba(235, 61, 0, 0.3)",
  },
  ctaIcon: {
    fontSize: "40px",
    marginBottom: "20px",
  },
  ctaTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  ctaText: {
    fontSize: "16px",
    lineHeight: "1.7",
    marginBottom: "20px",
    opacity: 0.9,
  },
  ctaHighlight: {
    background: "rgba(255,255,255,0.1)",
    padding: "20px",
    borderRadius: "10px",
    fontSize: "15px",
    lineHeight: "1.6",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  contactContent: {
    display: "grid",
    // gridTemplateColumns: "1fr 1fr",
    gap: "40px",
    alignItems: "start",
  },
  sectionTitle: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "20px",
  },
  map: {
    width: "100%",
    height: "400px",
    border: "none",
    borderRadius: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
  },
  contactForm: {
    background: "white",
    borderRadius: "15px",
    padding: "30px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    marginBottom: "15px",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "16px",
    boxSizing: "border-box",
    transition: "border-color 0.3s ease",
  },
  inputFocus: {
    borderColor: "#16c4c4",
    outline: "none",
  },
  textarea: {
    width: "100%",
    padding: "12px 15px",
    marginBottom: "20px",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "16px",
    boxSizing: "border-box",
    resize: "vertical",
    transition: "border-color 0.3s ease",
    fontFamily: "inherit",
  },
  sendButton: {
    width: "100%",
    background: "linear-gradient(135deg, #16c4c4, #ff6b35)",
    color: "white",
    border: "none",
    padding: "15px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  sendButtonHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 5px 15px rgba(235, 61, 0, 0.4)",
  },
};

// Add media queries for responsiveness
const mediaQueries = `
  @media (max-width: 768px) {
    .contact-content {
      grid-template-columns: 1fr;
      gap: 30px;
    }
    
    .info-boxes {
      grid-template-columns: 1fr;
    }
    
    .profile-card {
      padding: 25px;
    }
    
    .profile-item {
      flex-direction: column;
      text-align: center;
      gap: 15px;
    }
    
    .title {
      font-size: 32px;
    }
    
    .cta-card {
      padding: 30px 20px;
    }
  }
  
  @media (max-width: 480px) {
    .container {
      padding: 40px 15px;
    }
    
    .title {
      font-size: 28px;
    }
    
    .profile-card,
    .info-box,
    .contact-form {
      padding: 20px;
    }
    
    .icon-wrapper {
      width: 60px;
      height: 60px;
    }
    
    .icon {
      font-size: 24px;
    }
  }
`;

// Add the media queries to the document
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = mediaQueries;
  document.head.appendChild(style);
}

export default ContactSection;