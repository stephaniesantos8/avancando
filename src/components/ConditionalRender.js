import { useState } from 'react';

const ConditionalRender = () => {
  const [x] = useState(false);
  const [name, setName] = useState('maria');


  return (
    <div>
      <h1>Isso será exibido?</h1>
      {x && <p>Se x for true, sim!</p>}
      {!x && <p>Agora x é false</p>}
      <h1>If Ternario</h1>
      {name === 'João' ? (
        <div>
          <p>O nome é João</p>
        </div>
      ) : (
        <div>
          <p>Nome nao encontrado</p>
        </div>
      )}
      <button onClick={() => setName('João')}>click here</button>  
    </div>
  )
}


export default ConditionalRender