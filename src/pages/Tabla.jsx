import { useEffect, useState } from "react";
import { Table, Container } from "react-bootstrap";

function Tabla() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsuarios(data))
      .catch(error => console.log(error));
  }, []);

  return (
    <Container className="mt-4">
      <h2>Lista de Usuarios</h2>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Ciudad</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.address.city}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default Tabla;