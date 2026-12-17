export default function Betalningssida({ bokning, onTillbaka, onBekrafta }) {
  return (
    <main className="payment-page">
      <h2>Betalning</h2>
      <p>
        {bokning.behandling.namn} – {bokning.behandling.pris} kr
      </p>
      <p>
        Betalningsmetod: <strong>{bokning.betalningssatt}</strong>
      </p>
      <p>Bekräfta när betalningen är genomförd.</p>
      <button
        type="button"
        className="confirm-button"
        onClick={onBekrafta}
      >
        Bekräfta betalning
      </button>
      <button
        type="button"
        className="back-button"
        onClick={onTillbaka}
      >
        Tillbaka till kalendern
      </button>
    </main>
  );
}
