export default function quinto() {
  const sub = "Isso é JS!";
  const trechoH3 = <h3>{3 + 3}</h3>;
  return (
    <div>
      <h1>integração JS e JSX</h1>
      <h2>{sub}</h2>
      {trechoH3}
      <h4>{Math.max(1555, 588)}</h4>
      <h5>{entre(9.6, 1, 10)}</h5>
    </div>
  );
}

function entre(valor, min, max) {
  if (valor >= min && valor <= max) {
    return "Yes";
  } else {
    return "No";
  }
}

entre(50, 2, 250);
