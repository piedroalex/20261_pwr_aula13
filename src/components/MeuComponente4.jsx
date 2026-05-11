import React, { useState } from 'react';

function MeuComponente4(){
    const [quantidade, setQuantidade] = useState(0);
    
    const contarClique = () => {
        setQuantidade(quantidadeAnterior => quantidadeAnterior + 1);
    };

    return (
        <div>
            <h3>Contador de cliques: {quantidade}</h3>
            <button onClick={contarClique}>Clicar</button>
        </div>
    )
}

export default MeuComponente4;