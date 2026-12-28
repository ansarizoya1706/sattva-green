import { Link } from "react-router-dom";

const services = ["Compressed Biogas (CBG)", "Bioenergy Solutions", "Renewable & Circular Energy"];
const steps = ["Collect organic waste", "Digest it into biogas", "Purify the gas", "Compress it into CBG"];

export default function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <span className="tag">Plant opening soon</span>
          <h1>Clean energy from organic waste</h1>
          <p>Turning organic waste into useful fuel.</p>
          <Link className="btn" to="/contact">Send an enquiry</Link>
        </div>
        <img src="/images/plant.svg" alt="Biogas plant illustration" />
      </div>

      <div className="grid">
        <article>
          <h3>About our project</h3>
          <p>Sattva Green Bio-Energy LLP, based in Surat, is setting up a venture focused on compressed biogas and circular energy.</p>
        </article>
        <article>
          <h3>What we do</h3>
          <ul>{services.map(item => <li key={item}>{item}</li>)}</ul>
        </article>
        <article>
          <h3>How it works</h3>
          <ol>{steps.map(item => <li key={item}>{item}</li>)}</ol>
        </article>
      </div>
    </>
  );
}