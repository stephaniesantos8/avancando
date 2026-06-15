
import { useState } from "react";

const ManageData = () => {
  let someData = 10;

  console.log(someData);

  const [number, setNumber] = useState(10);
console.log(number);

  return (
    <div>
      <p>Valor: {someData}</p>
      <button onClick={() => (someData = 20)}>Mudar Variavel</button>

      <div>
        <p>Valor: {number}</p>
        <button onClick={() => setNumber(25)}>Mudar State</button>
      </div>



    </div>
  );
};

export default ManageData;