import React, {useState, useEffect, useRef} from 'react';
import styles from './Home.module.css';
import {Link} from 'react-router-dom';
import {Pagination} from "@heroui/pagination";

// Replace with your actual image paths
import heroImage from '../assets/cspen.jpg';

const Home = () => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const textArray = ['Welcome to CSPEN'];
  const textComplete = useRef(false);

  const typingRef = useRef();
  const sectionRefs = useRef([]);

  // Typing effect for hero heading - only types once on loading
  useEffect(() => {
    if (textComplete.current) return;

    const currentText = textArray[0];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentText.substring(0, textIndex + 1));
        setTextIndex((prev) => prev + 1);

        if (textIndex === currentText.length - 1) {
          textComplete.current = true;
        }
      }
    };

    typingRef.current = setTimeout(handleTyping, 100);

    return () => clearTimeout(typingRef.current);
  }, [textIndex, isDeleting]);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBackground}>
          <div className={styles.heroOverlay}></div>
          <img
            src={heroImage}
            alt="CSPEN Hero"
            className={styles.heroBgImage}
          />

          {/* Floating elements */}
          <div className={styles.floatingElements}>
            <div className={styles.floatingCircle1}></div>
            <div className={styles.floatingCircle2}></div>
            <div className={styles.floatingSquare1}></div>
            <div className={styles.floatingSquare2}></div>
          </div>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <div className={styles.heroHeadingContainer}>
              <h1 className={styles.heroHeading}>
                <span className={styles.typingText}>{displayText}</span>
                <span className={styles.cursor}>|</span>
              </h1>
            </div>

            <div className={styles.heroSubtitleContainer}>
              <p className={styles.heroSubtitle}>
                <strong className={styles.csHighlight}>CSPEN</strong> stands for
                <span className={styles.csFull}>
                  {' '}
                  Civil Society Parliamentary Engagement Network
                </span>
                . A network of civil society organisations established to
                strengthen engagement between civil society and the Parliament
                of Kenya.
              </p>
            </div>

            <div className={styles.heroButtons}>
              <Link to="about">
                <button className={`${styles.ctaButton} ${styles.primary}`}>
                  Learn More
                  <span className={styles.buttonArrow}>→</span>
                </button>
              </Link>
              <Link to="contact">
                <button className={`${styles.ctaButton} ${styles.secondary}`}>
                  Get Involved
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={styles.scrollIndicator}>
          <div className={styles.scrollText}>Scroll to explore</div>
          <div className={styles.scrollLine}></div>
        </div>
      </section>

      {/* Our Work Section */}
      <section
        ref={(el) => (sectionRefs.current[0] = el)}
        className={styles.ourWorkSection}
      >
        <div className={styles.sectionHeader}>
          <div className={styles.titleDecoration}>
            <span className={styles.titleLine}></span>
            <h2 className={styles.sectionTitle}>Our Work</h2>
            <span className={styles.titleLine}></span>
          </div>
          <p className={styles.sectionSubtitle}>
            The main objectives of the network include:
          </p>
        </div>

        <div className={styles.workGrid}>
          <div className={styles.workCard}>
            <div className={styles.cardNumber}>01</div>
            <h3 className={styles.cardTitle}>
              Strengthening engagement between civil society and Parliament
            </h3>
            <p className={styles.cardText}>
              Bring CSOs together as a coordinated platform to support
              parliamentary processes and help parliamentarians understand
              citizens' concerns.
            </p>
          </div>

          <div className={styles.workCard}>
            <div className={styles.cardNumber}>02</div>
            <h3 className={styles.cardTitle}>
              Supporting oversight, legislation & representation
            </h3>
            <p className={styles.cardText}>
              Facilitate collaboration between CSOs and parliamentary committees
              so that laws and policies are more reflective of public interest
              and constitutional principles.
            </p>
          </div>

          <div className={styles.workCard}>
            <div className={styles.cardNumber}>03</div>
            <h3 className={styles.cardTitle}>
              Linking citizens with Parliament
            </h3>
            <p className={styles.cardText}>
              Provide mechanisms for citizens (through CSOs) to influence policy
              and legislative issues, improving public participation and
              inclusiveness.
            </p>
          </div>
        </div>

        <div className={styles.sectionFooter}>
          <Link to="advocacy">
            <button className={styles.seeMoreButton}>
              Explore Our Advocacy
              <span className={styles.buttonIcon}>→</span>
            </button>
          </Link>
        </div>
      </section>

      {/* Featured Work Section */}
      <section
        ref={(el) => (sectionRefs.current[1] = el)}
        className={styles.featuredWork}
      >
        <div className={styles.sectionHeader}>
          <div className={styles.titleDecoration}>
            <span className={styles.titleLine}></span>
            <h2 className={styles.sectionTitle}>What We Have Done</h2>
            <span className={styles.titleLine}></span>
          </div>
          <p className={styles.sectionSubtitle}>
            Recent activities and contributions to parliamentary processes
          </p>
        </div>

        <div className={styles.featuredGrid}>
          <div className={styles.featuredCard}>
            <div className={styles.cardDate}>2024</div>
            <div className={styles.cardContent}>
              <h3 className={styles.featuredTitle}>
                CSPEN MEMORANDUM ON THE PROPOSED CONSTITUTION OF KENYA
                (AMENDMENT) (NO.2) BILL, 2024
              </h3>
              <div className={styles.cardTags}>
                <span className={styles.tag}>Constitutional Review</span>
              </div>
            </div>
          </div>

          <div className={styles.featuredCard}>
            <div className={styles.cardDate}>2024</div>
            <div className={styles.cardContent}>
              <h3 className={styles.featuredTitle}>
                POLICY BRIEF ON PUBLIC PARTICIPATION IN LEGISLATIVE PROCESSES
              </h3>
              <div className={styles.cardTags}>
                <span className={styles.tag}>Policy Brief</span>
                <span className={styles.tag}>Legislative</span>
              </div>
            </div>
          </div>

          <div className={styles.featuredCard}>
            <div className={styles.cardDate}>2024</div>
            <div className={styles.cardContent}>
              <h3 className={styles.featuredTitle}>
                ANNUAL REPORT: CIVIL SOCIETY ENGAGEMENT WITH PARLIAMENT
                2023-2024
              </h3>
              <div className={styles.cardTags}>
                <span className={styles.tag}>Annual Report</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        ref={(el) => (sectionRefs.current[2] = el)}
        className={styles.aboutSection}
      >
        <div className={styles.aboutContent}>
          <div className={styles.aboutText}>
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} ${styles.whiteTitle}`}>
                Our Mission
              </h2>
            </div>
            <p className={styles.missionText}>
              To bring CSOs together as a coordinated platform to support
              parliamentary processes and help parliamentarians understand
              citizens' concerns through evidence-based advocacy, capacity
              building, and inclusive dialogue.
            </p>
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <h3 className={styles.statNumber}>50+</h3>
                <p className={styles.statLabel}>Member Organizations</p>
              </div>
              <div className={styles.statItem}>
                <h3 className={styles.statNumber}>100+</h3>
                <p className={styles.statLabel}>Policy Engagements</p>
              </div>
              <div className={styles.statItem}>
                <h3 className={styles.statNumber}>30+</h3>
                <p className={styles.statLabel}>Parliamentary Committees</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>
            Join Us in Strengthening Democracy
          </h2>
          <p className={styles.ctaText}>
            Become part of the network that bridges civil society and parliament
            for better governance and public participation.
          </p>
          <div className={styles.ctaButtons}>
            <Link to="contact">
              <button className={`${styles.ctaButton} ${styles.primary}`}>
                Contact Us
              </button>
            </Link>
            <Link to="resources">
              <button className={`${styles.ctaButton} ${styles.outline}`}>
                View Resources
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
