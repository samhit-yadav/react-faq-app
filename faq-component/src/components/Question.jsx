import React, { useState } from "react";
import { RiArrowRightSFill } from "@remixicon/react";

const Question = ({ question, isOpen, toggleAnswer }) => {

  return (
    <div
      className={`question-div ${isOpen ? "active" : ""}`}
      onClick={toggleAnswer}
    >
      <div className="question-text">
        <button className="triangle-button" aria-label="Toggle Answer">
          <RiArrowRightSFill />
        </button>
        <h3>{question.ques}</h3>
      </div>

      {/* Answer */}
      <div className={`answer-div ${isOpen ? "visible" : ""}`}>
        {/* Check if ans is a string and wrap it in a <p> tag */}
        {typeof question.ans === 'string' ? <p>{question.ans}</p> : question.ans}
      </div>
    </div>
  );
};

export default Question;