
import './App.css';
import { Nav, Container, Row, Col, Button, Alert, Breadcrumb, Card, Form } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Container>
          <Nav
            activeKey="/home"
            onSelect={(selectedKey) => alert(`selected ${selectedKey}`)}
          >
            <Nav.Item>
              <Nav.Link href="/home">Accueil</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="link-1">Projets</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="link-2">Contact</Nav.Link>
            </Nav.Item>
            
          </Nav>
          <Form>
            <Row>
              <Col md>
                <Form.Group controlId="formEmail">
                  <Form.Label>Adresse Email</Form.Label>
                  <Form.Control type="eamil" placeholder="Example@email.com" />
                  <Form.Text className="text-muted" >
                    Nous ne partagerons jamais votre adresse email, faites nous confiance !
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col>
                <Form.Group className='mb-3' controlId="formPassword">
                  <Form.Label>Mot de passe</Form.Label>
                  <Form.Control type="password" placeholder="Mot de passe" />
                </Form.Group>
              </Col>
            </Row>

            <Button variant='secondary' className="mt-3" type="submit">Se connecter</Button>


          </Form>
          <Row>
            <Col> <Card.Img src="https://picsum.photos/200/50" />
            <Card.Body>
              <Card.Title>
                Card Exemple
              </Card.Title>
              <Card.Text>
                This is an exemple of React bootstrap cards
              </Card.Text>
              <Button variant="primary">Read More</Button>
            </Card.Body></Col>
            <Col> <Card.Img src="https://picsum.photos/200/50" />
            <Card.Body>
              <Card.Title>
                Card Exemple
              </Card.Title>
              <Card.Text>
                This is an exemple of React bootstrap cards
              </Card.Text>
              <Button variant="primary">Read More</Button>
            </Card.Body></Col>
            <Col> <Card.Img src="https://picsum.photos/200/50" />
            <Card.Body>
              <Card.Title>
                Card Exemple
              </Card.Title>
              <Card.Text>
                This is an exemple of React bootstrap cards
              </Card.Text>
              <Button variant="primary">Read More</Button>
            </Card.Body></Col>
          </Row>
          <Card className="mb-3" style={{ color: '#000' }}>
           
          </Card>
          <Breadcrumb>
            <Breadcrumb.Item>Test</Breadcrumb.Item>
            <Breadcrumb.Item>Test 2</Breadcrumb.Item>
            <Breadcrumb.Item active>Test 3</Breadcrumb.Item>
          </Breadcrumb>
          <Alert variant="success">This is a button</Alert>
          <Button>Test Button</Button>
        </Container>
      </header>

    </div>
  );
}

export default App;
