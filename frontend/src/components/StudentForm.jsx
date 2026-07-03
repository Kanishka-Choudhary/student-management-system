import { useEffect, useState } from "react";

function StudentForm({ initialData, onSubmit, buttonText }) {
  const [student, setStudent] = useState({
  name: "",
  email: "",
  phone: "",
  course: "",
  address: "",
});

useEffect(() => {
  if (initialData) {
    setStudent(initialData);
  }
}, [initialData]);
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const isValid =
    student.name &&
    student.email &&
    student.phone.length === 10 &&
    student.course &&
    student.address;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(student);
      }}
    >
      <div className="mb-3">
        <label>Name</label>
        <input
          required
          type="text"
          className="form-control"
          name="name"
          value={student.name}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label>Email</label>
        <input
          required
          type="email"
          className="form-control"
          name="email"
          value={student.email}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label>Phone</label>
        <input
            required
            type="tel"
            className="form-control"
            name="phone"
            value={student.phone}
            onChange={handleChange}
            maxLength={10}
        />  
      </div>

      <div className="mb-3">
        <label>Course</label>

        <select
          required
          className="form-select"
          name="course"
          value={student.course}
          onChange={handleChange}
        >
          <option value="">Select Course</option>
          <option>Computer Science</option>
          <option>Mechanical</option>
          <option>Electrical</option>
        </select>
      </div>

      <div className="mb-3">
        <label>Address</label>

        <textarea
          required
          className="form-control"
          name="address"
          value={student.address}
          onChange={handleChange}
        />
      </div>

      <button
        className="btn btn-success"
        disabled={!isValid}
      >
        {buttonText}
      </button>
    </form>
  );
}

export default StudentForm;