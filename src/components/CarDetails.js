

const CarDetails = ({ brand, model, year, newCar, miles }) => {
  return (
    <div>
        
        <h2>Detalhes do carro</h2>
        <ul>
            <li>Marca: {brand}</li>
            <li>Modelo: {model}</li>
            <li>Ano: {year}</li>
            <li>Novo: {newCar ? "Sim" : "Não"}</li>
            <li>Quilometragem: {miles}</li>
        </ul>
    </div>
  )
}

export default CarDetails