import StudentCard from "./StudentCard";
import { Users } from "lucide-react";

function StudentList({ students, onEdit, onDelete }) {

  return (
    <div className="student-table-card">

      <div className="table-heading">
        <div>
          <h2>Student Directory</h2>
          <p>Manage all registered students.</p>
        </div>

        <span>{students.length} Students</span>
      </div>

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {students.length > 0 ? (

              students.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))

            ) : (

              <tr>
                <td colSpan="6">
                  <div className="empty-state">
                    <Users size={40} />
                    <h3>No Students Found</h3>
                    <p>Add your first student to get started.</p>
                  </div>
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default StudentList;