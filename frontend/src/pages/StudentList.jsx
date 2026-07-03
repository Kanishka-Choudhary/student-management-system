import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../services/api";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import StudentTable from "../components/StudentTable";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await api.get("/students");
      setStudents(res.data);
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/students/${id}`);

      toast.success("🗑️ Student deleted successfully!");

      fetchStudents();
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to delete student");
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()) ||
      student.course.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Spinner />;

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        {/* Heading */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">Student List</h2>
            <p className="text-muted">
              Manage all students from one place
            </p>
          </div>

          <Link to="/add-student" className="btn btn-primary">
            <i className="bi bi-plus-circle me-2"></i>
            Add Student
          </Link>
        </div>

        {/* Search */}
        <div className="card shadow-sm mb-3">
          <div className="card-body">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-search"></i>
              </span>

              <input
                type="text"
                className="form-control"
                placeholder="Search by Name, Email or Course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <StudentTable
          students={filteredStudents}
          onDelete={deleteStudent}
        />
      </div>
    </>
  );
}

export default StudentList;