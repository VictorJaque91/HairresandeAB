const START = 8; // 08:00
const SLUT = 17; // 17:00
const LUNCH = 12; // 12:00–13:00

function skapaTider() {
  const tider = [];
  for (let timme = START; timme < SLUT; timme++) {
    tider.push(timme);
  }
  return tider;
}

export default function Kalender({ frisor, bokningar = [], onBoka }) {
  const tider = skapaTider();

  function hittaBokning(timme) {
    return bokningar.find((b) => b.timme === timme);
  }

  function status(timme) {
    if (timme === LUNCH) return "lunch";
    if (hittaBokning(timme)) return "bokad";
    return "ledig";
  }

  const text = {
    lunch: "Lunch",
    bokad: "Bokad",
    ledig: "Ledig",
  };

  const farg = {
    lunch: "#9e9e9e",
    bokad: "#e53935",
    ledig: "#43a047",
  };

  return (
    <div>
      <h3>Kalender – {frisor}</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tider.map((timme) => {
          const s = status(timme);
          const bokbar = s === "ledig" && onBoka;
          const bokning = hittaBokning(timme);
          return (
            <li
              key={timme}
              onClick={bokbar ? () => onBoka(timme) : undefined}
              style={{
                background: farg[s],
                color: "white",
                fontWeight: "bold",
                borderRadius: "4px",
                padding: "6px 10px",
                marginBottom: "3px",
                cursor: bokbar ? "pointer" : "default",
              }}
            >
              {String(timme).padStart(2, "0")}:00–
              {String(timme + 1).padStart(2, "0")}:00 — {text[s]}
              {bokbar && " (klicka för att boka)"}
              {bokning && (
                <div style={{ fontWeight: "normal", fontSize: "0.85em" }}>
                  {bokning.kund.name} · {bokning.kund.email} ·{" "}
                  {bokning.kund.phone}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
