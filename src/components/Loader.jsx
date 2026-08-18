export default function Loader({ message = "Loading..." }) {
  return (
    <div className="state-block" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}
