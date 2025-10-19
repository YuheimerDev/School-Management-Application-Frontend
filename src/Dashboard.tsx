import { useEffect, useState } from 'react';
import './App.css';
import { Container, Navbar, NavbarBrand, Row, Col, Card, Button, Modal } from "react-bootstrap";
import { IoSchoolOutline, IoMan, IoSettings } from "react-icons/io5";
import { getStudentsApi } from './services/api.service';
import TableStudent from './tableStudent';
import CreateStudentForm from './createStudentForm';

interface IStudent {
    id?: string;
    firstName: string;
    lastName: string;
    age: number;
    teacher: string;
}


const Dashboard = () => {
    const [studentList, setStudentList] = useState<IStudent[]>([]);
    const [show, setShow] = useState<boolean>(false);



    useEffect(() => {
        getStudents()
    }, [studentList]);

    const getStudents = async () => {
        const students = await getStudentsApi();
        setStudentList(students);
    }

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark" className="mb-2">
                <NavbarBrand className="text-white">
                    <IoSchoolOutline className="font-size-xxl" />
                    <span className="font-size-l ms-3">School Manager Application</span>
                </NavbarBrand>
            </Navbar>
            <Container className="mt-3">
                <Row>
                    <Col sm={4}>
                        <Card>
                            <Card.Body>
                                <Card.Title as="h5">
                                    <IoMan className="font-size-xl" /> 86 Students
                                </Card.Title>
                                <Card.Text>
                                    With supporting text below as a natural lead-in to additional content.
                                </Card.Text>
                                <Button variant="primary">Manage Students</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col sm={4}>
                        <Card>
                            <Card.Body>
                                <Card.Title as="h5">
                                    <IoSettings className="font-size-xl" /> 20 Teachers
                                </Card.Title>
                                <Card.Text>
                                    With supporting text below as a natural lead-in to additional content.
                                </Card.Text>
                                <Button variant="primary">Manage Teachers</Button>
                            </Card.Body>
                        </Card></Col>
                    <Col sm={4}>
                        <Card>
                            <Card.Body>
                                <Card.Title as="h5">
                                    <IoSchoolOutline className="font-size-xl" /> 13 Employees
                                </Card.Title>
                                <Card.Text>
                                    With supporting text below as a natural lead-in to additional content.
                                </Card.Text>
                                <Button variant="primary">Manage Employees</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
            <Container className="mt-4">
                <Row>
                    <Col sm="12">
                        <Button className="w-100" variant="success" onClick={handleShow}>
                            <span className='font-size-l'>Create New Student</span>
                        </Button>
                        <Modal show={show} onHide={handleClose}>
                            <Modal.Header closeButton>
                                <Modal.Title>Create Student Modal</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <CreateStudentForm
                                    show={show}
                                    setShow={setShow}
                                />
                            </Modal.Body>
                        </Modal>
                    </Col>
                </Row>
            </Container>
            <TableStudent
                studentList={studentList}
            />
        </>
    );
}

export default Dashboard;

