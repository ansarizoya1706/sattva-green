import { useState } from "react";

const empty = { name: "", phone: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("");
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function send(e) {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error();
      setForm(empty);
      setStatus("Enquiry sent. Thank you.");
    } catch {
      setStatus("Could not send. Please email us instead.");
    }
  }

  return (
    <form onSubmit={send}>
      <input name="name" placeholder="Your name" value={form.name} onChange={change} required />
      <input name="phone" type="tel" placeholder="Phone number" value={form.phone} onChange={change} required />
      <input name="email" type="email" placeholder="Email (optional)" value={form.email} onChange={change} />
      <textarea name="message" rows="4" placeholder="Message" value={form.message} onChange={change} required />
      <button>Send enquiry</button>
      <p role="status">{status}</p>
    </form>
  );
}