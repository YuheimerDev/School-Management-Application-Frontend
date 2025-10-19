import { useState } from "react";
import { Button, Form, Container, Row, Col, Card } from "react-bootstrap";
import { createStudentApi, getStudentsApi } from "./services/api.service";

interface IStudent {
    firstName: string;
    lastName: string;
    age: number;
    teacher: string;
}

interface Iprops {
    show?: boolean;
    setShow?: (show: boolean) => void;
}

const CreateStudentForm = (props: Iprops) => {
    const [student, setStudent] = useState<IStudent>({
        firstName: "",
        lastName: "",
        age: 0,
        teacher: "",
    });

    const { show, setShow } = props;

    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setStudent({ ...student, [name]: name === "age" ? Number(value) : value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const reponse = await createStudentApi(student);

        if (reponse && reponse.ok) {
            alert("Student created successfully!");
            setStudent({
                firstName: "",
                lastName: "",
                age: 0,
                teacher: "",
            });
            setShow?.(false);
            getStudentsApi();
        } else {
            alert("Failed to create student.");
            setShow?.(false);
        }
    }



    return (
        <Container className="mt-4">
            <Card className="p-4 shadow-sm">
                <h4>Create New Student</h4>
                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>First Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="firstName"
                                    value={student.firstName}
                                    onChange={handleChange}
                                    placeholder="Enter first name"
                                    required
                                />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Last Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="lastName"
                                    value={student.lastName}
                                    onChange={handleChange}
                                    placeholder="Enter last name"
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Age</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="age"
                                    value={student.age}
                                    onChange={handleChange}
                                    placeholder="Enter age"
                                    required
                                />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Teacher</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="teacher"
                                    value={student.teacher}
                                    onChange={handleChange}
                                    placeholder="Enter teacher name"
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Button
                        variant="success"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create New Student"}
                    </Button>
                </Form>
            </Card>
        </Container>
    );
};

export default CreateStudentForm;
