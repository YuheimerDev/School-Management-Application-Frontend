import { Table } from "react-bootstrap";
import DeleteStudent from "./deleteStudent";
import { useState } from "react";

interface IStudent {
  id?: string;
  firstName: string;
  lastName: string;
  age: number;
  teacher: string;
}

interface IProps {
  studentList?: IStudent[];
}

const TableStudent = (props: IProps) => {
  const { studentList } = props;

  let counter: number = 0

  return (
    <Table striped bordered hover className="mt-3">
      <thead>
        <tr>
            <th>#</th>
          <th>Id</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Age</th>
          <th>Teacher</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {studentList && studentList.map((student) => 
          {
            counter++;
            return (
            <tr key={student.id}>
            <td>{counter}</td>
            <td>{student.id}</td>
            <td>{student.firstName}</td>
            <td>{student.lastName}</td>
            <td>{student.age}</td>
            <td>{student.teacher}</td>
            <td><DeleteStudent
                studentId={student.id!}
            ></DeleteStudent></td>
          </tr>
          );}
        )}
      </tbody>
    </Table>
  );
};

export default TableStudent;
