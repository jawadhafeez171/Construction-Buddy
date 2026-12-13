'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Service, ServiceCard } from '@/lib/servicesData';
import ContactModal from '@/components/ContactModal';
import styles from './service.module.css';

interface ServiceDetailClientProps {
  service: Service;
  related: ServiceCard[];
  relatedPosts: { slug: string; title: string; readTime: string }[];
  areas: { slug: string; name: string }[];
}

export default function ServiceDetailClient({ service, related, relatedPosts, areas }: ServiceDetailClientProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className={styles.pageWrapper}>
      {/* ── Dynamic Header Panel ── */}
      <section className={styles.detailHeader}>
        <div className={styles.headerBg} />
        <div className={styles.headerBlob1} />
        <div className={styles.headerBlob2} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Breadcrumbs */}
          <div className={styles.breadcrumb}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSep}>›</span>
            <Link href="/services" className={styles.breadcrumbLink}>Services</Link>
            <span className={styles.breadcrumbSep}>›</span>
            <span className={styles.breadcrumbActive}>{service.title}</span>
          </div>

          <div className={styles.headerGrid}>
            <div className={styles.headerText}>
              <span className={styles.categoryBadge}>
                <span className={styles.badgeDot} />
                Specialized Division
              </span>
              <h1 className={styles.serviceTitle}>
                {service.title.split(' & ').map((part, index, arr) => (
                  <span key={index}>
                    {part}
                    {index < arr.length - 1 ? <span className={styles.titleAmp}> &amp; </span> : ''}
                  </span>
                ))}
              </h1>
              <p className={styles.serviceExcerpt}>{service.description}</p>
            </div>

            <div className={styles.headerImageWrapper}>
              <img src={service.image} alt={service.title} className={styles.headerImage} />
              <div className={styles.imageOverlay} />
              <div className={styles.floatingIconBadge}>{service.icon}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Two-Column Content ── */}
      <section className={styles.mainContentSection}>
        <div className="container">
          <div className={styles.twoColumnLayout}>
            
            {/* ── Left Column: Overview, Features & Benefits ── */}
            <div className={styles.leftColumn}>
              
              {/* Overview */}
              <div className={styles.contentBlock}>
                <h2 className={styles.sectionHeading}>Service Overview</h2>
                <p className={styles.fullDescription}>{service.fullDescription}</p>
              </div>

              {/* Long-form sections */}
              {service.sections.map((section) => (
                <div key={section.heading} className={styles.contentBlock}>
                  <h2 className={styles.sectionHeading}>{section.heading}</h2>
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx} className={`${styles.fullDescription} ${styles.longPara}`}>{para}</p>
                  ))}
                  {section.bullets && (
                    <ul className={styles.longList}>
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Pricing */}
              {service.pricing && (
                <div className={styles.contentBlock}>
                  <h2 className={styles.sectionHeading}>{service.pricing.heading}</h2>
                  <p className={`${styles.fullDescription} ${styles.longPara}`}>{service.pricing.intro}</p>
                  <div className={styles.priceTableWrap}>
                    <table className={styles.priceTable}>
                      <thead>
                        <tr>
                          <th scope="col">Package</th>
                          <th scope="col">Rate per sqft</th>
                          <th scope="col">Best for</th>
                        </tr>
                      </thead>
                      <tbody>
                        {service.pricing.rows.map((row) => (
                          <tr key={row.label}>
                            <th scope="row">{row.label}</th>
                            <td className={styles.priceCell}>{row.price}</td>
                            <td>{row.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {service.pricing.footnote && (
                    <p className={styles.priceFootnote}>{service.pricing.footnote}</p>
                  )}
                  <div className={styles.inlineLinks}>
                    <Link href="/calculator">Estimate your cost →</Link>
                    <Link href="/compare-packages">Compare all 7 packages →</Link>
                  </div>
                </div>
              )}

              {/* Key Features */}
              <div className={styles.contentBlock}>
                <h2 className={styles.sectionHeading}>What We Deliver</h2>
                <div className={styles.featuresGrid}>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className={styles.featureCard}>
                      <span className={styles.featureBullet}>◆</span>
                      <p className={styles.featureText}>{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className={styles.contentBlock}>
                <h2 className={styles.sectionHeading}>The Construction Buddy Advantage</h2>
                <div className={styles.benefitsGrid}>
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className={styles.benefitCard}>
                      <span className={styles.benefitIcon}>✓</span>
                      <p className={styles.benefitText}>{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Completed projects (only rendered when real projects are added) */}
              {service.projects.length > 0 && (
                <div className={styles.contentBlock}>
                  <h2 className={styles.sectionHeading}>Recent Projects</h2>
                  <div className={styles.featuresGrid}>
                    {service.projects.map((project) => (
                      <div key={project.title} className={styles.featureCard}>
                        <div>
                          <h3 className={styles.projectTitle}>{project.title}</h3>
                          <p className={styles.projectMeta}>{project.location}</p>
                          <p className={styles.featureText}>{project.summary}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ── Right Column: Interactive Process & CTA Sidebar ── */}
            <div className={styles.rightColumn}>
              <div className={styles.stickySidebar}>
                
                {/* Interactive Process Timeline */}
                <div className={styles.timelineCard}>
                  <h3 className={styles.timelineTitle}>Execution Process</h3>
                  <p className={styles.timelineSub}>Click steps to view detailed methodology</p>
                  
                  <div className={styles.timeline}>
                    <div className={styles.timelineLine} />
                    {service.process.map((step, idx) => {
                      const isActive = activeStep === idx;
                      return (
                        <div
                          key={idx}
                          className={`${styles.timelineStep} ${isActive ? styles.stepActive : ''}`}
                          onClick={() => setActiveStep(idx)}
                        >
                          <div className={styles.stepIndicator}>
                            {idx + 1}
                          </div>
                          <div className={styles.stepContent}>
                            <h4 className={styles.stepTitle}>{step.title}</h4>
                            {/* All steps stay in the HTML so the full process is readable to search engines */}
                            <p className={isActive ? styles.stepDesc : styles.stepDescHidden}>{step.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Consultation CTA */}
                <div className={styles.ctaCard}>
                  <div className={styles.ctaBlob} />
                  <h3 className={styles.ctaTitle}>Ready to build with Bengaluru's best?</h3>
                  <p className={styles.ctaDesc}>Get a detailed, clash-free cost estimation and 3D architectural mockup for your plot.</p>
                  <button onClick={() => setIsModalOpen(true)} className={`btn btn-primary ${styles.ctaButton}`}>
                    Request Estimation Call
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                  <div className={styles.ctaSecure}>🔒 Free consult · Zero obligation</div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Service Specific FAQs (Accordion) ── */}
      {service.faqs && service.faqs.length > 0 && (
        <section className={styles.faqSection}>
          <div className="container">
            <h2 className={styles.sectionHeading} style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              Service <span>FAQs</span>
            </h2>
            <div className={styles.accordionContainer}>
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className={`${styles.accordionItem} ${isOpen ? styles.faqOpen : ''}`}>
                    <button onClick={() => toggleFaq(idx)} className={styles.accordionHeader}>
                      <span className={styles.faqQuestion}>{faq.question}</span>
                      <span className={styles.faqToggleIcon}>{isOpen ? '−' : '+'}</span>
                    </button>
                    <div className={styles.accordionBody}>
                      <div className={styles.accordionContent}>
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Further reading & areas served ── */}
      <section className={styles.linksSection}>
        <div className="container">
          <div className={styles.linksGrid}>
            {relatedPosts.length > 0 && (
              <div className={styles.linksBlock}>
                <h2 className={styles.linksTitle}>Further Reading</h2>
                <ul className={styles.linksList}>
                  {relatedPosts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      <span className={styles.linksMeta}>{post.readTime}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {areas.length > 0 && (
              <div className={styles.linksBlock}>
                <h2 className={styles.linksTitle}>{service.title} Across Bangalore</h2>
                <p className={styles.linksIntro}>Local soil, bylaw and cost notes for some of the areas we work in:</p>
                <ul className={styles.areaList}>
                  {areas.map((area) => (
                    <li key={area.slug}>
                      <Link href={`/locations/${area.slug}`}>{area.name}</Link>
                    </li>
                  ))}
                </ul>
                <Link href="/locations" className={styles.linksAll}>All 76 Bangalore localities →</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Related Services ── */}
      <section className={styles.relatedSection}>
        <div className="container">
          <h2 className={styles.relatedTitle}>Explore Other Services</h2>
          <div className={styles.relatedGrid}>
            {related.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className={styles.relatedCard}>
                <div className={styles.relatedImageWrap}>
                  <img src={s.image} alt={s.title} className={styles.relatedImg} />
                  <div className={styles.relatedOverlay} />
                  <span className={styles.relatedIcon}>{s.icon}</span>
                </div>
                <div className={styles.relatedBody}>
                  <h3 className={styles.relatedCardTitle}>{s.title}</h3>
                  <p className={styles.relatedCardDesc}>{s.description}</p>
                  <span className={styles.relatedLink}>Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Modal Integration ── */}
      {isModalOpen && (
        <ContactModal onClose={() => setIsModalOpen(false)} />
      )}
    </main>
  );
}
