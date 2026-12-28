import { useState } from "react";
import { Link } from "react-router-dom";
import "./About.css";

const facts = [
  ["Surat, GJ", "Registered office"],
  ["CBG", "Main focus"],
  ["Soon", "Plant opening"]
];

const tabs = {
  "Vision & Mission": [
    ["Our Vision", "A cleaner future where organic waste is valued as a source of energy."],
    ["Our Mission", "To turn organic waste into clean fuel through responsible and sustainable practices."]
  ],
  "Why CBG": [
    ["Less Waste", "Organic waste becomes a useful fuel."],
    ["Renewable Fuel", "An alternative to fossil natural gas."],
    ["Organic Manure", "Leftover slurry can be processed into manure."]
  ],
  "Our Values": [
    ["Sustainability", "Care for the environment."],
    ["Safety", "Safe working practices."],
    ["Transparency", "Honest, clear communication."],
    ["Community", "Working with local people."]
  ],
  "Our Plant": [
    ["Preparing our facility", "We are preparing our first compressed biogas venture."],
    ["Waste suppliers", "Do you generate organic waste? We would like to hear from you."],
    ["Fuel buyers", "Interested in CBG for your business? Talk to us early."]
  ]
};

export default function About() {
  const [active, setActive] = useState("Vision & Mission");

  return (
    <div className="about">
      <div className="about-top">
        <div>
          <span className="about-tag">Surat, Gujarat · Bioenergy venture</span>
          <h1>About Us</h1>
          <p>Sattva Green Bio-Energy LLP, based in Surat, is setting up a venture focused on compressed biogas and circular energy.</p>
          <div className="about-facts">
            {facts.map(([big, small]) => (
              <div key={small}><strong>{big}</strong><span>{small}</span></div>
            ))}
          </div>
        </div>
        <img src="/images/plant.svg" alt="Biogas plant illustration" />
      </div>

      <div className="about-bar">
        <div className="about-tabs">
          {Object.keys(tabs).map(name => (
            <button key={name} className={name === active ? "on" : ""} onClick={() => setActive(name)}>{name}</button>
          ))}
        </div>
        <Link to="/contact">Partner with us →</Link>
      </div>

      <div className="about-cards">
        {tabs[active].map(([title, text]) => (
          <article key={title}><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
    </div>
  );
}
