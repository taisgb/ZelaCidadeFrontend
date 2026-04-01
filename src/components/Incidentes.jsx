import axios from 'axios'
import { useState , useEffect } from 'react'

export default function Incidentes() {

  // ================================
  // ESTADO (useState)
  // ================================
  // O estado é onde guardamos dados que podem mudar ao longo do tempo
  // e que impactam o que aparece na tela.
  //
  // listaIncidentes -> valor atual (começa como array vazio [])
  // setListaIncidentes -> função usada para atualizar esse valor
  //
  // Sempre que usamos o setListaIncidentes, o React re-renderiza
  // o componente automaticamente com os novos dados.
  const [listaIncidentes, setListaIncidentes] = useState([])


  // ================================
  // FUNÇÃO (carregarDados)
  // ================================
  // Essa função é responsável por buscar os dados da API.
  //
  // Ela é assíncrona (async), porque a requisição pode demorar.
  // O "await" faz o código esperar a resposta chegar.
  //
  // Depois que os dados chegam, salvamos no estado.
  // Isso faz a tela atualizar com os incidentes.
  const carregarDados = async () => {
    const resposta = await axios.get('https://zelacidadem1-p0fc.onrender.com/incidentes')
    
    // Aqui estamos "alimentando" o estado com os dados da API
    setListaIncidentes(resposta.data)
  }


  // ================================
  // useEffect
  // ================================
  // O useEffect serve para executar algo automaticamente
  // em determinados momentos do ciclo de vida do componente.
  //
  // Nesse caso:
  // Queremos buscar os dados ASSIM QUE a tela carregar.
  //
  // O array [] vazio significa:
  // "execute apenas uma vez, quando o componente montar"
  //
  // Ou seja:
  // entrou na página → chama carregarDados() → busca da API → atualiza estado → renderiza na tela
  useEffect(() => {
    carregarDados()
  }, [])


  return (
    // Seção principal da página
    <section class="incidentes">
      <h2>Problemas Reportados</h2>

      {/* Container que agrupa os cards */}
      <section className='container-cards'>
        {
        // Percorre a lista de incidentes e renderiza um card para cada item
        listaIncidentes.map( (item) => (
          <article key={item.id} className='card' >
            
            {/* Imagem do problema */}
            <img src={item.imagem_problema} alt={item.tipo_problema} />
            
            {/* Tipo do problema */}
            <h3>{item.tipo_problema}</h3>
            
            {/* Localização */}
            <h4>Local: {item.localizacao}</h4>
            
            {/* Descrição */}
            <p>{item.descricao}</p>
            
            {/* Prioridade */}
            <p>{item.prioridade}</p>

          </article>
        ) )
        }
      </section>

    </section>
  );
}
