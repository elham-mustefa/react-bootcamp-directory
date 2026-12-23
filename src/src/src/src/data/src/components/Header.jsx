export default function Header({ totalCount, visibleCount }) {
  return (
    <header className="header">
      <h1>React Bootcamp Directory</h1>
      <p className="subtitle">
        Showing <strong>{visibleCount}</strong> of <strong>{totalCount}</strong> students
      </p>
    </header>
  );
}
