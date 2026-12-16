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

export default function Kalender({ frisor, bokningar = [] }) {
  const tider = skapaTider();

  function status(timme) {
    if (timme === LUNCH) return "lunch";
    if (bokningar.includes(timme)) return "bokad";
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
          return (
            <li
              key={timme}
              style={{
                background: farg[s],
                color: "white",
                fontWeight: "bold",
                borderRadius: "4px",
                padding: "6px 10px",
                marginBottom: "3px",
              }}
            >
              {String(timme).padStart(2, "0")}:00–
              {String(timme + 1).padStart(2, "0")}:00 — {text[s]}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
