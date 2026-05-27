import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowLeft, CheckCircle, AlertTriangle, Scale, Ban, RefreshCw, Mail } from 'lucide-react';

const sections = [
  {
    icon: <CheckCircle size={22} />,
    title: 'Acceptance of Terms',
    content: `By accessing or using the HopeRise Foundation website (hoperise.org), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.

These terms apply to all visitors, users, donors, volunteers, and others who access or use our website and services. By continuing to use the site, you acknowledge that you have read, understood, and agree to these terms.`,
  },
  {
    icon: <FileText size={22} />,
    title: 'Use of Website',
    content: `You agree to use our website only for lawful purposes and in a manner consistent with all applicable local, state, national, and international laws and regulations. Specifically, you agree NOT to:

• Use the site in any way that could damage, disable, overburden, or impair our servers
• Attempt to gain unauthorised access to any part of the website or its related systems
• Use automated tools, bots, or scripts to access or scrape content from the site
• Post or transmit any content that is false, misleading, harmful, or offensive
• Impersonate any person or entity, or falsely represent your affiliation
• Interfere with any other user's use and enjoyment of the website`,
  },
  {
    icon: <Scale size={22} />,
    title: 'Donations & Payments',
    content: `All donations made through our website are voluntary and non-refundable unless there is a processing error on our part. By making a donation:

• You confirm that you are the authorised holder of the payment method used
• You authorise HopeRise Foundation to charge the specified amount
• You understand that donations are used to support our mission and programs
• You will receive an official receipt for tax purposes as per applicable laws (80G/12A)

HopeRise Foundation is a registered non-profit organisation. Donations may be eligible for tax deductions under Indian Income Tax laws.`,
  },
  {
    icon: <FileText size={22} />,
    title: 'Intellectual Property',
    content: `All content on this website — including text, graphics, logos, images, audio clips, digital downloads, and data compilations — is the property of HopeRise Foundation or its content suppliers and is protected by Indian and international copyright laws.

You may:
• View and download content for personal, non-commercial use
• Share links to our website content with proper attribution

You may NOT:
• Reproduce, republish, or redistribute our content for commercial purposes
• Modify or create derivative works without our explicit written consent
• Remove any copyright or proprietary notices from our materials`,
  },
  {
    icon: <AlertTriangle size={22} />,
    title: 'Disclaimer of Warranties',
    content: `The materials on HopeRise Foundation's website are provided on an 'as is' basis. HopeRise Foundation makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including:

• Implied warranties or conditions of merchantability
• Fitness for a particular purpose
• Non-infringement of intellectual property or other violation of rights

HopeRise Foundation does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on our website.`,
  },
  {
    icon: <Ban size={22} />,
    title: 'Limitations of Liability',
    content: `In no event shall HopeRise Foundation, its directors, officers, employees, or agents be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:

• Loss of profits, data, use, goodwill, or other intangible losses
• Damages resulting from your access to or use of (or inability to access or use) our services
• Conduct or content of any third party on the services
• Unauthorised access, use, or alteration of your transmissions or content

Our total liability for any claim shall not exceed the amount you donated to us in the preceding 12 months.`,
  },
  {
    icon: <RefreshCw size={22} />,
    title: 'Changes to Terms',
    content: `HopeRise Foundation reserves the right to modify these Terms of Service at any time. We will notify users of significant changes by:

• Posting a notice on our website
• Sending an email to registered users (where applicable)
• Updating the "Last Updated" date at the top of this page

Your continued use of the website after any changes constitutes your acceptance of the new terms. We encourage you to periodically review this page to stay informed about our Terms of Service.`,
  },
  {
    icon: <Mail size={22} />,
    title: 'Contact & Governing Law',
    content: `These Terms of Service are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts of Hyderabad, Telangana.

If you have any questions about these Terms, please contact us:

HopeRise Foundation
Email: legal@hoperise.org
Phone: +91 98765 43210
Address: 123 Hope Street, Hyderabad, Telangana – 500001, India`,
  },
];

const TermsOfServicePage = () => {
  return (
    <div className="legal-page">
      {/* Hero Banner */}
      <div className="legal-hero tos-hero">
        <div className="legal-hero-bg tos-hero-bg" />
        <div className="container legal-hero-content">
          <div className="legal-badge tos-badge">
            <FileText size={16} />
            <span>Legal</span>
          </div>
          <h1>Terms of Service</h1>
          <p>
            Please read these terms carefully before using the HopeRise Foundation
            website. By using our services, you agree to these terms.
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

        <div className="legal-intro tos-intro">
          <p>
            These Terms of Service ("Terms") govern your access to and use of the
            HopeRise Foundation website and services. Please read these Terms carefully
            before using our platform. If you are using our services on behalf of an
            organisation, you represent and warrant that you have the authority to bind
            that organisation to these Terms.
          </p>
        </div>

        <div className="legal-sections">
          {sections.map((section, index) => (
            <div key={index} className="legal-section-card tos-card">
              <div className="legal-section-header">
                <div className="legal-section-icon tos-icon">{section.icon}</div>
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

        <div className="tos-footer-note">
          <Scale size={20} />
          <p>
            By using the HopeRise Foundation website, you acknowledge that you have read,
            understood, and agree to be bound by these Terms of Service.
          </p>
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

        .tos-hero-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 0%, rgba(99, 102, 241, 0.18) 0%, transparent 70%),
                      radial-gradient(ellipse at 20% 100%, rgba(249, 115, 22, 0.1) 0%, transparent 60%);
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

        .tos-badge {
          background: rgba(99, 102, 241, 0.12);
          border-color: rgba(99, 102, 241, 0.3);
          color: #818cf8;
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

        .tos-intro {
          border-left-color: #818cf8;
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

        .tos-card:hover {
          border-color: rgba(99, 102, 241, 0.3);
          box-shadow: 0 8px 32px rgba(99, 102, 241, 0.06);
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

        .tos-icon {
          background: rgba(99, 102, 241, 0.1);
          border-color: rgba(99, 102, 241, 0.2);
          color: #818cf8;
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

        .tos-footer-note {
          margin-top: 3rem;
          background: rgba(99, 102, 241, 0.06);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: var(--radius-lg);
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          gap: 1.2rem;
          color: #818cf8;
        }

        .tos-footer-note svg {
          flex-shrink: 0;
        }

        .tos-footer-note p {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.7;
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
          .tos-footer-note {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default TermsOfServicePage;
