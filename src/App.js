
import './App.css';
import City from './assets/city.jpg';
import ListRender from './components/ListRender';
import ManageData from './components/ManageData';
import ConditionalRender from './components/ConditionalRender';
import ShowUserName from './components/ShowUserName';
import CarDetails from './components/CarDetails';
import Fragment from './components/fragment';
import Container from './components/Container';
import ExecuteFunction from './components/ExecuteFunction';
import Message from './components/Message';
import { useState } from 'react';
import ChangeMessageState from './components/ChangeMessageState';



function App() {
  const name = "Maria";
  const showMessage = () => {
    console.log("Função executada!");
  };

  const cars = [
    { id: 1, brand: "Fiat", model: "Mobi", year: 2020, newCar: true, miles: 5000 },
    { id: 2, brand: "Volkswagen", model: "Gol", year: 2012, newCar: false, miles: 75000 },
    { id: 3, brand: "Ford", model: "Ka", year: 2018, newCar: true, miles: 30000 }

  ];

const [message, setMessage] = useState(""); 
 const handleMessage = (msg) => {
  setMessage(msg);
 }

  return (
    <div className="App">
      <h1>Avançando em React</h1>
      {/*imagem em public - pasta pública, pode ser acessada por src="/nome-da-imagem"*/}
      <div>
        <img src="/morning.jpg" alt="Morning" width="300" />
      </div>

      <div>
        <img src={City} alt="City" width="300" />


        <ManageData />
        <ListRender />
        <ConditionalRender />
        {/*props*/}
        <ShowUserName name={name} />
        {/*destructuring*/}
        <CarDetails brand="Fiat" model="Mobi" year={2020} newCar={true} />
        {/*reaproveitamento de componentes*/}
        <CarDetails brand="Volkswagen" model="Gol" year={2012} newCar={false} />
        <CarDetails brand="Ford" model="Ka" year={2018} newCar={true} />
        {/*loop em array de objetos*/}
        {cars.map((car) => (
          <CarDetails
            key={car.id}
            brand={car.brand}
            model={car.model}
            year={car.year}
            newCar={car.newCar}
            miles={car.miles}
          />
        ))}
        {/*fragment*/}
        <Fragment propFragment="Teste" />
        {/*children - props especiais para componentes, permite passar elementos filhos para o componente pai*/}
        <Container myValue="testing">
          <p>Este é o conteúdo do container</p>
        </Container>
        <Container myValue="testing 2">
          <p>Este é outro conteúdo do container</p>
        </Container>
        {/*container*/}
        {/*executar funcao*/}
        <ExecuteFunction myFunction={showMessage} />
          {/*lifting state up - elevação de estado, é uma técnica para compartilhar estado entre componentes irmãos, movendo o estado para um componente pai comum*/}
          <Message message={message} />
          <ChangeMessageState handleMessage={handleMessage} />
      </div>
    </div>
  );
}
export default App;
