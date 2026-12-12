import { FormEvent, useState } from 'react';
import { useWowReveal } from '../hooks/useWowReveal';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const headingReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.1s',
  });
  const formReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.15s',
  });
  const mapReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.25s',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-editorial">
      <div className="container">
        <div
          ref={headingReveal.ref}
          className={`about-editorial-header wow ${headingReveal.className}`}
          style={headingReveal.style}
        >
          <h2 className="about-editorial-title">
            Get In <span className="text-primary">Touch</span>
          </h2>

          <div className="about-editorial-side">
            <p className="about-editorial-micro mb-0">
              Addis Ababa Desk
              <br />
              Direct Import Quotes
              <br />
              Fast Response
            </p>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          <div
            ref={formReveal.ref}
            className={`col-lg-6 wow ${formReveal.className}`}
            style={formReveal.style}
          >
            <div className="contact-editorial-card h-100">
              <div className="mb-4">
                <span className="vehicle-editorial-tag d-block mb-1">Import Inquiry</span>
                <h3 className="contact-editorial-title">Send Us A Message</h3>
                <p className="contact-editorial-sub mb-0">
                  Tell us the vehicle model you are looking to import or ask about shipping and
                  customs clearance.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control contact-editorial-input"
                        id="name"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setSubmitted(false);
                        }}
                        required
                      />
                      <label htmlFor="name">Your Name</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control contact-editorial-input"
                        id="email"
                        placeholder="Your Email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setSubmitted(false);
                        }}
                        required
                      />
                      <label htmlFor="email">Your Email</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control contact-editorial-input"
                        id="subject"
                        placeholder="Vehicle Model or Subject"
                        value={subject}
                        onChange={(e) => {
                          setSubject(e.target.value);
                          setSubmitted(false);
                        }}
                        required
                      />
                      <label htmlFor="subject">Vehicle Model or Subject</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control contact-editorial-input"
                        placeholder="Leave a message here"
                        id="message"
                        style={{ height: '150px' }}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setSubmitted(false);
                        }}
                        required
                      ></textarea>
                      <label htmlFor="message">Message</label>
                    </div>
                  </div>
                  <div className="col-12 pt-2">
                    <div className="hero-cta-group w-100">
                      <button
                        type="submit"
                        className="hero-cta-pill border-0 flex-grow-1 text-center"
                      >
                        Send Message
                      </button>
                      <button
                        type="submit"
                        className="hero-cta-circle flex-shrink-0"
                        aria-label="Submit inquiry"
                      >
                        <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
                      </button>
                    </div>
                    {submitted && (
                      <p className="contact-editorial-success mt-3 mb-0">
                        Inquiry received. Our Addis Ababa import desk will reach out shortly.
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div
            ref={mapReveal.ref}
            className={`col-lg-6 wow ${mapReveal.className}`}
            style={mapReveal.style}
          >
            <div className="contact-map-card h-100">
              <div className="contact-map-frame-wrap">
                <iframe
                  className="w-100 h-100 border-0"
                  src="https://www.google.com/maps?q=8.9974,38.7868&z=14&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mekina Bole Addis Ababa Location Map"
                ></iframe>
              </div>
              <div className="contact-map-meta">
                <div>
                  <span className="vehicle-editorial-tag d-block">Showroom &amp; Import Desk</span>
                  <div className="contact-map-city">Bole, Addis Ababa, Ethiopia</div>
                </div>
                <a href="mailto:imports@mekina.et" className="contact-map-email">
                  imports@mekina.et
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
