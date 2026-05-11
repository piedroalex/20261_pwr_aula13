import React, { useState } from 'react';

function MeuComponente5(){
    const [quantidade, setQuantidade] = useState(0);
    
    const contarClique = () => {
        setQuantidade(quantidadeAnterior => quantidadeAnterior + 1);
    };

    return (
        <>
            <h3>Contador de cliques: {quantidade}</h3>
            <button onClick={contarClique}>Clicar</button>
        </>
    )
}

export default MeuComponente5;