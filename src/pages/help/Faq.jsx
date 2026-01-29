import React, {useState} from 'react';
import styles from './Faq.module.css';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqItems = [
    {
      question: 'What is CSPEN and what does it stand for?',
      answer:
        "CSPEN stands for Civil Society Parliamentary Engagement Network. It's a network of civil society organizations established to strengthen engagement between civil society and the Parliament of Kenya. Our mission is to facilitate evidence-based advocacy, capacity building, and inclusive dialogue."
    },
    {
      question: 'Who can join CSPEN?',
      answer:
        'Any registered civil society organization working in Kenya can apply to join CSPEN. We welcome organizations focused on governance, human rights, social justice, development, and any other areas that intersect with parliamentary work. Both national and grassroots organizations are encouraged to join.'
    },
    {
      question: 'How does CSPEN engage with Parliament?',
      answer:
        'CSPEN engages with Parliament through multiple channels including: submitting memoranda on proposed legislation, participating in committee hearings, organizing capacity-building sessions for parliamentarians and staff, facilitating public participation forums, and providing evidence-based research to inform legislative processes.'
    },
    {
      question: 'What are the membership requirements and fees?',
      answer:
        "Membership is open to registered CSOs in good standing. There are no membership fees. Requirements include: valid registration certificate, active engagement in governance issues, commitment to CSPEN's values, and participation in network activities. Application is through our membership committee."
    },
    {
      question: 'How can I stay updated on CSPEN activities?',
      answer:
        'You can stay updated through our monthly newsletter, following us on social media platforms, attending our quarterly general meetings, subscribing to our website updates, and joining our WhatsApp groups for specific interest areas. We also publish regular reports and policy briefs.'
    },
    {
      question: 'Does CSPEN provide funding for member organizations?',
      answer:
        "CSPEN does not directly provide funding to member organizations. However, we facilitate access to resources, grant opportunities, and partnerships. We also organize fundraising training and provide letters of support for members' funding applications related to parliamentary engagement work."
    },
    {
      question: 'How does CSPEN ensure accountability and transparency?',
      answer:
        'CSPEN maintains accountability through: annual general meetings with financial reports, independent audits, published annual reports, transparent decision-making processes, conflict of interest policies, and an elected steering committee that serves fixed terms with regular reporting to members.'
    },
    {
      question: 'Can individuals participate in CSPEN activities?',
      answer:
        'While CSPEN primarily works with organizations, individuals can participate in certain activities such as public forums, training sessions, and research initiatives. Individuals can also subscribe to our publications and attend open events. For formal engagement, individuals are encouraged to join through member organizations.'
    },
    {
      question: 'How does CSPEN handle different viewpoints among members?',
      answer:
        'CSPEN values diversity of thought and operates on consensus-building principles. We have established mechanisms for dialogue, mediation, and decision-making that respect different viewpoints. Our focus remains on areas of common interest while acknowledging differences in approach or perspective.'
    },
    {
      question: 'What impact has CSPEN made so far?',
      answer:
        'CSPEN has contributed to: improved public participation in legislative processes, enhanced collaboration between CSOs and parliamentary committees, capacity building for over 100 parliamentary staff, submission of over 50 policy briefs and memoranda, and successful advocacy on key governance reforms in Kenya.'
    },
    {
      question: 'How can I submit input on proposed legislation?',
      answer:
        'You can submit input through our online portal, by emailing submissions@cspen.org, or by participating in our organized stakeholder consultations. We consolidate inputs from members and present them to relevant parliamentary committees with proper attribution to contributing organizations.'
    },
    {
      question: 'Does CSPEN work with county assemblies?',
      answer:
        'Yes, CSPEN has a County Engagement Program that works with county assemblies across Kenya. We facilitate similar engagement at the county level, including capacity building for county assembly members and staff, public participation support, and promoting inter-county learning exchanges.'
    }
  ];

  return (
    <div className={styles.container}>
      {/* Header Section */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Frequently Asked Questions</h1>
          <div className={styles.titleDivider}></div>
          <p className={styles.subtitle}>
            Find answers to common questions about CSPEN, our work, membership,
            and how we engage with Parliament and civil society.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.faqContainer}>
          {/* FAQ Stats */}
          <div className={styles.statsSection}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>12</div>
              <div className={styles.statLabel}>Common Questions</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Member Organizations</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>100+</div>
              <div className={styles.statLabel}>Policy Engagements</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className={styles.searchContainer}>
            <div className={styles.searchIcon}>🔍</div>
            <input
              type="text"
              placeholder="Search questions or keywords..."
              className={styles.searchInput}
            />
          </div>

          {/* FAQ Accordion */}
          <div className={styles.accordion}>
            {faqItems.map((item, index) => (
              <div
                key={index}
                className={`${styles.accordionItem} ${openIndex === index ? styles.active : ''}`}
              >
                <button
                  className={styles.accordionHeader}
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={openIndex === index}
                >
                  <div className={styles.questionContent}>
                    <span className={styles.questionNumber}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.questionText}>{item.question}</span>
                  </div>
                  <span className={styles.accordionIcon}>
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>

                <div
                  className={styles.accordionContent}
                  style={{
                    maxHeight: openIndex === index ? '500px' : '0',
                    opacity: openIndex === index ? '1' : '0'
                  }}
                >
                  <div className={styles.answerContent}>
                    <div className={styles.answerDecoration}></div>
                    <p className={styles.answerText}>{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className={styles.contactSection}>
            <div className={styles.contactCard}>
              <div className={styles.contactIcon}>❓</div>
              <h3 className={styles.contactTitle}>Still have questions?</h3>
              <p className={styles.contactText}>
                Can't find what you're looking for? Our team is ready to help
                you with any additional questions or clarifications you might
                need.
              </p>
              <div className={styles.contactButtons}>
                <button className={styles.contactButton}>
                  <span>Contact Support</span>
                  <span className={styles.buttonArrow}>→</span>
                </button>
                <button className={styles.emailButton}>
                  <span>Email Us</span>
                  <span className={styles.buttonArrow}>↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Quick Links */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarCard}>
            <h3 className={styles.sidebarTitle}>Quick Links</h3>
            <ul className={styles.quickLinks}>
              <li className={styles.quickLinkItem}>
                <a href="/membership" className={styles.quickLink}>
                  <span className={styles.linkIcon}>📋</span>
                  Membership Application
                </a>
              </li>
              <li className={styles.quickLinkItem}>
                <a href="/resources" className={styles.quickLink}>
                  <span className={styles.linkIcon}>📚</span>
                  Resources & Publications
                </a>
              </li>
              <li className={styles.quickLinkItem}>
                <a href="/calendar" className={styles.quickLink}>
                  <span className={styles.linkIcon}>📅</span>
                  Events Calendar
                </a>
              </li>
              <li className={styles.quickLinkItem}>
                <a href="/contact" className={styles.quickLink}>
                  <span className={styles.linkIcon}>✉️</span>
                  Contact Directory
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.sidebarCard}>
            <h3 className={styles.sidebarTitle}>Related Resources</h3>
            <div className={styles.resourceLinks}>
              <a href="/faq/membership" className={styles.resourceLink}>
                Membership FAQ
              </a>
              <a href="/faq/parliamentary" className={styles.resourceLink}>
                Parliamentary Engagement Guide
              </a>
              <a href="/faq/process" className={styles.resourceLink}>
                Legislative Process Overview
              </a>
              <a href="/faq/glossary" className={styles.resourceLink}>
                CSPEN Glossary of Terms
              </a>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer Note */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p className={styles.footerText}>
            <strong>Last updated:</strong> November 2024 •
            <strong> Questions?</strong> Email info@cspen.org
          </p>
          <div className={styles.footerPattern}>
            {Array.from({length: 6}).map((_, i) => (
              <div key={i} className={styles.footerDot}></div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Faq;
