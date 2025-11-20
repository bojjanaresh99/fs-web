

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../Images/seafood/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    const handleScroll = () => setScrolled(window.scrollY > 10);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ⭐ Scroll to top when changing page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const navItems = [
    { name: "WHO WE ARE", path: "/about" },
    { name: "PRODUCTS", path: "/menu" },
    { name: "CONTACT US", path: "/contact" },
  ];

  return (
    <nav style={{ ...styles.navbar, ...(scrolled ? styles.navScrolled : {}) }}>
      
      {/* LEFT - LOGO */}
      <div style={styles.leftSection}>
        <Link to="/" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="Logo" style={styles.logoImg} />
        </Link>
      </div>

      {/* MOBILE MENU ICON */}
      {isMobile && (
        <div style={styles.menuIcon} onClick={toggleMenu}>
          {isOpen ? <FaTimes size={25} color="#fff" /> : <FaBars size={25} color="#fff" />}
        </div>
      )}

      {/* DESKTOP NAV LINKS */}
      {!isMobile && (
        <div style={styles.centerWrapper}>
          <ul style={styles.navLinksCenter}>
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  style={{
                    ...styles.link,
                    ...(location.pathname === item.path ? styles.activeLink : {}),
                  }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* RIGHT - SOCIAL ICONS (DESKTOP) */}
      {!isMobile && (
        <div style={styles.socialIconsDesktop}>
          {socialIcons()}
        </div>
      )}

      {/* MOBILE MENU - SMALL BUTTONS BELOW NAVBAR */}
      {isMobile && isOpen && (
        <div style={styles.mobileMenuContainer}>
          <div style={styles.mobileMenuContent}>
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                style={{
                  ...styles.mobileLink,
                  ...(location.pathname === item.path ? styles.mobileActiveLink : {}),
                }}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {/* SOCIAL ICONS IN MOBILE MENU */}
            <div style={styles.socialIconsMobile}>
              {socialIcons()}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

/* SOCIAL ICONS FUNCTION */
const socialIcons = () => (
  <>
    <a href="https://www.facebook.com/profile.php?id=61583358616792" target="_blank" rel="noopener noreferrer" style={styles.iconCircle}>
      <i className="bi bi-facebook"></i>
    </a>
    <a href="https://www.instagram.com/nexseaonwheels/" target="_blank" rel="noopener noreferrer" style={styles.iconCircle}>
      <i className="bi bi-instagram"></i>
    </a>
    <a href="https://youtube.com/@ark_asrseafoods?si=Jul8nmpUfS5_5UBc" target="_blank" rel="noopener noreferrer" style={styles.iconCircle}>
      <i className="bi bi-youtube"></i>
    </a>
    {/* <a
      onClick={() => {
        const number = prompt("Choose WhatsApp Number:\n1. 9989825768\n2. 6303182629");

        let finalNumber = "";
        if (number === "1") finalNumber = "9989825768";
        else if (number === "2") finalNumber = "6303182629";
        else {
          alert("Invalid choice!");
          return;
        }

        const message = "I need more information";
        const url = `https://wa.me/${finalNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");
      }}
      style={styles.iconCircle}
    >
      <i className="bi bi-whatsapp"></i>
    </a> */}

    <a
  onClick={() => {
    const finalNumber = "9989825768"; // Direct number
    const message = "I need more information";
    const url = `https://wa.me/${finalNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }}
  style={styles.iconCircle}
>
  <i className="bi bi-whatsapp"></i>
</a>

  </>
);

const styles = {
  navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 25px",
    background: "linear-gradient(45deg, rgb(19, 162, 195), rgb(36, 97, 110))",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: "95px",
    zIndex: 1000,
    boxSizing: "border-box",
  },

  navScrolled: {
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
  },

  leftSection: {
    display: "flex",
    alignItems: "center",
    zIndex: 1002,
  },

  logoImg: {
    height: "55px",
  },

  /* ⭐ CENTER NAV LINKS FIXED TO PERFECT CENTER */
  centerWrapper: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 1001,
  },

  navLinksCenter: {
    display: "flex",
    listStyle: "none",
    gap: "35px",
    alignItems: "center",
    justifyContent: "center",
    margin: 0,
    padding: 0,
  },

  link: {
    textDecoration: "none",
    backgroundImage: "linear-gradient(to right, white)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontSize: "19px",
    fontWeight: "800",
    textTransform: "uppercase",
    transition: "all 0.3s ease",
    display: "block",
  },

  activeLink: {
    borderBottom: "3px solid gold",
    paddingBottom: "3px",
  },

  /* MOBILE MENU - SMALL BUTTONS BELOW NAVBAR */
  mobileMenuContainer: {
    position: "fixed",
    top: "95px",
    left: 0,
    right: 0,
    height:"500px",
    background: "linear-gradient(135deg, rgb(19, 162, 195), rgb(36, 97, 110))",
    width: "100%",
    padding: "15px 20px",
    zIndex: 999,
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    borderTop: "1px solid rgba(255,255,255,0.2)",
  },

  mobileMenuContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    width: "100%",
  },

  mobileLink: {
    fontSize: "16px",
    fontWeight: "600",
    color: "white",
    textDecoration: "none",
    textTransform: "uppercase",
    padding: "10px 20px",
    width: "100%",
    maxWidth: "250px",
    textAlign: "center",
    borderRadius: "8px",
    transition: "all 0.3s ease",
    border: "1px solid rgba(255,255,255,0.3)",
    backgroundColor: "rgba(255,255,255,0.1)",
  },

  mobileActiveLink: {
    backgroundColor: "rgba(255,255,255,0.2)",
    border: "1px solid gold",
    transform: "scale(1.02)",
    boxShadow: "0 2px 8px rgba(255,215,0,0.3)",
  },

  socialIconsDesktop: {
    display: "flex",
    gap: "15px",
    marginLeft: "auto",
    zIndex: 1001,
  },

  socialIconsMobile: {
    display: "flex",
    gap: "15px",
    marginTop: "15px",
    justifyContent: "center",
    width: "100%",
    padding: "10px 0",
  },

  iconCircle: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    backgroundColor: "#fff",
    display: "flex",
    color: "black",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  },

  menuIcon: {
    display: "block",
    cursor: "pointer",
    zIndex: 1002,
    padding: "10px",
  },
};

export default Navbar;