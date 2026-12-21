import { useState } from "react";
import { X, UserPlus } from "lucide-react";

function StudentForm({ onSubmit, onCancel, editingStudent }) {

  const [formData, setFormData] = useState(() => ({
    name: editingStudent?.name ?? "",
    email: editingStudent?.email ?? "",
    phone: editingStudent?.phone ?? "",
    course: editingStudent?.course ?? "BCA",
    status: editingStudent?.status ?? "Active"
  }));

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit(formData);

    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "BCA",
      status: "Active"
    });
  }

  return (
    <div className="student-form-card">

      <div className="form-heading">
        <div>
          <h2>
            {editingStudent ? "Edit Student" : "Add New Student"}
          </h2>

          <p>Enter student information below.</p>
        </div>

        <button
          type="button"
          className="close-btn"
          onClick={onCancel}
          aria-label="Close form"
        >
          <X />
        </button>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="form-grid">

          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter student name"
              value={formData.name}
              onChange={handleChange}
              required
              maxLength={60}
            />
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              placeholder="10 digit mobile number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[6-9][0-9]{9}"
              title="Enter a valid 10-digit Indian mobile number"
              required
            />
          </div>

          <div className="form-group">
            <label>Course *</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="BCA">BCA</option>
              <option value="B.Sc CS">B.Sc Computer Science</option>
              <option value="MCA">MCA</option>
              <option value="BBA">BBA</option>
              <option value="MBA">MBA</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

        </div>

        <div className="form-actions">

          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="primary-btn">
            <UserPlus size={17} />
            {editingStudent ? "Update Student" : "Save Student"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default StudentForm;