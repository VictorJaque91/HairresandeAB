import Avbokning from "./Avbokning";
import Betalning from "./betalning";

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

export default function Kalender({
  frisor,
  bokningar = [],
  behandling,
  onBoka,
  onValjTid,
  valdTid,
  onAvboka,
  onBetalning,
  onBetalningssatt,
  onBetala,
}) {
  const tider = skapaTider();

  function hittaBokning(start) {
    return bokningar.find((bokning) => {
      const slut = bokning.start + bokning.behandling.tid;
      return start >= bokning.start && start < slut;
    });
  }

  function lunch(start) {
    return start >= LUNCH_START && start < LUNCH_SLUT;
  }

  function rymmerBehandling(start) {
    if (!behandling) return true;
    const slut = start + behandling.tid;
    if (lunch(start) || (slut > LUNCH_START && start < LUNCH_SLUT)) return false;
    if (slut > SLUT) return false;
    return !bokningar.some((bokning) => {
      const bokningSlut = bokning.start + bokning.behandling.tid;
      return start < bokningSlut && slut > bokning.start;
    });
  }

  function status(start) {
    if (lunch(start)) return "lunch";
    if (hittaBokning(start)) return "bokad";
    if (behandling && !rymmerBehandling(start)) return "bokad";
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
      <ul className="calendar-list">
        {tider.map((start) => {
          const s = status(start);
          const bokbar = s === "ledig" && (onValjTid || onBoka);
          const bokning = hittaBokning(start);
          const kanAvboka = bokning && bokning.start === start;
          const vald = valdTid === start;
          return (
            <li
              key={start}
              onClick={
                bokbar
                  ? () => (onValjTid ? onValjTid(start) : onBoka(start))
                  : undefined
              }
              className="calendar-slot"
              style={{
                background: vald
                  ? "#1565c0"
                  : bokning?.betald
                    ? "#e91e63"
                    : farg[s],
                color: "white",
                fontWeight: "bold",
                borderRadius: "4px",
                padding: "6px 10px",
                marginBottom: "3px",
                cursor: bokbar ? "pointer" : "default",
              }}
            >
              {formatTid(start)}–{formatTid(start + INTERVALL)} — {text[s]}
              {bokbar && " (klicka för att boka)"}
              {bokning && (
                <div style={{ fontWeight: "normal", fontSize: "0.85em" }}>
                  {kanAvboka ? (
                    <div className="booking-details">
                      <strong>{bokning.kund.name}</strong>
                      <span>{bokning.kund.email}</span>
                      <span>{bokning.kund.phone}</span>
                      <span>
                        {bokning.behandling.namn} ·{" "}
                        {formatTid(bokning.start)}–
                        {formatTid(bokning.start + bokning.behandling.tid)} ·{" "}
                        {bokning.behandling.pris} kr
                      </span>
                    </div>
                  ) : (
                    `${bokning.kund.name} · ${bokning.behandling.namn}`
                  )}
                  {kanAvboka && (
                    <div className="booking-actions">
                      {onBetalning && (
                        <Betalning
                          bokning={bokning}
                          onBetalning={onBetalning}
                          onBetalningssatt={onBetalningssatt}
                          onBetala={onBetala}
                        />
                      )}
                      {onAvboka && (
                        <Avbokning bokning={bokning} onAvboka={onAvboka} />
                      )}
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
