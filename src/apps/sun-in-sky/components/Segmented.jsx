export default function Segmented({ label, value, options, onChange, accent }) {
  return (
    <div className="segmented" role="group" aria-label={label} style={{ '--accent': accent }}>
      {options.map((o) => (
        <button key={o.value} aria-pressed={value === o.value} aria-label={o.label} title={o.title} onClick={() => onChange(o.value)}>
          {o.text}
        </button>
      ))}
    </div>
  );
}
