import { useState } from "react";
import Kalender from "./kalender";
import { Bokning } from "./kopplakund";

const FRISORER = ["Britt-Marie", "Ronny", "Kim", "Laila"];

export default function ValjFrisor({ customers = [] }) {
  const [vald, setVald] = useState(FRISORER[0]);
  const [valdKund, setValdKund] = useState(0);

  // Egna bokningar för varje frisör (Bokning-objekt)
  const [brittMarie, setBrittMarie] = useState([]);
  const [ronny, setRonny] = useState([]);
  const [kim, setKim] = useState([]);
  const [laila, setLaila] = useState([]);

  const bokningar = {
    "Britt-Marie": brittMarie,
    Ronny: ronny,
    Kim: kim,
    Laila: laila,
  };

  const setBokningar = {
    "Britt-Marie": setBrittMarie,
    Ronny: setRonny,
    Kim: setKim,
    Laila: setLaila,
  };

  function boka(timme) {
    const kund = customers[valdKund];
    if (!kund) return;
    setBokningar[vald]([...bokningar[vald], new Bokning(timme, kund)]);
  }

  return (
    <div>
      <h2>Välj frisör</h2>

      <label>
        Frisör
        <select value={vald} onChange={(e) => setVald(e.target.value)}>
          {FRISORER.map((frisor) => (
            <option key={frisor} value={frisor}>
              {frisor}
            </option>
          ))}
        </select>
      </label>

      <label style={{ marginLeft: "1rem" }}>
        Kund
        <select
          value={valdKund}
          onChange={(e) => setValdKund(Number(e.target.value))}
        >
          {customers.length === 0 && <option>Lägg till en kund först</option>}
          {customers.map((kund, i) => (
            <option key={i} value={i}>
              {kund.name}
            </option>
          ))}
        </select>
      </label>

      <Kalender frisor={vald} bokningar={bokningar[vald]} onBoka={boka} />
    </div>
  );
}
