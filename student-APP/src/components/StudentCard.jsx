import { Edit, Trash2, Mail, Phone } from "lucide-react";

function StudentCard({ student, onEdit, onDelete }) {

  return (
    <tr>

      <td>
        <div className="student-name">
          <div className="student-avatar">
            {student.name.charAt(0).toUpperCase()}
          </div>

          <strong>{student.name}</strong>
        </div>
      </td>

      <td>
        <div className="student-contact">
          <Mail size={14} />
          {student.email}
        </div>
      </td>

      <td>
        <div className="student-contact">
          <Phone size={14} />
          {student.phone}
        </div>
      </td>

      <td>{student.course}</td>

      <td>
        <span className={`status-badge ${student.status.toLowerCase()}`}>
          {student.status}
        </span>
      </td>

      <td>
        <div className="action-buttons">

          <button
            className="edit-action"
            onClick={() => onEdit(student)}
            aria-label="Edit student"
          >
            <Edit size={17} />
          </button>

          <button
            className="delete-action"
            onClick={() => onDelete(student.id)}
            aria-label="Delete student"
          >
            <Trash2 size={17} />
          </button>

        </div>
      </td>

    </tr>
  );
}

export default StudentCard;