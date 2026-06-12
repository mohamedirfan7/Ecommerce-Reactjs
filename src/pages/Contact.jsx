import React, { useState } from 'react';
import { Mail, Phone as PhoneIcon, MapPin, Send, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { faqs } from '../utils/sampleData';
import { useShop } from '../context/ShopContext';

const Contact = () => {
  const { addToast } = useShop();

  // Contact Form state
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Collapsible FAQ state: tracks active index or null
  const [activeFaq, setActiveFaq] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      addToast('Please fill out all required fields.', 'error');
      return;
    }
    addToast(`Thank you, ${form.name}. Your inquiry has been received!`, 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const toggleFaq = (index) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div className="container section-padding" style={{ minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 className="heading-serif" style={{ fontSize: '2.75rem', marginBottom: '12px' }}>Contact Aura Support</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Have questions regarding our product lines, sizing, order shipments, or collaborations? Drop us a line!
        </p>
      </div>

      <div className="contact-layout">
        {/* Left: Contact Info */}
        <div className="contact-info-box">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h2 className="heading-serif" style={{ fontSize: '1.75rem' }}>Get in Touch</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Our dedicated customer experience team is active Monday through Friday, 9:00 AM to 6:00 PM EST.</p>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon"><Mail size={20} /></div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Email Support</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>support@aura.com</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Response within 24 hours</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon"><PhoneIcon size={20} /></div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Call Us</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>+1 (800) 234-AURA</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Toll free support</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon"><MapPin size={20} /></div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Headquarters</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>742 Innovation Blvd, Suite 100</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>New York, NY 10001</p>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="checkout-form-box">
          <h2 className="checkout-section-title" style={{ fontSize: '1.25rem' }}>Send a Message</h2>
          <form onSubmit={handleFormSubmit}>
            <div className="form-group">
              <label htmlFor="contName" className="form-label">Your Name *</label>
              <input
                type="text"
                id="contName"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="form-control"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contEmail" className="form-label">Email Address *</label>
              <input
                type="email"
                id="contEmail"
                name="email"
                value={form.email}
                onChange={handleInputChange}
                placeholder="john@example.com"
                className="form-control"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contSubject" className="form-label">Subject</label>
              <input
                type="text"
                id="contSubject"
                name="subject"
                value={form.subject}
                onChange={handleInputChange}
                placeholder="Order question, custom request..."
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contMessage" className="form-label">Message *</label>
              <textarea
                id="contMessage"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleInputChange}
                placeholder="How can our support team assist you today?"
                className="form-control"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '48px', marginTop: '10px' }}>
              Send Inquiry <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* FAQ Accordion Section */}
      <section className="faq-section">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="section-title heading-serif" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <HelpCircle size={24} style={{ color: 'var(--primary)' }} /> Frequently Asked Questions
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Find quick solutions to common concerns before mailing.</p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                onClick={() => toggleFaq(index)}
                className="faq-question"
                style={{ width: '100%', textAlign: 'left', border: 'none', background: 'none' }}
                aria-expanded={activeFaq === index}
              >
                <span>{faq.question}</span>
                {activeFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              
              {/* Collapsible body */}
              {activeFaq === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
