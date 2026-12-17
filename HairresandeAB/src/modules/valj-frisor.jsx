import { useMemo, useState } from "react";
import Kalender from "./kalender";
import { BEHANDLINGAR } from "./behandligar";

const FRISORER = ["Britt-Marie", "Ronny", "Kim", "Laila"];

export default function ValjFrisor({ kunder = [] }) {
  const [vald, setVald] = useState(FRISORER[0]);
  const [kundIndex, setKundIndex] = useState("");
  const [valdBehandling, setValdBehandling] = useState("");
  const [bokningsmeddelande, setBokningsmeddelande] = useState("");
  const [bokningar, setBokningar] = useState(
    Object.fromEntries(FRISORER.map((frisor) => [frisor, []]))
  );

  const valdBehandlingData = useMemo(
    () => BEHANDLINGAR.find((behandling) => behandling.id === valdBehandling),
    [valdBehandling]
  );

  function boka(tid) {
    setBokningsmeddelande("");

    if (kundIndex === "") {
      setBokningsmeddelande("Välj en kund först.");
      return;
    }
    if (!valdBehandlingData) {
      setBokningsmeddelande("Välj en behandling efter att du valt tid.");
      return;
    }

    setBokningar((tidigare) => ({
      ...tidigare,
      [vald]: [
        ...tidigare[vald],
        {
          start: tid,
          behandling: valdBehandlingData,
          kund: kunder[Number(kundIndex)],
        },
      ],
    }));
    setBokningsmeddelande(
      `${valdBehandlingData.namn} bokad hos ${vald} kl. ${formatTid(tid)}.`
    );
  }

  function formatTid(minuter) {
    const timmar = Math.floor(minuter / 60);
    const rest = minuter % 60;
    return `${String(timmar).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }

  return (
    <main className="booking-page">
      <h2>Välj frisör</h2>
      <label className="form-field">
        Frisör
        <select value={vald} onChange={(e) => setVald(e.target.value)}>
          {FRISORER.map((frisor) => (
            <option key={frisor} value={frisor}>
              {frisor}
            </option>
          ))}
        </select>
      </label>

      <label className="form-field">
        Kund
        <select value={kundIndex} onChange={(e) => setKundIndex(e.target.value)}>
          <option value="">Välj kund</option>
          {kunder.map((kund, index) => (
            <option key={`${kund.email}-${index}`} value={index}>
              {kund.name}
            </option>
          ))}
        </select>
      </label>

      <section>
        <h3>1. Välj ledig tid i kalendern</h3>
        <Kalender
          frisor={vald}
          bokningar={bokningar[vald]}
          behandling={valdBehandlingData}
          onBoka={boka}
        />
      </section>

      <section>
        <h3>2. Välj behandling</h3>
        <div className="treatment-grid">
          {BEHANDLINGAR.map((behandling) => (
            <button
              type="button"
              key={behandling.id}
              className={`treatment-card ${
                valdBehandling === behandling.id ? "selected" : ""
              }`}
              onClick={() => {
                setValdBehandling(behandling.id);
                setBokningsmeddelande("");
              }}
            >
              <strong>{behandling.namn}</strong>
              <span>{behandling.pris} kr</span>
              <span>{behandling.tid} min</span>
            </button>
          ))}
        </div>
      </section>

      {bokningsmeddelande && (
        <p className="booking-message" role="status">{bokningsmeddelande}</p>
      )}
    </main>
  );
}
