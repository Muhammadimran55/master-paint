"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: any) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert("Thanks for contacting Master Paints! (Demo only)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl card-shadow">
      <h1 className="text-2xl font-bold text-primary">Contact Us</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required className="w-full border rounded px-3 py-2" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Your Email" required className="w-full border rounded px-3 py-2" />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" rows={5} required className="w-full border rounded px-3 py-2" />
        <button type="submit" className="w-full bg-primary text-white py-2 rounded font-semibold">Send</button>
      </form>
    </div>
  );
}
