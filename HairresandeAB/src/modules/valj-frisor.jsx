import { useState } from "react";
import Kalender from "./kalender";

const FRISORER = ["Britt-Marie", "Ronny", "Kim", "Laila"];

export default function ValjFrisor() {
  const [vald, setVald] = useState(FRISORER[0]);

  // Egna bokningar för varje frisör (timmar), exempeldata för test
  const [brittMarie, setBrittMarie] = useState([9, 10, 14]);
  const [ronny, setRonny] = useState([8, 13]);
  const [kim, setKim] = useState([11, 15, 16]);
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
    setBokningar[vald]([...bokningar[vald], timme]);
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

      <Kalender frisor={vald} bokningar={bokningar[vald]} onBoka={boka} />
    </div>
  );
}
