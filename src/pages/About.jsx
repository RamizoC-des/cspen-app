import React from 'react';
import styles from './About.module.css';

const About = () => {
  const achievementTimeline = [
    {
      year: '2018',
      achievement:
        'CSPEN officially launched with 30 founding member organizations'
    },
    {
      year: '2019',
      achievement:
        'First major parliamentary engagement on the BBI constitutional review process'
    },
    {
      year: '2020',
      achievement:
        'Successfully advocated for virtual public participation during COVID-19'
    },
    {
      year: '2021',
      achievement:
        'Trained 150+ parliamentary staff on public engagement methodologies'
    },
    {
      year: '2022',
      achievement: 'Facilitated 45 CSO submissions on the Finance Bill 2022'
    },
    {
      year: '2023',
      achievement: 'Expanded to county-level engagement with 5 pilot counties'
    },
    {
      year: '2024',
      achievement:
        'Published comprehensive Annual Report on CSO-Parliament engagement'
    }
  ];

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBackground}>
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroPattern}>
            <div className={styles.patternCircle}></div>
            <div className={styles.patternCircle}></div>
            <div className={styles.patternCircle}></div>
          </div>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Strengthening Democracy Through
              <span className={styles.highlight}> Civil Society</span>
              <span className={styles.redDot}>.</span>
            </h1>
            <div className={styles.heroSubtitle}>
              The Civil Society Parliamentary Engagement Network (CSPEN) is a
              coalition of organizations dedicated to enhancing the relationship
              between civil society and Kenya's Parliament for better
              governance, legislation, and public participation.
            </div>
          </div>

          <div className={styles.heroStats}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Member Organizations</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>300+</div>
              <div className={styles.statLabel}>Policy Engagements</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>12</div>
              <div className={styles.statLabel}>Years of Service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className={styles.missionSection}>
        <div className={styles.missionGrid}>
          <div className={styles.missionCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>🎯</div>
              <h2 className={styles.cardTitle}>Our Mission</h2>
            </div>
            <p className={styles.cardContent}>
              To facilitate effective, evidence-based, and inclusive engagement
              between civil society organizations and the Parliament of Kenya,
              promoting transparent governance, accountable leadership, and
              people-centered legislation that reflects the will and needs of
              all Kenyans.
            </p>
          </div>

          <div className={styles.visionCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>🔭</div>
              <h2 className={styles.cardTitle}>Our Vision</h2>
            </div>
            <p className={styles.cardContent}>
              A democratic Kenya where civil society and Parliament work
              collaboratively as equal partners in governance, where legislation
              is informed by evidence and public participation, and where every
              citizen's voice contributes to shaping national policies and
              development agendas.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className={styles.workSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Core Activities</h2>
          <p className={styles.sectionSubtitle}>
            How we bridge the gap between civil society and Parliament
          </p>
        </div>

        <div className={styles.workTimeline}>
          {[
            {
              title: 'Legislative Advocacy',
              description:
                'Analyzing proposed legislation and providing expert input through memoranda, policy briefs, and committee submissions.',
              icon: '📜'
            },
            {
              title: 'Capacity Building',
              description:
                'Training parliamentarians, staff, and CSOs on effective engagement, legislative processes, and public participation.',
              icon: '🎓'
            },
            {
              title: 'Research & Policy Analysis',
              description:
                'Conducting evidence-based research to inform legislative debates and policy formulation.',
              icon: '🔬'
            },
            {
              title: 'Public Participation Facilitation',
              description:
                'Organizing forums and platforms for citizens to contribute to legislative processes.',
              icon: '🗣️'
            },
            {
              title: 'Coalition Building',
              description:
                'Bringing together CSOs around common legislative and policy issues for coordinated advocacy.',
              icon: '🤝'
            },
            {
              title: 'Monitoring & Evaluation',
              description:
                'Tracking parliamentary performance and implementation of legislation for accountability.',
              icon: '📈'
            }
          ].map((item, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineIcon}>{item.icon}</div>
              <div className={styles.timelineContent}>
                <h3 className={styles.timelineTitle}>{item.title}</h3>
                <p className={styles.timelineDescription}>{item.description}</p>
              </div>
              <div className={styles.timelineNumber}>{index + 1}</div>
            </div>
          ))}
        </div>
      </section>

      {/* History & Achievements */}
      <section className={styles.historySection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Journey & Impact</h2>
          <p className={styles.sectionSubtitle}>
            Key milestones in strengthening parliamentary democracy
          </p>
        </div>

        <div className={styles.timelineContainer}>
          {achievementTimeline.map((item, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineYear}>{item.year}</div>
              <div className={styles.timelineAchievement}>
                <div className={styles.achievementDot}></div>
                <p className={styles.achievementText}>{item.achievement}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partners Section */}
      <section className={styles.partnersSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Strategic Partners</h2>
          <p className={styles.sectionSubtitle}>
            Collaborating for stronger democratic institutions
          </p>
        </div>

        <div className={styles.partnersGrid}>
          {/* Placeholder for logos - replace with actual logo components */}
          <div className={styles.partnerLogo}>
            <div className={styles.logoPlaceholder}>Twaweza Kenya</div>
          </div>
          <div className={styles.partnerLogo}>
            <div className={styles.logoPlaceholder}>Youth Agenda</div>
          </div>
          <div className={styles.partnerLogo}>
            <div className={styles.logoPlaceholder}>WFD</div>
          </div>
          <div className={styles.partnerLogo}>
            <div className={styles.logoPlaceholder}>Mzalendo Trust</div>
          </div>
          <div className={styles.partnerLogo}>
            <div className={styles.logoPlaceholder}>ICPAK</div>
          </div>
          <div className={styles.partnerLogo}>
            <div className={styles.logoPlaceholder}>KHRC</div>
          </div>
          <div className={styles.partnerLogo}>
            <div className={styles.logoPlaceholder}>TI-Kenya</div>
          </div>
          <div className={styles.partnerLogo}>
            <div className={styles.logoPlaceholder}>IEA</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Join Our Network</h2>
            <p className={styles.ctaText}>
              Become part of the movement strengthening parliamentary democracy
              in Kenya. Whether you're a CSO, researcher, or concerned citizen,
              there's a place for you in CSPEN.
            </p>
            <div className={styles.ctaButtons}>
              <button className={styles.primaryButton}>
                <span>Apply for Membership</span>
                <span className={styles.buttonArrow}>→</span>
              </button>
              <button className={styles.secondaryButton}>
                <span>View Our Publications</span>
                <span className={styles.buttonArrow}>↗</span>
              </button>
            </div>
          </div>
          <div className={styles.ctaPattern}>
            <div className={styles.patternLine}></div>
            <div className={styles.patternLine}></div>
            <div className={styles.patternLine}></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
