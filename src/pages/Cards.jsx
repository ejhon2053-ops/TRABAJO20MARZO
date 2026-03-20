import { useEffect, useState } from "react";
import { Card, Button, Container, Row, Col } from "react-bootstrap";

function Cards() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProductos(data.products)) 
      .catch(error => console.log(error));
  }, []);

  return (
    <Container className="mt-4">
      <h2>Productos</h2>
      <Row>
        {productos.map(prod => (
          <Col md={4} key={prod.id} className="mb-4">
            <Card>
              <Card.Img
                variant="top"
                src={prod.thumbnail} 
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{prod.title}</Card.Title>
                <Card.Text>
                  {prod.description.substring(0, 60)}...
                </Card.Text>
                <Button variant="primary">Ver más</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Cards;