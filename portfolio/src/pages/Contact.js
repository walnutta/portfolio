import { useEffect } from "react";


function Contact() {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="contact-page fade-in-top">

      <h1 className="contact-title">Contact Me</h1>

      <form name="contact"method="POST"data-netlify="true"className="contact-form">
   
        <input type="hidden" name="form-name" value="contact" />
        <label>
          Name:
          <input type="text" name="name" required />
        </label>

        <label>
          Email:
          <input type="email" name="email" required />
        </label>
        <label>
          Message:
          <textarea name="message" rows="5" required></textarea>
        </label>

        <button type="submit" className="glass-button contact-submit">
          Submit
        </button>
      </form>
    </main>
  );
}

export default Contact;
