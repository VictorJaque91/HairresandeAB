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
    <form onSubmit={handleSubmit}>
      <h2>Ny kund</h2>

      <label>
        Namn
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>

      <label>
        E-post
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>

      <label>
        Telefonnummer
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </label>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Lägg till kund</button>
    </form>
  );
}
