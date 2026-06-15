import { useState } from "react";

const ListRender = () => {
  const [list] = useState([
    "Matheus",
    "João",
    "Maria",
    "Pedro",
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: "Matheus", age: 30 },
    { id: 2, name: "João", age: 25 },
    { id: 3, name: "Maria", age: 28 },
    { id: 4, name: "Pedro", age: 35 },
  ]);

  const deleteRandomUser = () => {
    const randomNumber = Math.floor(Math.random() * 5);

    setUsers((prevUsers) => {
      return prevUsers.filter(
        (user) => user.id !== randomNumber
      );
    });
  };

  return (
    <div>
      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} anos
          </li>
        ))}
      </ul>

      <button onClick={deleteRandomUser}>
        Delete Random User
      </button>
    </div>
  );
};

export default ListRender;