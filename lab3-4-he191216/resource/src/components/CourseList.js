import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  Nav,
  Navbar,
  Row,
} from "react-bootstrap";
import { Link } from "react-router-dom";

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:9000/courses")
      .then((res) => {
        console.log(res.data);
        setCourses(res.data);
      })
      .catch((err) => console.log(err));
  }, []);
  const [selectedSemester, setSelectedSemester] = useState("");
  const [search, setSearch] = useState("");
  const finalcourse = courses
  .filter((i) => i.nameEn.toLowerCase().includes(search.toLowerCase()) || i.nameVi.toLowerCase().includes(search.toLowerCase()) || i.code.toLowerCase().includes(search.toLowerCase()))
  .filter((i) => selectedSemester.length === 0 || selectedSemester.includes(i.semester))
  return (
    <Container>
      <Navbar className="mb-3">
        <Navbar.Collapse
          id="basic-navbar-nav"
          className="justify-content-start"
        >
          <Nav>
            <Nav.Link href="#home">Courses</Nav.Link>
            <Nav.Link href="#link">Projects</Nav.Link>
            <Nav.Link href="#link">Review</Nav.Link>
            <Nav.Link href="#link">Title Confirmation</Nav.Link>
            <Nav.Link href="#link">Reference</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Row className="mb-2">
        <Col xs={9}>
          <p>Welcome back, Lecturer</p>
          <h2>My Courses</h2>
          <Form.Control
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: "30%" }}
          />
        </Col>
        <Col xs={3}>
          <p>Semester</p>
          <Row>
            <Col xs={6}>
              <Form.Select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
              >
                <option value="SUMMER2026">SUMMER2026</option>
                <option value="SPRING2026">SPRING2026</option>
                <option value="FALL2025">FALL2025</option>
              </Form.Select>
            </Col>

            <Col xs={6}>
              <Button
                style={{
                  backgroundColor: "white",
                  color: "black",
                  borderColor: "black",
                }}
                onClick={() => setSelectedSemester("")}
              >
                Refresh
              </Button>
            </Col>
          </Row>
          <Row className="mt-3">
            <Col xs={6}></Col>
            <Col xs={6}><strong>{finalcourse.length} </strong>{finalcourse.length == 1 ? "course" : "courses"}</Col>
          </Row>
        </Col>
      </Row>
      <Row>
        {finalcourse.map((course) => (
          <Col xs={3}>
            <Card className="mt-5" style={{ width: "19rem" }}>
              <Card.Header>
                <Row className="mb-3">
                  <Col xs={8}>
                    <Badge>{course.badge}</Badge>
                  </Col>
                  <Col>
                    <Badge>{course.category}</Badge>
                  </Col>
                </Row>
                <Card.Text style={{ fontSize: "11px" }} className="mb-2">
                  {course.code}
                </Card.Text>
                <Card.Title style={{ fontSize: "13px" }}>
                  {course.nameEn}
                </Card.Title>
                <Card.Text style={{ fontSize: "10px" }}>
                  {course.nameVi}
                </Card.Text>
              </Card.Header>
              <Card.Body>
                <Link
                  to={`/detail/${course.id}`}
                  className="btn btn-success btn-sm me-2"
                  style={{
                    backgroundColor: "white",
                    color: "black",
                    borderColor: "white",
                  }}
                >
                  &rarr; Get Started
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default CourseList;
