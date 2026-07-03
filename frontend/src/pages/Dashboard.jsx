import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await api.get("/students");
      setStudents(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;

  const totalStudents = students.length;

  const csStudents = students.filter(
    (s) => s.course === "Computer Science"
  ).length;

  const mechanicalStudents = students.filter(
    (s) => s.course === "Mechanical"
  ).length;

  const electricalStudents = students.filter(
    (s) => s.course === "Electrical"
  ).length;

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="mb-4">Dashboard</h2>

        <div className="row">

          <div className="col-md-3">
            <div className="card shadow border-0">
    <div className="card-body text-center">

        <i className="bi bi-people-fill fs-1 text-primary"></i>

        <h5 className="mt-3">
            Total Students
        </h5>

        <h2>{totalStudents}</h2>

    </div>
</div>
          </div>

          <div className="col-md-3">
            <div className="card text-bg-success mb-3">
              <div className="card-body">
                <h5>Computer Science</h5>
                <h2>{csStudents}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-bg-warning mb-3">
              <div className="card-body">
                <h5>Mechanical</h5>
                <h2>{mechanicalStudents}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-bg-danger mb-3">
              <div className="card-body">
                <h5>Electrical</h5>
                <h2>{electricalStudents}</h2>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;