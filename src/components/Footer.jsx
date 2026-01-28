import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const currentYear = new Date().getFullYear();

  // Navigation links
  const navLinks = [
    {path: '/', label: 'Home'},
    {path: 'about', label: 'About'},
    {path: 'advocacy', label: 'Advocacy'},
    {path: 'contact', label: 'Contact'}
  ];

  // Social media links
  const socialLinks = [
    {
      icon: <FaFacebookF />,
      url: 'https://facebook.com/cspen',
      label: 'Facebook'
    },
    {icon: <FaTwitter />, url: 'https://twitter.com/cspen', label: 'Twitter'},
    {
      icon: <FaLinkedinIn />,
      url: 'https://linkedin.com/company/cspen',
      label: 'LinkedIn'
    }
  ];

  // Contact information
  const contactInfo = [
    {icon: <FaEnvelope />, text: 'info@cspen.org'},
    {icon: <FaPhone />, text: '+254 700 000 000'},
    {icon: <FaMapMarkerAlt />, text: 'Parliament Buildings, Nairobi'}
  ];

  // Show back to top button when scrolling
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className={styles.footer}>
      {/* Main Footer Content */}
      <div className={styles.footerMain}>
        <div className={styles.container}>
          {/* Logo Section */}
          <div className={styles.logoSection}>
            <div className={styles.logo}>
              <span className={styles.logoText}>CSPEN</span>
              <div className={styles.logoSubtitle}>
                Civil Society Parliamentary Engagement Network
              </div>
            </div>

            {/* Social Media Links */}
            <div className={styles.socialSection}>
              <h4 className={styles.socialTitle}>Connect With Us</h4>
              <div className={styles.socialLinks}>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialIcon}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className={styles.navSection}>
            <h4 className={styles.sectionTitle}>Navigation</h4>
            <nav className={styles.navLinks}>
              {navLinks.map((link, index) => (
                <Link key={index} to={link.path} className={styles.navLink}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Information */}
          <div className={styles.contactSection}>
            <h4 className={styles.sectionTitle}>Contact Information</h4>
            <div className={styles.contactInfo}>
              {contactInfo.map((item, index) => (
                <div key={index} className={styles.contactItem}>
                  <span className={styles.contactIcon}>{item.icon}</span>
                  <span className={styles.contactText}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.footerBottom}>
        <div className={styles.container}>
          <div className={styles.copyright}>
            <p>&copy; {currentYear} CSPEN. All Rights Reserved</p>
            <div className={styles.legalLinks}>
              <Link to="/privacy" className={styles.legalLink}>
                Privacy Policy
              </Link>
              <span className={styles.separator}>|</span>
              <Link to="/terms" className={styles.legalLink}>
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        className={`${styles.backToTop} ${isVisible ? styles.visible : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
