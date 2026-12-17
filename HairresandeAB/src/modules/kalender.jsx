const START = 8 * 60;
const SLUT = 17 * 60;
const LUNCH_START = 12 * 60;
const LUNCH_SLUT = 13 * 60;
const INTERVALL = 30;

function formatTid(minuter) {
  const timmar = Math.floor(minuter / 60);
  const rest = minuter % 60;
  return `${String(timmar).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

function skapaTider() {
  const tider = [];
  for (let minut = START; minut < SLUT; minut += INTERVALL) {
    tider.push(minut);
  }
  return tider;
}

export default function Kalender({ frisor, bokningar = [], behandling, onBoka }) {
  const tider = skapaTider();

  function hittaBokning(start) {
    return bokningar.find((bokning) => {
      const bokningSlut = bokning.start + bokning.behandling.tid;
      return start >= bokning.start && start < bokningSlut;
    });
  }

  function lunch(start) {
    return start >= LUNCH_START && start < LUNCH_SLUT;
  }

  function tillrackligtTid(start) {
    if (!behandling) return true;
    const slut = start + behandling.tid;
    if (start >= LUNCH_START && start < LUNCH_SLUT) return false;
    if (slut > LUNCH_START && start < LUNCH_SLUT) return false;
    if (slut > SLUT) return false;
    return !bokningar.some((bokning) => {
      const bokningSlut = bokning.start + bokning.behandling.tid;
      return start < bokningSlut && slut > bokning.start;
    });
  }

  function status(start) {
    if (lunch(start)) return "lunch";
    if (hittaBokning(start)) return "bokad";
    if (behandling && !tillrackligtTid(start)) return "bokad";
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
      <ul className="calendar-list">
        {tider.map((start) => {
          const s = status(start);
          const bokbar = s === "ledig" && onBoka;
          const bokning = hittaBokning(start);
          return (
            <li
              key={start}
              onClick={bokbar ? () => onBoka(start) : undefined}
              className="calendar-slot"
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
              {formatTid(start)}–{formatTid(start + 30)} — {text[s]}
              {bokbar && " (klicka för att boka)"}
              {bokning && (
                <div style={{ fontWeight: "normal", fontSize: "0.85em" }}>
                  {bokning.kund.name} · {bokning.behandling.namn} ·{" "}
                  {bokning.behandling.pris} kr
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
