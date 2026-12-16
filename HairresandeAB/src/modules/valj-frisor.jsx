import { useState } from "react";

const FRISORER = ["Britt-Marie", "Ronny", "Kim", "Laila"];

export default function ValjFrisor() {
  const [vald, setVald] = useState(FRISORER[0]);

  // Egna bokningar för varje frisör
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

      <h3>Bokningar för {vald}</h3>
      <ul>
        {bokningar[vald].length === 0 && <li>Inga bokningar</li>}
        {bokningar[vald].map((bokning, i) => (
          <li key={i}>{bokning}</li>
        ))}
      </ul>
    </div>
  );
}
