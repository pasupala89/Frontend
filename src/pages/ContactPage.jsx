import { useDispatch, useSelector } from "react-redux";
import Icon from "../components/Icon.jsx";
import { resetContact, submitContact } from "../store.js";

function ContactForm() {
  const dispatch = useDispatch();
  const submitted = useSelector((state) => state.ui.contactSubmitted);

  function handleSubmit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    dispatch(submitContact());
  }

  if (submitted) {
    return (
      <div className="form-success" role="status" data-testid="contact-success">
        <span className="form-success__icon"><Icon name="check" size={24} /></span>
        <h3>Thanks for reaching out.</h3>
        <p>
          Your message is ready for our team. This demo form does not send data
          to a server.
        </p>
        <button
          className="text-link"
          type="button"
          data-testid="contact-reset"
          onClick={() => dispatch(resetContact())}
        >
          Send another message <Icon name="arrow" size={16} />
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="contact-card__heading">
        <h3>Start a conversation</h3>
        <p>Share a few details and we&apos;ll take it from there.</p>
      </div>
      <form
        className="contact-form"
        onSubmit={handleSubmit}
        data-testid="contact-form"
      >
        <div className="form-row">
          <label>
            Your name
            <input
              type="text"
              name="name"
              placeholder="Jane Smith"
              autoComplete="name"
              data-testid="contact-name"
              required
            />
          </label>
          <label>
            Work email
            <input
              type="email"
              name="email"
              placeholder="jane@company.com"
              autoComplete="email"
              data-testid="contact-email"
              required
            />
          </label>
        </div>
        <label>
          What can we help with?
          <select
            name="service"
            defaultValue=""
            data-testid="contact-service"
            required
          >
            <option value="" disabled>Select a service</option>
            <option>Cloud solutions</option>
            <option>Colocation</option>
            <option>Backup &amp; recovery</option>
            <option>Managed IT</option>
            <option>Something else</option>
          </select>
        </label>
        <label>
          A little more about it
          <textarea
            name="message"
            rows="3"
            placeholder="Tell us what you have in mind..."
            data-testid="contact-message"
            required
          />
        </label>
        <button
          className="button button--primary contact-form__submit"
          type="submit"
          data-testid="contact-submit"
        >
          Send your message <Icon name="arrow" size={17} />
        </button>
        <p className="form-note">
          Your details stay private. No pressure, just a conversation.
        </p>
      </form>
    </>
  );
}

export default function ContactPage() {
  return (
    <section
      className="contact section-pad"
      id="contact"
      data-testid="contact-page"
    >
      <div className="container contact__layout">
        <div className="contact__copy">
          <span className="eyebrow">Let&apos;s make IT easier</span>
          <h2>Tell us what you&apos;re working on.</h2>
          <p>
            Have a question, a project in mind, or just want to know what your
            options are? We&apos;re happy to talk it through.
          </p>
          <div className="contact__details">
            <a
              href="mailto:hello@babudatacenter.com"
              data-testid="contact-email-link"
            >
              <span><Icon name="mail" size={19} /></span>
              <span><small>Email us</small><b>hello@babudatacenter.com</b></span>
              <Icon name="arrowUpRight" size={15} />
            </a>
            <a href="tel:+15550142728" data-testid="contact-phone-link">
              <span><Icon name="phone" size={19} /></span>
              <span><small>Give us a call</small><b>+1 (555) 014-2728</b></span>
              <Icon name="arrowUpRight" size={15} />
            </a>
            <div className="contact__availability">
              <span className="status-dot" /> Friendly humans, Monday–Friday
            </div>
          </div>
        </div>
        <div className="contact-card" data-testid="contact-card">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
