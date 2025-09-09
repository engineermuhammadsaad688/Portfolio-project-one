import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import './Contact.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import mail_icon from '../../assets/mail_icon.svg';
import location_icon from '../../assets/location_icon.svg';
import call_icon from '../../assets/call_icon.svg';

const Contact = () => {
  const [captchaToken, setCaptchaToken] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCaptcha = (value) => {
    // value is the token returned by Google
    if (value) {
      setCaptchaToken(value);
    } else {
      setCaptchaToken(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaToken) {
      alert("⚠️ Please verify the reCAPTCHA!");
      return;
    }

    setSubmitting(true);

    try {
      // Send token to your backend for verification
      const res = await fetch("/api/verify-recaptcha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: captchaToken })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("✅ Form submitted successfully!");
        // yahan apka API call / form processing hogi
      } else {
        alert("❌ reCAPTCHA verification failed. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Server error while verifying reCAPTCHA.");
    } finally {
      setSubmitting(false);
      // Reset captcha widget (optional)
      // if you keep a ref to ReCAPTCHA you can call recaptchaRef.current.reset()
      setCaptchaToken(null);
    }
  };

  return (
    <div className='contact'>
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={theme_pattern} alt="theme" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            I'm currently avaliable to take on new projects, so feel free to
            send me a message about anything that you want me to work on. You
            can contact anytime.
          </p>
          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="mail" /> <p>greatstackdev@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="call" /> <p>+772-825-524</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="location" /> <p>CA, United States</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form className='contact-right' onSubmit={handleSubmit}>
          <label>Your Name</label>
          <input type='text' placeholder='Enter your name' name='name' />

          <label>Your Email</label>
          <input type="email" placeholder="Enter your email" name='email' />

          <label>Write your message here</label>
          <textarea name="message" rows="8" placeholder='Enter your message'></textarea>

          {/* Google reCAPTCHA (replace SITE_KEY with your actual site key) */}
          <ReCAPTCHA
            sitekey="6Lcxc8MrAAAAAC2ocZuB1bZtK81tVQpCXvWuIZBo"
            RECAPTCHA_SECRET="6Lcxc8MrAAAAAI91H7lBU2WHDYt-TA7WtsFxDbbp"
            onChange={handleCaptcha}
          />

          <button type='submit' className="contact-submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit now"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
