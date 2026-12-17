export default function Avbokning({ bokning, onAvboka }) {
  return (
    <button
      type="button"
      className="cancel-button"
      onClick={(event) => {
        event.stopPropagation();
        onAvboka(bokning);
      }}
    >
      Avboka
    </button>
  );
}