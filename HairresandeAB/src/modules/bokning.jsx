const START = 8; // 08:00
const SLUT = 17; // 17:00
const LUNCH = 12; // 12:00–13:00

export default function Bokning({ frisor, bokningar = [], onBoka }) {
  const ledigaTider = [];
  for (let timme = START; timme < SLUT; timme++) {
    if (timme === LUNCH) continue;
    if (bokningar.includes(timme)) continue;
    ledigaTider.push(timme);
  }

  return (
    <div>
      <h3>Boka tid hos {frisor}</h3>

      {ledigaTider.length === 0 && <p>Inga lediga tider</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {ledigaTider.map((timme) => (
          <button key={timme} onClick={() => onBoka(timme)}>
            {String(timme).padStart(2, "0")}:00–
            {String(timme + 1).padStart(2, "0")}:00
          </button>
        ))}
      </div>
    </div>
  );
}
