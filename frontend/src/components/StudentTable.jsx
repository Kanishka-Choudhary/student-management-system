import { Link } from "react-router-dom";

function StudentTable({ students, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="alert alert-warning text-center mt-4">
        <h5 className="mb-0">😕 No Students Found</h5>
      </div>
    );
  }

  return (
    <div className="table-responsive mt-3">
      <table className="table table-hover table-striped align-middle shadow-sm">
        <thead className="table-primary">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Address</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={student._id}>
              <td>{index + 1}</td>

              <td className="fw-semibold">{student.name}</td>

              <td>{student.email}</td>

              <td>{student.phone}</td>

              <td>
                <span
                  className={`badge ${
                    student.course === "Computer Science"
                      ? "bg-primary"
                      : student.course === "Mechanical"
                      ? "bg-warning text-dark"
                      : "bg-success"
                  }`}
                >
                  {student.course}
                </span>
              </td>

              <td>{student.address}</td>

              <td className="text-center">
                <Link
                  to={`/edit-student/${student._id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  <i className="bi bi-pencil-square"></i> Edit
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(student._id)}
                >
                  <i className="bi bi-trash"></i> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;