export default function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="search-input"
        placeholder="Search by student name or course..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search students by name or course"
      />
      {searchQuery && (
        <button
          type="button"
          className="clear-btn"
          onClick={() => onSearchChange('')}
        >
          Clear
        </button>
      )}
    </div>
  );
}
