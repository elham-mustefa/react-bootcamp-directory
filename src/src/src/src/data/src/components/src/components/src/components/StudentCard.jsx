export default function StudentCard({ student }) {
  const { id, name, avatar, email, course } = student;

  return (
    <article className="student-card">
      <div className="card-top">
        <img src={avatar} alt={`${name} avatar`} className="avatar" />
        <div>
          <h2 className="student-name">{name}</h2>
          <span className="student-id">ID: {id}</span>
        </div>
      </div>
      <div className="card-body">
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Email:</strong> {email}</p>
      </div>
    </article>
  );
}
