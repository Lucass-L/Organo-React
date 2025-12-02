import './Rodape.css';

const Rodape = () => {
    return ( 
    <section className='rodape'>
        <div className="logos">
            <img src="../assets/imagens/fb.png" alt="imagem fackebook" />
            <img src="../assets/imagens/tw.png" alt="twitter logo" />
            <img src="../assets/imagens/ig.png" alt="instagram img" />
        </div>
        <div className='organo'>
            <img src='../assets/imagens/logo.png' alt='organo logo'/>
        </div>
        <div className='texto'>
            <h3>Desenvolvido por Alura</h3>
        </div>

    </section>    
)
}

export default Rodape