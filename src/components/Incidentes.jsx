import axios from "axios";
import { useState, useEffect } from "react";


export default function Incidentes() {

  const [listaIncidentes, setListaIncidentes] = useState([]);  
 
 useEffect(() => {
    const carregarDados = async () => {
    const resposta = await axios.get('https://zelacidade-99s3.onrender.com/incidentes');
    setListaIncidentes(resposta.data);
    };

    carregarDados();
    }, []);
  return (
    // Seção principal da página
    <section class="incidentes">
      <h2>Problemas Reportados</h2>
      <div className="container-cards">
        {listaIncidentes.map((item) => (
          <article key={item.id} className="card-incidente">
            <img src={item.imagem_problema} alt={item.tipo_problema} className="imagem-incidente" />
            <h3>{item.tipo_problema}</h3>
            <p>Localização: {item.localizacao}</p>
            <p>Descrição: {item.descricao}</p>
            <p>Prioridade: {item.prioridade}</p>
            <p>Data de Registro: {item.data_registro}</p>
            <p>Status: {item.status}</p>            
          </article>
        ))}
      </div>
      
    </section>
  );
}
