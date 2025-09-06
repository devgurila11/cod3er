function gerarLista(totalLista = 10) {
  const lista = [];
  for (let i = 1; i <= totalLista; i++) {
    lista.push(
      <span key={i}>
        {i}
        <br />
      </span>
    );
  }
  return lista;
}

export default function lista() {
  return <div>{gerarLista(50)}</div>;
}
