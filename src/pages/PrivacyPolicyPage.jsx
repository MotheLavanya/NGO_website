import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft, Eye, Lock, Database, Share2, UserCheck, Mail } from 'lucide-react';

const sections = [
  {
    icon: <Eye size={22} />,
    title: 'Information We Collect',
    content: `We collect information you provide directly to us, such as when you make a donation, sign up for our newsletter, volunteer, or contact us. This may include:
    
• Name, email address, phone number, and mailing address
• Payment information (processed securely through third-party providers)
• Communications you send us
• Any other information you choose to provide

We also collect certain information automatically when you visit our website, including your IP address, browser type, operating system, referring URLs, and information about your use of our site through cookies and similar technologies.`,
  },
  {
    icon: <Database size={22} />,
    title: 'How We Use Your Information',
    content: `HopeRise Foundation uses the information we collect to:

• Process donations and send receipts
• Communicate with you about our programs, events, and campaigns
• Send newsletters and updates (you may opt out at any time)
• Respond to your comments, questions, and requests
• Improve our website and services
• Comply with legal obligations and protect against fraud
• Analyze usage trends to enhance the user experience`,
  },
  {
    icon: <Share2 size={22} />,
    title: 'Sharing of Information',
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with:

• Service providers who assist us in operating our website and conducting our activities (bound by confidentiality agreements)
• Government or law enforcement agencies when required by law
• Other parties with your explicit consent

We may share aggregated or de-identified information that cannot reasonably be used to identify you.`,
  },
  {
    icon: <Lock size={22} />,
    title: 'Data Security',
    content: `We take the security of your personal information seriously and implement industry-standard measures to protect it, including:

• SSL/TLS encryption for all data transmissions
• Secure, access-controlled servers
• Regular security audits and vulnerability assessments
• Restricted access to personal data on a need-to-know basis

However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    icon: <UserCheck size={22} />,
    title: 'Your Rights & Choices',
    content: `You have the following rights regarding your personal information:

• Access: Request a copy of the personal data we hold about you
• Correction: Request correction of inaccurate or incomplete data
• Deletion: Request deletion of your personal data (subject to legal obligations)
• Opt-out: Unsubscribe from marketing communications at any time
• Portability: Request a portable copy of your data

To exercise any of these rights, please contact us using the details below.`,
  },
  {
    icon: <Shield size={22} />,
    title: 'Cookies Policy',
    content: `Our website uses cookies and similar tracking technologies to enhance your browsing experience. Types of cookies we use:

• Essential Cookies: Necessary for the website to function properly
• Analytics Cookies: Help us understand how visitors interact with our site (e.g., Google Analytics)
• Preference Cookies: Remember your settings and preferences

You can control cookies through your browser settings. Disabling certain cookies may affect the functionality of our website.`,
  },
  {
    icon: <Mail size={22} />,
    title: 'Contact Us',
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:

HopeRise Foundation
Email: privacy@hoperise.org
Phone: +91 98765 43210
Address: 123 Hope Street, Hyderabad, Telangana – 500001, India

We will respond to your inquiry within 10 business days.`,
  },
];

const PrivacyPolicyPage = () => {
  return (
    <div className="legal-page">
      {/* Hero Banner */}
      <div className="legal-hero">
        <div className="legal-hero-bg" />
        <div className="container legal-hero-content">
          <div className="legal-badge">
            <Shield size={16} />
            <span>Legal</span>
          </div>
          <h1>Privacy Policy</h1>
          <p>
            Your privacy is important to us. This policy explains how HopeRise Foundation
            collects, uses, and safeguards your personal information.
          </p>
          <p className="legal-date">Last Updated: January 1, 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="container legal-content">
        <Link to="/" className="legal-back-btn">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="legal-intro">
          <p>
            HopeRise Foundation ("we," "our," or "us") is committed to protecting your
            personal information and your right to privacy. This Privacy Policy describes
            our policies and procedures on the collection, use, and disclosure of your
            information when you use our website and tells you about your privacy rights
            and how the law protects you.
          </p>
        </div>

        <div className="legal-sections">
          {sections.map((section, index) => (
            <div key={index} className="legal-section-card">
              <div className="legal-section-header">
                <div className="legal-section-icon">{section.icon}</div>
                <h2>{section.title}</h2>
              </div>
              <div className="legal-section-body">
                {section.content.split('\n').map((line, i) =>
                  line.trim() === '' ? (
                    <br key={i} />
                  ) : line.trim().startsWith('•') ? (
                    <p key={i} className="legal-bullet">{line.trim()}</p>
                  ) : (
                    <p key={i}>{line}</p>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .legal-page {
          min-height: 100vh;
          background: var(--bg-dark);
          padding-bottom: 6rem;
        }

        .legal-hero {
          position: relative;
          padding: 10rem 0 5rem;
          text-align: center;
          overflow: hidden;
        }

        .legal-hero-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 0%, rgba(249, 115, 22, 0.18) 0%, transparent 70%),
                      radial-gradient(ellipse at 80% 100%, rgba(99, 102, 241, 0.12) 0%, transparent 60%);
          pointer-events: none;
        }

        .legal-hero-content {
          position: relative;
          z-index: 1;
        }

        .legal-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.3);
          color: var(--secondary);
          padding: 0.4rem 1.2rem;
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .legal-hero-content h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-family: var(--font-heading);
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }

        .legal-hero-content > p {
          color: var(--text-muted);
          max-width: 640px;
          margin: 0 auto 1rem;
          font-size: 1.1rem;
          line-height: 1.8;
        }

        .legal-date {
          font-size: 0.9rem !important;
          color: var(--text-muted);
          opacity: 0.6;
        }

        .legal-content {
          max-width: 860px !important;
          padding-top: 3rem;
        }

        .legal-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--secondary);
          font-weight: 600;
          margin-bottom: 2.5rem;
          transition: gap 0.2s ease;
        }

        .legal-back-btn:hover {
          gap: 0.8rem;
        }

        .legal-intro {
          background: var(--glass);
          border: 1px solid var(--glass-border);
          border-left: 3px solid var(--secondary);
          border-radius: var(--radius-lg);
          padding: 2rem 2.5rem;
          margin-bottom: 3rem;
        }

        .legal-intro p {
          color: var(--text-muted);
          line-height: 1.9;
          font-size: 1.05rem;
        }

        .legal-sections {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .legal-section-card {
          background: var(--glass);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          padding: 2rem 2.5rem;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .legal-section-card:hover {
          border-color: rgba(249, 115, 22, 0.3);
          box-shadow: 0 8px 32px rgba(249, 115, 22, 0.06);
        }

        .legal-section-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .legal-section-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.2);
          color: var(--secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .legal-section-header h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-main);
          font-family: var(--font-heading);
        }

        .legal-section-body p {
          color: var(--text-muted);
          line-height: 1.85;
          font-size: 0.97rem;
          margin-bottom: 0.4rem;
        }

        .legal-bullet {
          padding-left: 0.5rem;
        }

        @media (max-width: 768px) {
          .legal-hero {
            padding: 8rem 0 4rem;
          }
          .legal-section-card {
            padding: 1.5rem;
          }
          .legal-intro {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PrivacyPolicyPage;
