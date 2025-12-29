import React from "react";
import { Card } from "react-bootstrap";

const User = ({ user }) => {
  return (
    <div>
      <Card style={{ width: "15rem" }}>
        <Card.Img
          variant="top"
          src="https://img.freepik.com/vecteurs-libre/illustration-du-jeune-homme-souriant_1308-174669.jpg?semt=ais_incoming&w=740&q=80"
        />
        <Card.Body>
          <Card.Title>
            <p>Name: {user.name}</p>
            <hr />
          </Card.Title>
          <Card.Text>
            <p>Email: {user.email}</p>
            <hr />
            <p>Phone: {user.phone}</p>
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
};

export default User;
