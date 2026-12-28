import { Link } from "react-router-dom";
import "./Services.css";

const services = [
  ["01", "Compressed Biogas (CBG)", "Biogas that is cleaned and compressed for use as a fuel.", ["Industrial heating", "Vehicle fuel", "Commercial use"]],
  ["02", "Bioenergy Solutions", "Turning organic material into useful energy.", ["Agricultural residue", "Cattle dung", "Food waste"]],
  ["03", "Renewable & Circular Energy", "Putting waste back to work instead of throwing it away.", ["Less waste", "Organic manure", "Cleaner surroundings"]]
];

export default function Services() {
  return (
    <div className="services">
      <div className="services-intro">
        <h1>Our Services</h1>
        <p>What we are preparing to offer as our compressed biogas venture takes shape.</p>
      </div>

      <div className="services-cards">
        {services.map(([number, title, text, points]) => (
          <article key={title}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}
      </div>

      <div className="services-cta">
        <strong>Have organic waste to supply, or want to buy CBG?</strong>
        <Link to="/contact">Talk to us →</Link>
      </div>
    </div>
  );
}
