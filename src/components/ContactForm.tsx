"use client";

import { useState } from "react";

// Opens the visitor's email app with the message filled in. Swap for a form service or Shopify Inbox later.
export function ContactForm({ to }: { to: string }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const subject = `[${data.get("topic")}] from ${data.get("name")}`;
        const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}\nOrder: ${data.get("order") || "n/a"}`;
        window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <label><span>Name</span><input name="name" required autoComplete="name" /></label>
      <label><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
      <label>
        <span>Topic</span>
        <select name="topic" defaultValue="Order">
          <option>Order</option>
          <option>Fragrance</option>
          <option>The Experience</option>
          <option>Press and partnerships</option>
          <option>Something else</option>
        </select>
      </label>
      <label><span>Order number (optional)</span><input name="order" /></label>
      <label><span>Message</span><textarea name="message" rows={5} required /></label>
      <button className="button button--solid">Send message</button>
      {sent ? <p className="muted small" role="status">Your email app should open with the message ready to send.</p> : null}
    </form>
  );
}
