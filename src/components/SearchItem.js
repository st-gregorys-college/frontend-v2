import { useState } from "react";

import {
    Row,
    Col,
    Form,
    Button,
    Accordion,
    ListGroupItem,
} from "react-bootstrap"
import ProfileModal from "./ProfileModal";

export default function SearchItem({ eventKey, student }) {
    const [validated, setValidated] = useState(false)

    const handleSubmit = (event) => {
        const form = event.currentTarget

        if (form.checkValidity() === false) {
            
        }

        event.preventDefault()
        setValidated(true)
    }
    
    return (
        <Accordion.Item eventKey={eventKey}>
            <Accordion.Header>
                <div className="accordion-text me-auto">
                <ListGroupItem className="d-flex align-items-center" style={{padding: 0, border: "none"}}>
                    <div className="search-avatar" style={{backgroundImage: `url("${student.avatar}")`}}></div>
                    <div>
                        <p className="fw-bold mb-0 name">{student.first_name} {student.last_name} ({student.id}) </p>
                        <p className="fs-sm text-muted mb-0 subtext">Year {student.year_group} · {student.house}</p>
                    </div>
                </ListGroupItem>
                </div>
                <button className="btn btn-primary-soft btn-xs" >Profile</button>
            </Accordion.Header>
            <Accordion.Body>
                <Form className="needs-validation mb-0" noValidate validated={validated} onSubmit={handleSubmit}>
                    <Row className="student-selection">
                        <Form.Group as={Col} sm="4" className="mb-3">
                            <Form.Label>Select Reason</Form.Label>
                            <Form.Select required>
                                <option value="" hidden="" selected="">Select...</option>
                                <option value="Helping Another Student">Helping Another Student</option>
                                <option value="Co-Curricular Merit">Co-Curricular Merit</option>
                                <option value="Community Service">Community Service</option>
                                <option value="Flag Boy">Flag Boy</option>
                                <option value="Office Boy">Office Boy</option>
                                <option value="Good Bloke Award">Good Bloke Award</option>
                                <option value="Sports Merit">Sports Merit</option>
                                <option value="Helping a Staff Member">Helping a Staff Member</option>
                                <option value="Other">Other</option>
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">Please select a reason.</Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group as={Col} sm="2" className="mb-3">
                            <Form.Label>Points</Form.Label>
                            <Form.Control required type="number" max="15" min="1" value="1" />
                            <Form.Control.Feedback type="invalid">Please select a value between 1 and 15</Form.Control.Feedback>
                        </Form.Group>
                    </Row>
                    <Button className="btn-secondary-soft" size="sm" type="submit">Save</Button>
                </Form>
            </Accordion.Body>
            </Accordion.Item>
    )
}