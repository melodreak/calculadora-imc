import { useState } from 'react';
import './App.css';

function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [resultado, setResultado] = useState(null);

  const calcularIMC = (e) => {
    e.preventDefault();
    if (!altura || !peso) return;

    const alturaMetros = altura / 100;
    const imc = (peso / (alturaMetros * alturaMetros)).toFixed(2);

    let classificacao = "";
    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 24.9) classificacao = "Peso normal";
    else if (imc < 29.9) classificacao = "Sobrepeso";
    else if (imc < 34.9) classificacao = "Obesidade grau 1";
    else if (imc < 39.9) classificacao = "Obesidade grau 2";
    else classificacao = "Obesidade grau 3";

    setResultado({ imc, classificacao });
  };

  return (
    <div id="container" style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h1>Calculadora de IMC</h1>
      <form onSubmit={calcularIMC}>
      <div className='campo'>
        <label>Altura (cm):</label>
        <input
          type="number"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          required
        />
      </div>
      <div className='campo'>
        <label>Peso (kg):</label>
        <input 
          type="number"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          required 
        />
      </div>
        <button type="submit">Calcular</button>
      </form>

      {resultado && (
        <div className='resultado' style={{ marginTop: "20px" }}>
          <h2>Resultado</h2>
          <p>IMC: {resultado.imc}</p>
          <p>Classificação: {resultado.classificacao}</p>
        </div>
      )}
    </div>  
  );
}

export default App;