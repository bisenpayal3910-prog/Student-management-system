import { useEffect, useState } from "react";

import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import SearchBar from "../components/SearchBar";

import { getStudents, saveStudents } from "../utils/storage";

import { UserPlus, Users } from "lucide-react";

function Students() {

  const [students, setStudents] = useState(getStudents);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // Save students whenever data changes
  useEffect(() => {
    saveStudents(students);
    window.dispatchEvent(new Event("studentsUpdated"));
  }, [students]);

  // Add or Update Student
  function handleSubmit(formData) {

    const duplicateEmail = students.some((student) => (
      student.email.toLowerCase() === formData.email.trim().toLowerCase()
      && student.id !== editingStudent?.id
    ));

    if (duplicateEmail) {
      alert("This email is already registered!");
      return;
    }

    if (editingStudent) {

      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...formData }
            : student
        )
      );

      alert("Student Updated Successfully!");

    } else {

      const newStudent = {
        id: Date.now(),
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim()
      };

      setStudents((prev) => [...prev, newStudent]);

      alert("Student Added Successfully!");

    }

    setShowForm(false);
    setEditingStudent(null);
  }

  // Edit Student
  function handleEdit(student) {
    setEditingStudent(student);
    setShowForm(true);
  }


  // Delete Student
  function handleDelete(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );

    if (editingStudent?.id === id) {
      setEditingStudent(null);
      setShowForm(false);
    }
  }

  // Search Students
  const filteredStudents = students.filter((student) => {

    const searchText = search.toLowerCase().trim();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText) ||
      student.course.toLowerCase().includes(searchText) ||
      student.phone.includes(searchText)
    );

  });

  function openAddForm() {
    setEditingStudent(null);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingStudent(null);
  }

  return (

    <div className="students-page">

      <div className="students-heading">

        <div>
          <h1>Student Management</h1>

          <p>
            Manage, organize and track your students.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={openAddForm}
        >
          <UserPlus size={18} />
          Add Student
        </button>

      </div>

      <div className="student-summary">

        <div className="summary-box">
          <Users size={24} />

          <div>
            <h2>{students.length}</h2>
            <p>Total Students</p>
          </div>
        </div>

        <div className="summary-box">
          <div className="summary-dot active-dot"></div>

          <div>
            <h2>
              {students.filter((s) => s.status === "Active").length}
            </h2>
            <p>Active Students</p>
          </div>
        </div>

        <div className="summary-box">
          <div className="summary-dot inactive-dot"></div>

          <div>
            <h2>
              {students.filter((s) => s.status === "Inactive").length}
            </h2>
            <p>Inactive Students</p>
          </div>
        </div>

      </div>

      {showForm && (
        <StudentForm
          key={editingStudent?.id ?? "new"}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          editingStudent={editingStudent}
        />
      )}

      <div className="student-toolbar">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <span className="result-count">
          Showing {filteredStudents.length} of {students.length}
        </span>

      </div>

      <StudentList
        students={filteredStudents}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>

  );

}

export default Students;