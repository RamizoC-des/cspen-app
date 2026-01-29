import React from 'react';
import {Link} from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Background Elements */}
        <div className={styles.backgroundShapes}>
          <div className={styles.greenCircle}></div>
          <div className={styles.redCircle}></div>
          <div className={styles.greenSquare}></div>
          <div className={styles.redSquare}></div>
        </div>

        {/* Main Content */}
        <div className={styles.errorContent}>
          <div className={styles.errorNumber}>
            <span className={styles.digit}>4</span>
            <div className={styles.zeroContainer}>
              <div className={styles.zeroRing}></div>
              <div className={styles.zeroGlow}></div>
            </div>
            <span className={styles.digit}>4</span>
          </div>

          <div className={styles.textContent}>
            <h1 className={styles.title}>Page Not Found</h1>
            <div className={styles.divider}></div>
            <p className={styles.message}>
              The page you're looking for doesn't exist or has been moved. Let's
              get you back to where you need to be.
            </p>
          </div>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <Link to="/" className={styles.homeButton}>
              <span className={styles.buttonText}>Back to Home</span>
              <span className={styles.arrow}>↗</span>
            </Link>
            <button
              onClick={() => window.history.back()}
              className={styles.backButton}
            >
              <span className={styles.buttonText}>Go Back</span>
              <span className={styles.backArrow}>↩</span>
            </button>
          </div>

          {/* Decorative Elements */}
          <div className={styles.decorativeElements}>
            <div className={styles.lineGroup}>
              <div className={styles.line}></div>
              <div className={styles.dot}></div>
              <div className={styles.line}></div>
            </div>
          </div>

          {/* Help Text */}
          <div className={styles.helpSection}>
            <p className={styles.helpText}>
              Need assistance?{' '}
              <Link to="/contact" className={styles.contactLink}>
                Contact Support
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Decoration */}
        <div className={styles.bottomDecoration}>
          <div className={styles.pattern}>
            {Array.from({length: 8}).map((_, i) => (
              <div key={i} className={styles.patternItem}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
