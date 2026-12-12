import { useEffect, useState, useRef } from "react";
import Lixeira from "../../assets/lixo.png";
import "./style.css";
import api from "../../services/api";

function Cadratro() {
  const [users, setUser] = useState([]);

  const inpuName = useRef();
  const inpuIdade = useRef();
  const inpuEmail = useRef();
  const inpuSenha = useRef();

  async function getUsers() {
    const usersFromApi = await api.get("/usuarios");

    setUser(usersFromApi.data);
  }

  async function CreateUser() {
    await api.post("/usuarios", {
      name: inpuName.current.value,
      age: inpuIdade.current.value,
      email: inpuEmail.current.value,
      senha: inpuSenha.current.value,
    });

    getUsers();
  }

  async function delettUsers(id) {
    await api.delete(`/usuarios/${id}`);

    getUsers();
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <>
      <div className="container">
        <form action="">
          <h1>Cadastro Usuario</h1>
          <input placeholder="Nome" name="nome" type="text" ref={inpuName} />
          <input
            placeholder="Idade"
            name="idade"
            type="number"
            ref={inpuIdade}
          />
          <input
            placeholder="Email"
            name="email"
            type="email"
            ref={inpuEmail}
          />
          <input placeholder="Senha" name="senha" type="text" ref={inpuSenha} />
          <button type="button" onClick={CreateUser}>
            Cadrastar
          </button>
        </form>

        {users.map((user) => (
          <>
            <div key={user.id} className="card">
              <div>
                <p>
                  Nome: <span>{user.name}</span>
                </p>
                <p>
                  Idade: <span>{user.age}</span>
                </p>
                <p>
                  Email: <span>{user.email}</span>
                </p>
                <p>
                  Senha: <span>{user.senha}</span>
                </p>
              </div>
              <button onClick={() => delettUsers(user.id)}>
                <img src={Lixeira} alt="" />
              </button>
            </div>
          </>
        ))}
      </div>
    </>
  );
}

export default Cadratro;
