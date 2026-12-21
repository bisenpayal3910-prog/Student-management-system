const STORAGE_KEY = "edumanage_students";

// Get Students
export function getStudents() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Unable to read students:", error);
    return [];
  }
}

// Save Students
export function saveStudents(students) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
}