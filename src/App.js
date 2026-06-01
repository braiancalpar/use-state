import "./App.css";
import { useState } from "react";

function App() {
  // // const [estado, fnAtualizaEstado] = useState('')
  // const [nome, setNome] = useState('Kaladin')
  // function alterarNome() {
  //   setNome("Kaladin Filho da Tempestade");
  //   console.log(nome);
  // }
  const [endereco, setEndereco] = useState({});

  function manipularEndereco(evento) {
    const cep = evento.target.value;

    setEndereco({
      cep,
    });
    if (endereco.cep && cep.length === 8) {
      // obter o CEP
      fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((resposta) => resposta.json())
        .then((dados) => {
          setEndereco((enderecoAntigo) => {
            return {
              ...enderecoAntigo,
              bairro: dados.bairro,
              cidade: dados.localidade,
              estado: dados.uf,
            };
          });
        });
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        {/* <h1>{nome}</h1>
        <button onClick={alterarNome}>Mudar para nome completo</button> */}
        <input placeholder="Digite o CEP" onChange={manipularEndereco}></input>
        <ul>
          <li>CEP: {endereco.cep}</li>
          <li>Bairro: {endereco.bairro}</li>
          <li>Cidade: {endereco.cidade}</li>
          <li>Estado: {endereco.estado}</li>
        </ul>
      </header>
    </div>
  );
}

export default App;
