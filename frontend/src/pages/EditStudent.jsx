import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import StudentForm from "../components/StudentForm";
import api from "../services/api";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudent();
  }, []);

  const fetchStudent = async () => {
    try {
      const res = await api.get(`/students/${id}`);
      setStudent(res.data);
    } catch (error) {
      toast.error("❌ Student not found!");
      navigate("/students");
    } finally {
      setLoading(false);
    }
  };

  const updateStudent = async (studentData) => {
    try {
      await api.put(`/students/${id}`, studentData);

      toast.success("🎉 Student Updated Successfully!");

      navigate("/students");
    } catch (error) {
      if (error.response?.data?.message) {
        toast.warning(error.response.data.message);
      } else {
        toast.error("❌ Something went wrong!");
      }
    }
  };

  if (loading) return <Spinner />;

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="card shadow border-0">
          <div className="card-body">

            <h2 className="text-center text-primary fw-bold mb-4">
              Edit Student
            </h2>

            <StudentForm
              initialData={student}
              onSubmit={updateStudent}
              buttonText="💾 Update Student"
            />

          </div>
        </div>
      </div>
    </>
  );
}

export default EditStudent;