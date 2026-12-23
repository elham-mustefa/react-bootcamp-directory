import { useState } from 'react';
import { initialStudents } from './data/students';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import StudentList from './components/StudentList';
import './App.css';

export default function App() {
  const [students] = useState(initialStudents);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
    );
  });

  return (
    <main className="container">
      <Header
        totalCount={students.length}
        visibleCount={filteredStudents.length}
      />
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <StudentList students={filteredStudents} />
    </main>
  );
}
