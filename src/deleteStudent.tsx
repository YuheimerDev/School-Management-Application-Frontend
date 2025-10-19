import { FaTrash } from "react-icons/fa";
import { deleteStudentApi } from "./services/api.service";

interface IProps {
  studentId: string;
}

const DeleteStudent = (props: IProps) => {
  const handleOnClick = async (id: string) => {
    console.log(id)
    const response = await deleteStudentApi(id);
    if (response.ok) {
      alert("Student deleted successfully.");
    } else {
      alert("Failed to delete student.");
    }
  };

  return (
    <FaTrash
      onClick={() => handleOnClick(props.studentId)}
      style={{ color: "red", cursor: "pointer" }}
    />
  );
};

export default DeleteStudent;
