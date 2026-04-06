import { useState } from "react";
import axios from "axios";

export default function Formulario() {

    const [tipo_problema, setTipoProblema] = useState('');
    const [localizacao, setLocalizacao] = useState('');
    const [descricao, setDescricao] = useState('');
    const [prioridade, setPrioridade] = useState('Baixa');
    const [nome, setNome] = useState('');
    const [data, setData] = useState('');
    const [hora, setHora] = useState('');
    const [imagem_problema, setImagemProblema] = useState('');


    const enviarDados = async (e) => {
        e.preventDefault(); //Impede o recarregamento da página ao enviar o formulário
        

    }

    return (
        <section id="form-section">
            <h2>Reportar Novo Problema</h2>
            <form className="formulario-incidente">
                <div className="grupo-entrada">
                    <label>Tipo de Problema:</label>
                    <input type="text" value={tipo_problema} onChange={(e) => setTipoProblema(e.target.value)}
                    className="campo-texto" placeholder="Ex: Iluminação Pública" required />
                </div>

                <div className="grupo-entrada">
                    <label>Localização - Rua/Bairro:</label>
                    <input type="text" value={localizacao} onChange={(e) => setLocalizacao(e.target.value)}
                     className="campo-texto" placeholder="Ex: Rua das Flores, 123" required />
                </div>

                <div className="grupo-entrada">
                    <label>Descrição Detalhada:</label>
                    <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)}
                    className="area-texto" placeholder="Descreva o problema aqui..." required />
                </div>

                <div className="grupo-entrada">
                    <label>Prioridade:</label>
                    <select className="selecao-campo" value={prioridade} onChange={(e) => setPrioridade(e.target.value)} >
                        <option value="Baixa">Baixa</option>
                        <option value="Média">Média</option>
                        <option value="Alta">Alta</option>
                    </select>
                </div>

                <div className="grupo-entrada">
                    <label>Seu Nome:</label>
                    <input type="text" value={nome} onChange={(e) => setNome(e.target.value)}
                     className="campo-texto" required />
                </div>

                <div className="linha-agrupada">
                    <div className="grupo-entrada">
                        <label>Data:</label>
                        <input type="date" value={data} onChange={(e) => setData(e.target.value)}
                        className="campo-data" required />
                    </div>
                    <div className="grupo-entrada">
                        <label>Hora:</label>
                        <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} 
                        className="campo-hora" required />
                    </div>
                </div>

                <div className="grupo-entrada">
                    <label>Link da Imagem (URL):</label>
                    <input type="url" value={imagem_problema} onChange={(e) => setImagemProblema(e.target.value)}
                     className="campo-url" placeholder="http://..." />
                </div>

                <button type="submit" className="botao-enviar">Registrar Problema</button>
            </form>
        </section>
    );
}
