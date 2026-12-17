export default function Betalning({
  bokning,
  onBetalning,
  onBetalningssatt,
  onBetala,
}) {
  return (
    <>
      <label className="payment-checkbox">
        <input
          type="checkbox"
          checked={Boolean(bokning.betald)}
          onChange={(event) => {
            event.stopPropagation();
            onBetalning(bokning, event.target.checked);
          }}
          onClick={(event) => event.stopPropagation()}
        />
        Betald
      </label>
      <label className="payment-method">
        Betalsätt
        <select
          aria-label={`Betalsätt för ${bokning.kund.name}`}
          value={bokning.betalningssatt || ""}
          onChange={(event) => {
            event.stopPropagation();
            onBetalningssatt(bokning, event.target.value);
          }}
          onClick={(event) => event.stopPropagation()}
        >
          <option value="">Välj</option>
          <option value="Swish">Swish</option>
          <option value="Kort">Kort</option>
        </select>
      </label>
      {!bokning.betald && (
        <button
          type="button"
          className="pay-button"
          onClick={(event) => {
            event.stopPropagation();
            onBetala(bokning);
          }}
        >
          Betala
        </button>
      )}
    </>
  );
}