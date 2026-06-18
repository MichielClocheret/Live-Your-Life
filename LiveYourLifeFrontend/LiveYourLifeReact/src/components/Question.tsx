import React from "react";
interface Option {
  text: string;
  score: number;
}

interface QuestionData {
  id: number;
  text: string;
  options: Option[];
}

interface QuestionProps {
  question: QuestionData;
  onSelect: (questionId: number, score: number) => void;
  selectedScore: number | null;
}

const Question = ({ question, onSelect, selectedScore }: QuestionProps) => {
  return (
    <div className="questionContainer">
      <h2 className="questionText">{question.text}</h2>
      <div className="optionsContainer">
        {question.options.map((o) => (
          <label key={o.text} style={{ display: "block", marginBottom: "8px" }}>
            <input
              type="radio"
              name={`question-${question.id}`}
              value={o.score}
              checked={selectedScore === o.score}
              onChange={() => onSelect(question.id, o.score)}
            />
            {o.text}
          </label>
        ))}
      </div>
    </div>
  );
};

export default Question;
