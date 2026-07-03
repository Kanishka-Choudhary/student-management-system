import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import api from "../services/api";

function AddStudent() {
  const navigate = useNavigate();

  const addStudent = async (studentData) => {
    try {
      await api.post("/students", studentData);

      toast.success("🎉 Student Added Successfully!");

      navigate("/students");
    } catch (error) {
      if (error.response?.data?.message) {
        toast.warning(error.response.data.message);
      } else {
        toast.error("❌ Something went wrong!");
      }
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="card shadow border-0">
          <div className="card-body">

            <h2 className="mb-4 text-center fw-bold text-primary">
              Add Student
            </h2>

            <StudentForm
              onSubmit={addStudent}
              buttonText="💾 Save Student"
            />

          </div>
        </div>
      </div>
    </>
  );
}

export default AddStudent;