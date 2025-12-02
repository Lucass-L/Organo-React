import "../Formulario/Formulario.css";
import CampoTexto from "../CampoTexto";
import ListaSuspensa from "../Lista-Suspensa";
import Botao from "../Botao";
import { useState } from "react";

const Formulario = (props) => {
  

  const [nome, setNome] = useState('')
  const [cargo,  setCargo] = useState('')
  const [imagem, setImagem] = useState('')
  const [time, setTime] = useState('')

  const aoSalvar = (evento) => {
    evento.preventDefault()
    props.aoColaboradorCadastrado({
      nome,
      cargo,
      imagem,
      time,
    })
    setNome('')
    setImagem('')
    setCargo('')
    setTime('')
  }

  return (
    <section className="formulario">
      <form onSubmit={aoSalvar}>
        <h2>Preencha os dados para criar o card do colaborador.</h2>
        <CampoTexto 
        obgt={true}
        label="Nome" 
        placeholder="Digite seu nome" 
        valor={nome}
        aoAlterado={valor => setNome(valor)}        
        />
        
        <CampoTexto 
        obgt={true} 
        label="Cargo" 
        placeholder="Digite seu cargo"
        valor={cargo}
        aoAlterado={valor => setCargo(valor)}
        />
        <CampoTexto 
        label="Imagem" 
        placeholder="Informe o endereço de Imagem"
        valor={imagem}
        aoAlterado={valor => setImagem(valor)}
        />
        <ListaSuspensa  
        itens={props.times} 
        label="Times"
        valor={time}
        aoAlterado={valor => setTime(valor)}
        />
        <Botao texto="Criar Card"/>
      </form>
    </section>
  );
};

export default Formulario;
