import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import {
  ShieldCheck, Heart, PieChart, CheckCircle2, IndianRupee,
  X, Smartphone, CreditCard, Building2, Wallet, Copy, Check,
  ChevronRight, Lock
} from 'lucide-react';

/* ─── UPI QR placeholder (text-based for demo) ─── */
const UPI_ID = 'hoperise@upi';

const Donate = () => {
  const { t, language } = useLanguage();
  const [amount, setAmount] = useState(1000);
  const [isMonthly, setIsMonthly] = useState(true);
  const [customAmount, setCustomAmount] = useState('');

  /* payment modal state */
  const [showPayment, setShowPayment] = useState(false);
  const [payMethod, setPayMethod] = useState('upi'); // upi | card | netbanking | wallet
  const [upiId, setUpiId] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);

  /* card form */
  const [cardNum, setCardNum] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  /* net banking */
  const [bank, setBank] = useState('');

  /* wallet */
  const [wallet, setWallet] = useState('');

  const amounts = [500, 1000, 2500, 5000];
  const goal = 500000;
  const raised = 320000;
  const progress = (raised / goal) * 100;

  const fundingAllocation = language === 'te' ? [
    { label: 'విద్య', percent: 45, color: '#3B82F6' },
    { label: 'ఆరోగ్యం', percent: 30, color: '#10B981' },
    { label: 'గ్రామీణ అభివృద్ధి', percent: 15, color: '#F97316' },
    { label: 'నిర్వహణ', percent: 10, color: '#94A3B8' },
  ] : [
    { label: 'Education', percent: 45, color: '#3B82F6' },
    { label: 'Healthcare', percent: 30, color: '#10B981' },
    { label: 'Rural Dev', percent: 15, color: '#F97316' },
    { label: 'Admin', percent: 10, color: '#94A3B8' },
  ];

  const banks = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank', 'Bank of Baroda', 'Canara Bank'];
  const wallets = [
    { name: 'PhonePe', color: '#5F259F' },
    { name: 'Google Pay', color: '#4285F4' },
    { name: 'Paytm', color: '#00B9F1' },
    { name: 'Amazon Pay', color: '#FF9900' },
    { name: 'MobiKwik', color: '#1DBFDB' },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePay = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setShowPayment(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  const payMethods = [
    { id: 'upi', label: 'UPI', icon: <Smartphone size={20} /> },
    { id: 'card', label: 'Card', icon: <CreditCard size={20} /> },
    { id: 'netbanking', label: 'Net Banking', icon: <Building2 size={20} /> },
    { id: 'wallet', label: 'Wallets', icon: <Wallet size={20} /> },
  ];

  return (
    <section id="donate" className="donate-section section-padding">
      <div className="container">
        <div className="donate-grid">
          {/* ── Left: Donation Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="donate-card glass-effect"
          >
            <div className="donate-header">
              <h2>{t('donate.title')}</h2>
              <p>{t('donate.subtitle')}</p>
            </div>

            <div className="donation-type-toggle">
              <button className={isMonthly ? 'active' : ''} onClick={() => setIsMonthly(true)}>
                {t('donate.monthly')}
              </button>
              <button className={!isMonthly ? 'active' : ''} onClick={() => setIsMonthly(false)}>
                {t('donate.oneTime')}
              </button>
            </div>

            <div className="amount-grid">
              {amounts.map((amt) => (
                <button
                  key={amt}
                  className={`amount-btn ${amount === amt ? 'active' : ''}`}
                  onClick={() => { setAmount(amt); setCustomAmount(''); }}
                >
                  ₹{amt}
                </button>
              ))}
              <div className="custom-amount-input">
                <IndianRupee size={16} className="input-icon" />
                <input
                  type="number"
                  placeholder={t('donate.custom')}
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setAmount(Number(e.target.value)); }}
                />
              </div>
            </div>

            <button className="donate-submit-btn" onClick={() => setShowPayment(true)}>
              {t('donate.cta')} — ₹{amount.toLocaleString()}
            </button>

            <div className="trust-badges">
              <div className="badge"><ShieldCheck size={16} /> {language === 'te' ? '100% సురక్షితం' : '100% Secure'}</div>
              <div className="badge"><CheckCircle2 size={16} /> {language === 'te' ? '80G పన్ను మినహాయింపు' : '80G Tax Exempt'}</div>
            </div>
          </motion.div>

          {/* ── Right: Impact Stats ── */}
          <div className="donate-impact-side">
            <div className="goal-container glass-effect">
              <div className="goal-header">
                <h3>{language === 'te' ? 'కార్యక్రమం ప్రగతి' : 'Campaign Progress'}</h3>
                <span className="goal-percent">{Math.round(progress)}%</span>
              </div>
              <div className="progress-track">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progress}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  className="progress-bar"
                />
              </div>
              <div className="goal-footer">
                <div>
                  <p className="label">{t('donate.raised')}</p>
                  <p className="value">₹{raised.toLocaleString()}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="label">{t('donate.goal')}</p>
                  <p className="value">₹{goal.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="allocation-card glass-effect">
              <h3>{language === 'te' ? 'మీ డబ్బు ఎక్కడికి వెళుతుంది' : 'Where your money goes'}</h3>
              <div className="allocation-list">
                {fundingAllocation.map((item, idx) => (
                  <div key={idx} className="allocation-item">
                    <div className="alloc-info">
                      <span className="alloc-label">{item.label}</span>
                      <span className="alloc-percent">{item.percent}%</span>
                    </div>
                    <div className="alloc-bar-bg">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.percent}%` }}
                        className="alloc-bar-fill"
                        style={{ background: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="alloc-icon">
                <PieChart size={40} color="var(--secondary)" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════ PAYMENT MODAL ══════════════ */}
      <AnimatePresence>
        {showPayment && (
          <motion.div
            className="pay-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target.classList.contains('pay-overlay')) setShowPayment(false); }}
          >
            <motion.div
              className="pay-modal glass-effect"
              initial={{ scale: 0.85, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 40 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            >
              {/* Modal Header */}
              <div className="pay-modal-header">
                <div>
                  <p className="pay-modal-label">Total Amount</p>
                  <h3 className="pay-modal-amount">₹{amount.toLocaleString()}</h3>
                </div>
                <button className="pay-close-btn" onClick={() => setShowPayment(false)}>
                  <X size={20} />
                </button>
              </div>

              <div className="pay-modal-body">
                {/* Method Tabs */}
                <div className="pay-methods-tab">
                  {payMethods.map((m) => (
                    <button
                      key={m.id}
                      className={`pay-tab-btn ${payMethod === m.id ? 'active' : ''}`}
                      onClick={() => setPayMethod(m.id)}
                    >
                      {m.icon}
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>

                {/* ── UPI ── */}
                {payMethod === 'upi' && (
                  <div className="pay-content">
                    {/* QR Code Section */}
                    <div className="upi-qr-section">
                      <div className="upi-qr-box">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?data=upi://pay?pa=${UPI_ID}%26pn=HopeRise%26am=${amount}%26cu=INR&size=160x160&bgcolor=ffffff`}
                          alt="UPI QR Code"
                          width="160"
                          height="160"
                        />
                      </div>
                      <p className="upi-scan-hint">Scan with any UPI app</p>
                      <div className="upi-id-row">
                        <span className="upi-id-text">{UPI_ID}</span>
                        <button className="upi-copy-btn" onClick={handleCopy}>
                          {copied ? <Check size={15} /> : <Copy size={15} />}
                          {copied ? 'Copied!' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className="pay-divider"><span>or enter UPI ID</span></div>

                    <form onSubmit={handlePay}>
                      <div className="pay-field">
                        <label>Your UPI ID</label>
                        <input
                          type="text"
                          placeholder="yourname@bank"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          required
                        />
                      </div>

                      {/* Popular UPI apps */}
                      <div className="upi-apps-row">
                        {[
                          { name: 'PhonePe', color: '#5F259F', letter: 'P' },
                          { name: 'GPay', color: '#4285F4', letter: 'G' },
                          { name: 'Paytm', color: '#00B9F1', letter: 'T' },
                          { name: 'BHIM', color: '#1A5276', letter: 'B' },
                        ].map((app) => (
                          <button
                            key={app.name}
                            type="button"
                            className="upi-app-chip"
                            style={{ '--app-color': app.color }}
                            onClick={() => setUpiId(`yourname@${app.name.toLowerCase()}`)}
                          >
                            <span className="upi-app-avatar" style={{ background: app.color }}>{app.letter}</span>
                            {app.name}
                          </button>
                        ))}
                      </div>

                      <button type="submit" className="pay-submit-btn" disabled={processing}>
                        {processing ? <span className="pay-spinner" /> : null}
                        {processing ? 'Processing...' : `Pay ₹${amount.toLocaleString()} via UPI`}
                        {!processing && <ChevronRight size={18} />}
                      </button>
                    </form>
                  </div>
                )}

                {/* ── CARD ── */}
                {payMethod === 'card' && (
                  <div className="pay-content">
                    {/* Card Preview */}
                    <div className="card-preview">
                      <div className="card-preview-chip" />
                      <div className="card-preview-num">{cardNum || '•••• •••• •••• ••••'}</div>
                      <div className="card-preview-footer">
                        <span>{cardName || 'YOUR NAME'}</span>
                        <span>{cardExp || 'MM/YY'}</span>
                      </div>
                    </div>

                    <form onSubmit={handlePay}>
                      <div className="pay-field">
                        <label>Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          value={cardNum}
                          onChange={(e) => {
                            const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                            setCardNum(v.replace(/(.{4})/g, '$1 ').trim());
                          }}
                          required
                        />
                      </div>
                      <div className="pay-field">
                        <label>Cardholder Name</label>
                        <input
                          type="text"
                          placeholder="Name as on card"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.toUpperCase())}
                          required
                        />
                      </div>
                      <div className="pay-field-row">
                        <div className="pay-field">
                          <label>Expiry</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            maxLength={5}
                            value={cardExp}
                            onChange={(e) => {
                              const v = e.target.value.replace(/\D/g, '').slice(0, 4);
                              setCardExp(v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v);
                            }}
                            required
                          />
                        </div>
                        <div className="pay-field">
                          <label>CVV</label>
                          <input
                            type="password"
                            placeholder="•••"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            required
                          />
                        </div>
                      </div>
                      <button type="submit" className="pay-submit-btn" disabled={processing}>
                        {processing ? <span className="pay-spinner" /> : <Lock size={16} />}
                        {processing ? 'Processing...' : `Pay ₹${amount.toLocaleString()} Securely`}
                        {!processing && <ChevronRight size={18} />}
                      </button>
                    </form>
                    <p className="pay-secure-note"><Lock size={12} /> 256-bit SSL encrypted. Your card details are safe.</p>
                  </div>
                )}

                {/* ── NET BANKING ── */}
                {payMethod === 'netbanking' && (
                  <div className="pay-content">
                    <p className="pay-section-label">Popular Banks</p>
                    <div className="bank-grid">
                      {banks.map((b) => (
                        <button
                          key={b}
                          className={`bank-btn ${bank === b ? 'active' : ''}`}
                          onClick={() => setBank(b)}
                        >
                          <span className="bank-avatar">{b[0]}</span>
                          <span>{b.replace('Bank', '').replace('Mahindra', '').trim()}</span>
                        </button>
                      ))}
                    </div>
                    <form onSubmit={handlePay}>
                      <div className="pay-field" style={{ marginTop: '1.5rem' }}>
                        <label>Or select other bank</label>
                        <select
                          value={bank}
                          onChange={(e) => setBank(e.target.value)}
                          required
                        >
                          <option value="">-- Select Bank --</option>
                          {banks.map((b) => <option key={b} value={b}>{b}</option>)}
                          <option value="Other">Other Bank</option>
                        </select>
                      </div>
                      <button type="submit" className="pay-submit-btn" disabled={processing || !bank}>
                        {processing ? <span className="pay-spinner" /> : <Building2 size={16} />}
                        {processing ? 'Redirecting to Bank...' : `Proceed to ${bank || 'Bank'}`}
                        {!processing && <ChevronRight size={18} />}
                      </button>
                    </form>
                  </div>
                )}

                {/* ── WALLET ── */}
                {payMethod === 'wallet' && (
                  <div className="pay-content">
                    <p className="pay-section-label">Select Wallet</p>
                    <div className="wallet-grid">
                      {wallets.map((w) => (
                        <button
                          key={w.name}
                          className={`wallet-btn ${wallet === w.name ? 'active' : ''}`}
                          style={{ '--wc': w.color }}
                          onClick={() => setWallet(w.name)}
                        >
                          <span className="wallet-logo" style={{ background: w.color }}>{w.name[0]}</span>
                          <span>{w.name}</span>
                          {wallet === w.name && <Check size={16} className="wallet-check" />}
                        </button>
                      ))}
                    </div>
                    <form onSubmit={handlePay} style={{ marginTop: '1.5rem' }}>
                      <div className="pay-field">
                        <label>Mobile Number (linked to wallet)</label>
                        <input type="tel" placeholder="+91 98765 43210" maxLength={13} required />
                      </div>
                      <button type="submit" className="pay-submit-btn" disabled={processing || !wallet}>
                        {processing ? <span className="pay-spinner" /> : <Wallet size={16} />}
                        {processing ? 'Processing...' : `Pay ₹${amount.toLocaleString()} via ${wallet || 'Wallet'}`}
                        {!processing && <ChevronRight size={18} />}
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="pay-modal-footer">
                <img src="https://placehold.co/40x20/1e293b/94a3b8?text=UPI" alt="UPI" />
                <img src="https://placehold.co/40x20/1e293b/94a3b8?text=Visa" alt="Visa" />
                <img src="https://placehold.co/40x20/1e293b/94a3b8?text=MC" alt="Mastercard" />
                <img src="https://placehold.co/40x20/1e293b/94a3b8?text=RuPay" alt="RuPay" />
                <Lock size={13} style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }} />
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Secured by RazorPay</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════ SUCCESS OVERLAY ══════════════ */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            className="success-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="success-content glass-effect"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="success-icon">
                <Heart fill="var(--secondary)" size={64} color="var(--secondary)" />
              </div>
              <h2>{language === 'te' ? 'ధన్యవాదాలు!' : 'Thank You!'}</h2>
              <p>{language === 'te'
                ? `మీ ₹${amount.toLocaleString()} విరాళం అందుకుంది. మీరు నిజమైన వీరుడు!`
                : `Your donation of ₹${amount.toLocaleString()} has been received. You are a true hero!`}
              </p>
              <button onClick={() => setIsSuccess(false)} className="close-success">
                {language === 'te' ? 'మూసివేయండి' : 'Close'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        /* ─── existing donate styles ─── */
        .donate-section { background: var(--bg-dark); }
        .donate-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
        .donate-card { padding: 3rem; border-radius: var(--radius-lg); }
        .donate-header h2 { font-size: 2.2rem; margin-bottom: 1rem; }
        .donate-header p { color: var(--text-muted); margin-bottom: 2.5rem; }
        .donation-type-toggle { display: flex; background: var(--bg-dark); padding: 0.5rem; border-radius: 100px; margin-bottom: 2rem; }
        .donation-type-toggle button { flex: 1; padding: 0.75rem; border-radius: 100px; color: var(--text-muted); font-weight: 600; background: transparent; }
        .donation-type-toggle button.active { background: var(--secondary); color: white; }
        .amount-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2rem; }
        .amount-btn { padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--glass-border); background: var(--glass); color: var(--text-main); font-weight: 700; font-size: 1.1rem; transition: all 0.2s; }
        .amount-btn:hover { border-color: var(--secondary); }
        .amount-btn.active { border-color: var(--secondary); background: rgba(249,115,22,0.1); color: var(--secondary); }
        .custom-amount-input { grid-column: span 2; position: relative; display: flex; align-items: center; }
        .custom-amount-input .input-icon { position: absolute; left: 1rem; color: var(--text-muted); }
        .custom-amount-input input { width: 100%; padding: 1rem 1rem 1rem 2.5rem; border-radius: var(--radius-md); background: var(--glass); border: 1px solid var(--glass-border); color: var(--text-main); font-weight: 700; outline: none; }
        .donate-submit-btn { width: 100%; padding: 1.25rem; border-radius: var(--radius-md); background: var(--secondary); color: white; font-size: 1.1rem; font-weight: 700; margin-bottom: 1.5rem; box-shadow: 0 20px 40px -10px rgba(249,115,22,0.4); transition: transform 0.2s, box-shadow 0.2s; }
        .donate-submit-btn:hover { transform: translateY(-2px); box-shadow: 0 24px 48px -10px rgba(249,115,22,0.5); }
        .trust-badges { display: flex; justify-content: center; gap: 2rem; }
        .badge { display: flex; align-items: center; gap: 0.5rem; color: var(--text-muted); font-size: 0.85rem; }
        .goal-container { padding: 2.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem; }
        .goal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .goal-percent { font-size: 2rem; font-weight: 800; color: var(--secondary); }
        .progress-track { height: 12px; background: var(--bg-dark); border-radius: 6px; overflow: hidden; margin-bottom: 1.5rem; }
        .progress-bar { height: 100%; background: linear-gradient(to right, var(--secondary), #f59e0b); }
        .goal-footer { display: flex; justify-content: space-between; }
        .goal-footer .label { font-size: 0.85rem; color: var(--text-muted); }
        .goal-footer .value { font-size: 1.25rem; font-weight: 700; }
        .allocation-card { padding: 2.5rem; border-radius: var(--radius-lg); position: relative; }
        .allocation-card h3 { margin-bottom: 2rem; }
        .allocation-list { display: flex; flex-direction: column; gap: 1.5rem; }
        .alloc-info { display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.9rem; }
        .alloc-bar-bg { height: 6px; background: var(--bg-dark); border-radius: 3px; }
        .alloc-bar-fill { height: 100%; border-radius: 3px; }
        .alloc-icon { position: absolute; top: 2rem; right: 2.5rem; }

        /* ─── PAYMENT MODAL ─── */
        .pay-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.85);
          z-index: 3000; display: flex; align-items: center; justify-content: center;
          padding: 1rem;
        }
        .pay-modal {
          background: #0f172a;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          width: 100%; max-width: 480px;
          max-height: 90vh; overflow-y: auto;
          box-shadow: 0 40px 100px rgba(0,0,0,0.6);
        }
        .pay-modal-header {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.5rem 1.75rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: linear-gradient(135deg, rgba(249,115,22,0.12), rgba(99,102,241,0.08));
        }
        .pay-modal-label { font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.25rem; }
        .pay-modal-amount { font-size: 2rem; font-weight: 800; color: var(--secondary); font-family: var(--font-heading); }
        .pay-close-btn {
          width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1); color: var(--text-muted);
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s;
        }
        .pay-close-btn:hover { background: rgba(255,255,255,0.12); color: var(--text-main); }

        .pay-modal-body { padding: 1.5rem 1.75rem; }

        /* Method Tabs */
        .pay-methods-tab {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 0.5rem; margin-bottom: 1.75rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 14px; padding: 0.4rem;
        }
        .pay-tab-btn {
          display: flex; flex-direction: column; align-items: center; gap: 0.35rem;
          padding: 0.65rem 0.25rem; border-radius: 10px;
          color: var(--text-muted); font-size: 0.75rem; font-weight: 600;
          transition: all 0.2s;
        }
        .pay-tab-btn.active {
          background: var(--secondary); color: white;
          box-shadow: 0 4px 12px rgba(249,115,22,0.3);
        }
        .pay-tab-btn:hover:not(.active) { background: rgba(255,255,255,0.05); color: var(--text-main); }

        /* Form fields */
        .pay-content { display: flex; flex-direction: column; gap: 0; }
        .pay-field { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
        .pay-field label { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
        .pay-field input, .pay-field select {
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px; padding: 0.85rem 1rem;
          color: var(--text-main); font-size: 0.95rem; outline: none;
          transition: border-color 0.2s;
        }
        .pay-field input:focus, .pay-field select:focus { border-color: var(--secondary); }
        .pay-field select { appearance: none; cursor: pointer; }
        .pay-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

        /* Pay submit button */
        .pay-submit-btn {
          width: 100%; margin-top: 0.5rem;
          padding: 1rem 1.5rem;
          background: linear-gradient(135deg, var(--secondary), #f59e0b);
          color: white; font-weight: 700; font-size: 1rem;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center; gap: 0.5rem;
          box-shadow: 0 12px 30px rgba(249,115,22,0.35);
          transition: all 0.2s;
        }
        .pay-submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 16px 40px rgba(249,115,22,0.45); }
        .pay-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        /* Spinner */
        .pay-spinner {
          width: 18px; height: 18px; border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white; border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* UPI specific */
        .upi-qr-section { display: flex; flex-direction: column; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; }
        .upi-qr-box {
          background: white; padding: 1rem; border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .upi-scan-hint { color: var(--text-muted); font-size: 0.85rem; }
        .upi-id-row {
          display: flex; align-items: center; gap: 0.75rem;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 100px; padding: 0.5rem 0.75rem 0.5rem 1.25rem;
        }
        .upi-id-text { font-size: 0.9rem; color: var(--text-main); font-weight: 600; }
        .upi-copy-btn {
          display: flex; align-items: center; gap: 0.35rem;
          background: rgba(249,115,22,0.15); color: var(--secondary);
          border: 1px solid rgba(249,115,22,0.3); border-radius: 100px;
          padding: 0.3rem 0.75rem; font-size: 0.8rem; font-weight: 600;
          transition: background 0.2s;
        }
        .upi-copy-btn:hover { background: rgba(249,115,22,0.25); }
        .pay-divider { display: flex; align-items: center; gap: 1rem; margin: 1.25rem 0; color: var(--text-muted); font-size: 0.8rem; }
        .pay-divider::before, .pay-divider::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.08); }

        .upi-apps-row { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .upi-app-chip {
          display: flex; align-items: center; gap: 0.5rem;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 100px; padding: 0.35rem 0.85rem;
          color: var(--text-muted); font-size: 0.8rem; font-weight: 600;
          transition: all 0.2s;
        }
        .upi-app-chip:hover { border-color: var(--app-color, var(--secondary)); color: var(--text-main); }
        .upi-app-avatar {
          width: 22px; height: 22px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: white; font-size: 0.7rem; font-weight: 800;
        }

        /* Card preview */
        .card-preview {
          background: linear-gradient(135deg, #1e3a5f, #0f2040);
          border-radius: 16px; padding: 1.5rem; margin-bottom: 1.25rem;
          border: 1px solid rgba(255,255,255,0.1);
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        }
        .card-preview-chip {
          width: 36px; height: 26px; background: linear-gradient(135deg, #f59e0b, #d97706);
          border-radius: 5px; margin-bottom: 1.25rem;
        }
        .card-preview-num {
          font-size: 1.05rem; letter-spacing: 0.2em; color: rgba(255,255,255,0.9);
          font-family: monospace; margin-bottom: 1rem;
        }
        .card-preview-footer { display: flex; justify-content: space-between; color: rgba(255,255,255,0.6); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; }

        .pay-secure-note { display: flex; align-items: center; gap: 0.4rem; justify-content: center; color: var(--text-muted); font-size: 0.78rem; margin-top: 0.75rem; }

        /* Net Banking */
        .pay-section-label { font-size: 0.78rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.75rem; }
        .bank-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.6rem; }
        .bank-btn {
          display: flex; align-items: center; gap: 0.6rem;
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px; padding: 0.65rem 0.85rem;
          color: var(--text-muted); font-size: 0.82rem; font-weight: 600;
          transition: all 0.2s; text-align: left;
        }
        .bank-btn.active { border-color: var(--secondary); background: rgba(249,115,22,0.08); color: var(--secondary); }
        .bank-btn:hover:not(.active) { border-color: rgba(255,255,255,0.15); color: var(--text-main); }
        .bank-avatar {
          width: 28px; height: 28px; border-radius: 8px;
          background: linear-gradient(135deg, #334155, #1e293b);
          display: flex; align-items: center; justify-content: center;
          color: var(--secondary); font-weight: 800; font-size: 0.85rem; flex-shrink: 0;
        }

        /* Wallet */
        .wallet-grid { display: flex; flex-direction: column; gap: 0.6rem; }
        .wallet-btn {
          display: flex; align-items: center; gap: 0.85rem;
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px; padding: 0.85rem 1rem;
          color: var(--text-muted); font-size: 0.9rem; font-weight: 600;
          transition: all 0.2s; position: relative;
        }
        .wallet-btn.active { border-color: var(--wc, var(--secondary)); background: rgba(var(--wc), 0.08); color: var(--text-main); }
        .wallet-btn:hover:not(.active) { border-color: rgba(255,255,255,0.15); color: var(--text-main); }
        .wallet-logo {
          width: 36px; height: 36px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: white; font-weight: 800; font-size: 1rem; flex-shrink: 0;
        }
        .wallet-check { margin-left: auto; color: var(--secondary); }

        /* Modal Footer */
        .pay-modal-footer {
          display: flex; align-items: center; justify-content: center; gap: 0.75rem;
          padding: 1rem 1.75rem;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .pay-modal-footer img { opacity: 0.5; height: 20px; }

        /* Success overlay */
        .success-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 4000; display: flex; align-items: center; justify-content: center; }
        .success-content { padding: 4rem; border-radius: var(--radius-lg); text-align: center; max-width: 500px; }
        .success-icon { margin-bottom: 2rem; animation: pulse-slow 2s infinite; }
        .success-content h2 { font-size: 2.2rem; margin-bottom: 1rem; }
        .success-content p { color: var(--text-muted); margin-bottom: 2rem; }
        .close-success { padding: 1rem 2.5rem; background: var(--secondary); color: white; border-radius: 100px; font-weight: 700; }

        @media (max-width: 1024px) {
          .donate-grid { grid-template-columns: 1fr; gap: 3rem; }
          .donate-card, .goal-container, .allocation-card { padding: 2.5rem 1.5rem; }
          .donate-header h2 { font-size: 1.8rem; }
        }
        @media (max-width: 768px) {
          .amount-grid { grid-template-columns: repeat(2, 1fr); }
          .custom-amount-input { grid-column: span 2; }
          .pay-methods-tab { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .amount-grid { grid-template-columns: 1fr; }
          .custom-amount-input { grid-column: span 1; }
          .trust-badges { flex-direction: column; gap: 1rem; align-items: center; }
          .alloc-icon { display: none; }
          .pay-modal { border-radius: 20px 20px 0 0; max-height: 95vh; }
          .pay-overlay { align-items: flex-end; }
          .bank-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default Donate;
