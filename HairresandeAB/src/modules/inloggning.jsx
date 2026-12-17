import { useState } from "react";

export const FRISOR_KONTON = [
  { namn: "Britt-Marie", anvandarnamn: "britt-marie", losenord: "hair123" },
  { namn: "Ronny", anvandarnamn: "ronny", losenord: "hair123" },
  { namn: "Kim", anvandarnamn: "kim", losenord: "hair123" },
  { namn: "Laila", anvandarnamn: "laila", losenord: "hair123" },
];

export default function Inloggning({ onLogin }) {
  const [anvandarnamn, setAnvandarnamn] = useState("");
  const [losenord, setLosenord] = useState("");
  const [felmeddelande, setFelmeddelande] = useState("");

  function loggaIn(event) {
    event.preventDefault();
    const konto = FRISOR_KONTON.find(
      (item) =>
        item.anvandarnamn === anvandarnamn.trim().toLowerCase() &&
        item.losenord === losenord
    );

    if (!konto) {
      setFelmeddelande("Fel användarnamn eller lösenord.");
      return;
    }

    setFelmeddelande("");
    onLogin(konto.namn);
  }

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={loggaIn}>
        <h1>Logga in</h1>
        <p>Hairresande AB – personal</p>

        <label className="form-field">
          Användarnamn
          <input
            type="text"
            value={anvandarnamn}
            onChange={(event) => setAnvandarnamn(event.target.value)}
            autoComplete="username"
            required
          />
        </label>

        <label className="form-field">
          Lösenord
          <input
            type="password"
            value={losenord}
            onChange={(event) => setLosenord(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        {felmeddelande && (
          <p className="login-error" role="alert">{felmeddelande}</p>
        )}

        <button type="submit" className="login-button">Logga in</button>

        <details className="demo-accounts">
          <summary>Demokonton</summary>
          <p>Användarnamn: britt-marie, ronny, kim eller laila</p>
          <p>Lösenord: hair123</p>
        </details>
      </form>
    </main>
  );
}