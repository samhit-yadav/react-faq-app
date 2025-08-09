import React, { useState } from 'react'
import Question from './question';

const Faq = ({questions}) => {
    const [openIndex,setOpenIndex] = useState(null);
    const toggleAnswer = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    } 
  return (
    <div className='faq-body'>
      <h1>Frequenty Asked Questions</h1>
      <div className='question-box'>
        {
            questions.map((question,index) => {
                return (
                    <Question 
                    key = {index}
                    isOpen = {openIndex === index}
                    toggleAnswer={() => toggleAnswer(index)}
                    question = {question}/>
                )
            })
        }
      </div>
    </div>
  )
}

export default Faq