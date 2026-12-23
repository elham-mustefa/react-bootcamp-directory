import StudentCard from './StudentCard';

export default function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty-state">No students match your search.</p>;
  }

  return (
    <section className="student-grid">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </section>
  );
}
