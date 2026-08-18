export default function Input({ label, error, id, ...rest }) {
  return (
    <div className="field">
      {label && <label htmlFor={id}>{label}</label>}
      <input
        id={id}
        className={`input ${error ? "input-error" : ""}`}
        {...rest}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
