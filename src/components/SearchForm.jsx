import React from 'react';

const SearchForm = ({ studentId, setStudentId, onSearch, isLoading }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <>
      <label htmlFor="sid">Mã số sinh viên:</label>
      <input
        id="sid"
        type="text"
        placeholder="Nhập mã số"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSubmit} disabled={isLoading}>
        Tra cứu
      </button>
    </>
  );
};

export default SearchForm;