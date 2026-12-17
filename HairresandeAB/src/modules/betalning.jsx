export default function Betalning({ bokning, onBetalning }) {
  return (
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
  );
}