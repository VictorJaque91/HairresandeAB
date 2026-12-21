import { useMemo, useState } from "react";
import Kalender from "./kalender";
import { BEHANDLINGAR } from "./behandligar";
import Betalningssida from "./betalningssida";
import AddCustomer from "./AddCustomer";

const FRISORER = ["Britt-Marie", "Ronny", "Kim", "Laila"];

export default function ValjFrisor({
  kunder = [],
  inloggadFrisor,
  onAddCustomer,
}) {
  const [vald, setVald] = useState(inloggadFrisor || FRISORER[0]);
  const [kundIndex, setKundIndex] = useState("");
  const [valdBehandling, setValdBehandling] = useState("");
  const [valdTid, setValdTid] = useState(null);
  const [meddelande, setMeddelande] = useState("");
  const [betalningId, setBetalningId] = useState(null);
  const [bokningar, setBokningar] = useState(
    Object.fromEntries(FRISORER.map((frisor) => [frisor, []]))
  );

  const behandling = useMemo(
    () => BEHANDLINGAR.find((item) => item.id === valdBehandling),
    [valdBehandling]
  );

  function formatTid(minuter) {
    const timmar = Math.floor(minuter / 60);
    const rest = minuter % 60;
    return `${String(timmar).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }

  function boka(start) {
    if (kundIndex === "") {
      setMeddelande("Välj en kund först.");
      return;
    }
    if (!behandling) {
      setMeddelande("Välj en behandling först.");
      return;
    }

    const nyBokning = {
      id: `${Date.now()}-${start}`,
      start,
      behandling,
      kund: kunder[Number(kundIndex)],
      betald: false,
      betalningssatt: "",
    };
    setBokningar((tidigare) => ({
      ...tidigare,
      [vald]: [...tidigare[vald], nyBokning],
    }));
    const sluttid = start + behandling.tid;
    setMeddelande(
      `${behandling.namn} bokad hos ${vald} från kl. ${formatTid(start)} till kl. ${formatTid(sluttid)}.`
    );
    setValdTid(null);
  }

  function valjTid(start) {
    setValdTid(start);
    setMeddelande(
      `Vald starttid: ${formatTid(start)}${
        behandling ? ` till ${formatTid(start + behandling.tid)}` : ""
      }.`
    );
  }

  function bekraftaBokning() {
    if (valdTid === null) {
      setMeddelande("Välj en tid i kalendern först.");
      return;
    }
    boka(valdTid);
  }

  function avboka(bokning) {
    setBokningar((tidigare) => ({
      ...tidigare,
      [vald]: tidigare[vald].filter((item) => item.id !== bokning.id),
    }));
    setMeddelande(
      `${bokning.behandling.namn} kl. ${formatTid(bokning.start)} har avbokats.`
    );
  }

  function uppdateraBetalning(bokning, betald) {
    setBokningar((tidigare) => ({
      ...tidigare,
      [vald]: tidigare[vald].map((item) =>
        item.id === bokning.id ? { ...item, betald } : item
      ),
    }));
    setMeddelande(
      `${bokning.behandling.namn} markerad som ${betald ? "betald" : "obetald"}.`
    );
  }

  function uppdateraBetalningssatt(bokning, betalningssatt) {
    setBokningar((tidigare) => ({
      ...tidigare,
      [vald]: tidigare[vald].map((item) =>
        item.id === bokning.id ? { ...item, betalningssatt } : item
      ),
    }));
  }

  function startaBetalning(bokning) {
    if (!bokning.betalningssatt) {
      setMeddelande("Välj Swish eller Kort innan du betalar.");
      return;
    }
    setMeddelande("");
    setBetalningId(bokning.id);
  }

  function bekraftaBetalning() {
    const bokning = bokningar[vald].find((item) => item.id === betalningId);
    if (!bokning) return;

    setBokningar((tidigare) => ({
      ...tidigare,
      [vald]: tidigare[vald].map((item) =>
        item.id === bokning.id ? { ...item, betald: true } : item
      ),
    }));
    setBetalningId(null);
    setMeddelande(`${bokning.behandling.namn} markerad som betald.`);
  }

  const bokningAttBetala = bokningar[vald].find(
    (item) => item.id === betalningId
  );

  if (bokningAttBetala) {
    return (
      <Betalningssida
        bokning={bokningAttBetala}
        onTillbaka={() => setBetalningId(null)}
        onBekrafta={bekraftaBetalning}
      />
    );
  }

  return (
    <main className="booking-page">
      <h2>Välj frisör</h2>
      <AddCustomer onAdd={onAddCustomer} />

      <label className="form-field">
        Frisör
        <select
          value={vald}
          onChange={(event) => {
            setVald(event.target.value);
            setValdTid(null);
            setMeddelande("");
          }}
        >
          {FRISORER.map((frisor) => (
            <option key={frisor} value={frisor}>
              {frisor}
            </option>
          ))}
        </select>
      </label>
      <label className="form-field">
        Kund
        <select value={kundIndex} onChange={(event) => setKundIndex(event.target.value)}>
          <option value="">Välj kund</option>
          {kunder.map((kund, index) => (
            <option key={`${kund.email}-${index}`} value={index}>
              {kund.name} — {kund.email} — {kund.phone}
            </option>
          ))}
        </select>
      </label>

      <section>
        <h3>Välj behandling</h3>
        <div className="treatment-grid">
          {BEHANDLINGAR.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`treatment-card ${valdBehandling === item.id ? "selected" : ""}`}
              onClick={() => setValdBehandling(item.id)}
            >
              <strong>{item.namn}</strong>
              <span>{item.pris} kr</span>
              <span>{item.tid} min</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>Kalender – {vald}</h3>
        <Kalender
          frisor={vald}
          bokningar={bokningar[vald]}
          behandling={behandling}
          onBoka={boka}
          onValjTid={valjTid}
          valdTid={valdTid}
          onAvboka={avboka}
          onBetalning={uppdateraBetalning}
          onBetalningssatt={uppdateraBetalningssatt}
          onBetala={startaBetalning}
        />
      </section>

      {valdTid !== null && (
        <button type="button" className="confirm-button" onClick={bekraftaBokning}>
          Bekräfta bokning kl. {formatTid(valdTid)}
        </button>
      )}

      {meddelande && <p className="booking-message" role="status">{meddelande}</p>}
    </main>
  );
}
