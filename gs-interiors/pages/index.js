import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(form),
      headers: { "Content-Type": "application/json" },
    });
    alert("Enquiry submitted!");
  };

  return (
    <div style={{ fontFamily: "sans-serif", background: "#0a0a0a", color: "#fff" }}>
      
      {/* HERO */}
      <section style={{ padding: "100px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "50px", color: "#d4af37" }}>GS Interiors</h1>
        <p>Dream it. We build it.</p>
        <button style={{ padding: "10px 20px", background: "#d4af37", border: "none" }}>
          Book Consultation
        </button>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "50px" }}>
        <h2>Our Services</h2>
        <ul>
          <li>Modular Kitchens</li>
          <li>Living Room Design</li>
          <li>Bedroom Interiors</li>
          <li>False Ceiling & Lighting</li>
        </ul>
      </section>

      {/* CONTACT */}
      <section style={{ padding: "50px" }}>
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})} /><br/>
          <input placeholder="Phone" onChange={(e) => setForm({...form, phone: e.target.value})} /><br/>
          <textarea placeholder="Message" onChange={(e) => setForm({...form, message: e.target.value})} /><br/>
          <button type="submit">Submit</button>
        </form>
      </section>

    </div>
  );
}