import { useState } from "react";

export class Customer {
  constructor(name, email, phone) {
    if (!Customer.isValidEmail(email)) {
      throw new Error("Ogiltig e-postadress");
    }
    if (!Customer.isValidPhone(phone)) {
      throw new Error("Ogiltigt telefonnummer");
    }

    this.name = name;
    this.email = email;
    this.phone = phone;
  }

  static isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  static isValidPhone(phone) {
    return /^\+?[\d\s-]{7,15}$/.test(phone);
  }
}

export default function AddCustomer({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const customer = new Customer(name, email, phone);
      onAdd?.(customer);
      setName("");
      setEmail("");
      setPhone("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="customer-form" onSubmit={handleSubmit}>
      <div className="customer-form-heading">
        <h2>Ny kund</h2>
        <p>Lägg till kunduppgifter</p>
      </div>

      <div className="customer-fields">
        <label className="customer-field">
          Namn
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="För- och efternamn"
            required
          />
        </label>

        <label className="customer-field">
          E-post
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="namn@example.se"
            required
          />
        </label>

        <label className="customer-field">
          Telefonnummer
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="070 123 45 67"
            required
          />
        </label>
      </div>

      {error && <p className="customer-error">{error}</p>}

      <button className="customer-submit" type="submit">
        Lägg till kund
      </button>
    </form>
  );
}
