import { useState } from 'react'
import './App.css'
import Faq from './components/Faq'
import questions from './ques.jsx'; // The new import statement

function App() {
  const QUESTIONS_PER_PAGE = 8;
  const [currentPage,setCurrentPage] = useState(1);
  const totalPages = Math.ceil(questions.length / QUESTIONS_PER_PAGE);
  const startIndex = (currentPage - 1) * QUESTIONS_PER_PAGE;
  const endIndex = startIndex + QUESTIONS_PER_PAGE;
  const questionsForPage = questions.slice(startIndex,endIndex);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <>
     <div className='faq-container'>
      <Faq questions={questionsForPage}/>
      
      <div className="pagination-controls">
        <button 
        onClick={handlePrevPage}
        disabled={currentPage === 1}
        className='pagination-button'
        >
          Previous
        </button>

        <span>{currentPage} of {totalPages}</span>

        <button 
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
        className='pagination-button'
        >
          Next
        </button>
      </div>
     </div>
    </>
  )
}

export default App