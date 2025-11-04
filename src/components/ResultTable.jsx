import React from 'react';

const ResultTable = ({ results, studentName, error }) => {
  const scoreToLetter = (score) => {
    if (score >= 9.5) return 'A+';
    if (score >= 8.5) return 'A';
    if (score >= 8.0) return 'B+';
    if (score >= 7.0) return 'B';
    if (score >= 6.5) return 'C+';
    if (score >= 5.5) return 'C';
    if (score >= 5.0) return 'D+';
    if (score >= 4.0) return 'D';
    return 'F';
  };

  const groupByTerm = (records) => {
    const map = {};
    records.forEach((r) => {
      if (!map[r.term]) map[r.term] = [];
      map[r.term].push(r);
    });
    return map;
  };

  if (error) {
    return <div className='small' style={{color: '#900'}}>Lỗi: {error}</div>;
  }

  if (!results || results.length === 0) {
    return null;
  }

  const grouped = groupByTerm(results);
  const terms = Object.keys(grouped).sort((a, b) => {
    const [ay, ap] = a.split('.').map(Number);
    const [by, bp] = b.split('.').map(Number);
    if (ay !== by) return by - ay;
    return bp - ap;
  });

  return (
    <div>
      <div className='small'>Kết quả của: <strong>{studentName}</strong></div>
      
      {terms.map((term, idx) => {
        const rows = grouped[term];
        const [year, semester] = term.split('.');
        const semTitle = `Học kỳ ${semester} - Năm học ${year}`;

        return (
          <div key={term} className='semester'>
            <div className='semester-title'>{semTitle}</div>
            <div id={`gpa-${idx}`} className='semester-gpa hidden'></div>
            <table id={`table-${idx}`}>
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Mã học phần</th>
                  <th>Tên học phần</th>
                  <th>Số tín chỉ</th>
                  <th>Điểm số</th>
                  <th>Điểm chữ</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => {
                  const credits = r.course ? r.course.credits : 0;
                  const letter = scoreToLetter(r.score);
                  
                  return (
                    <tr key={`${r.cid}-${r.term}-${i}`}>
                      <td>{i + 1}</td>
                      <td>{r.cid}</td>
                      <td>{r.course ? r.course.name : '(không có)'}</td>
                      <td>{credits}</td>
                      <td>{r.score.toFixed(1)}</td>
                      <td>{letter}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
};

export default ResultTable;