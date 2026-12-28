import ContactForm from "../ContactForm.jsx";
import "./Contact.css";

const address = "B-1201, Palladium Sky, B/H Gangeshwar Mahadev Temple, Besides SMC Reading Room, Adajan, Surat - 395009";
const mail = "sattvagreenbioenergyllp@gmail.com";

export default function Contact() {
  return (
    <div className="contact">
      <div className="contact-info">
        <h1>Contact Us</h1>
        <p>Have organic waste to supply, or interested in CBG? Send us an enquiry.</p>
        <p><strong>Address:</strong> {address}</p>
        <p><strong>Email:</strong> <a href={"mailto:" + mail}>{mail}</a></p>
        <iframe
          title="Office location"
          loading="lazy"
          src={"https://www.google.com/maps?q=" + encodeURIComponent("Palladium Sky, Adajan, Surat 395009") + "&output=embed"}
        />
      </div>

      <div className="contact-form">
        <h2>Send an enquiry</h2>
        <ContactForm />
      </div>
    </div>
  );
}
