import React, { useState, useEffect } from 'react';
import SearchForm from './components/SearchForm';
import ResultTable from './components/ResultTable';
import './App.css';

function App() {
  const [studentId, setStudentId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState([]);
  const [studentName, setStudentName] = useState('');

  useEffect(() => {
    console.log('Student ID changed:', studentId);
  }, [studentId]);

  const handleSearch = async () => {
    if (!studentId.trim()) {
      setError('Nhập mã số sinh viên');
      return;
    }

    setIsLoading(true);
    setError('');
    setResults([]);
    setStudentName('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const [studentsRes, coursesRes, resultsRes] = await Promise.all([
        fetch('/sinhvien.json'),
        fetch('/hocphan.json'),
        fetch('/ketqua.json')
      ]);

      if (!studentsRes.ok || !coursesRes.ok || !resultsRes.ok) {
        throw new Error('Lỗi tải dữ liệu');
      }

      const students = await studentsRes.json();
      const courses = await coursesRes.json();
      const allResults = await resultsRes.json();

      const student = students.find(s => s.sid === studentId);
      if (!student) {
        throw new Error('Không tìm thấy sinh viên với mã ' + studentId);
      }
      setStudentName(student.name);

      const studentResults = allResults.filter(r => r.sid === studentId);
      if (!studentResults.length) {
        throw new Error('Không có kết quả học tập cho mã này');
      }

      const enrichedResults = studentResults.map(result => ({
        ...result,
        course: courses.find(course => course.cid === result.cid) || null
      }));

      setResults(enrichedResults);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card">
      <h1>Tra cứu kết quả học tập</h1>
      
      <div className="controls">
        <SearchForm
          studentId={studentId}
          setStudentId={setStudentId}
          onSearch={handleSearch}
          isLoading={isLoading}
        />
        {isLoading && (
          <div id="status" className="small">
            Đang tải...
          </div>
        )}
      </div>
      
      <div id="resultArea">
        <ResultTable
          results={results}
          studentName={studentName}
          error={error}
        />
      </div>
    </div>
  );
}

export default App;