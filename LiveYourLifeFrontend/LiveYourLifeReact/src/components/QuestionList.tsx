import React from "react";
import questionsData from "../assets/questions.json";
import Question from "./Question";
import "../css/components-css/Question.css";
import "../css/App.css";

interface QuestionData {
  id: number;
  text: string;
  options: { text: string; score: number }[];
  page: number;
}

interface SelectedAnswer {
  score: number;
}

interface Props {
  page: number;
  onSelect: (questionId: number, score: number) => void;
  selectedAnswers: { [questionId: number]: SelectedAnswer };
}

const QuestionList = ({ page, onSelect, selectedAnswers }: Props) => {
  const questions = questionsData.filter((q) => q.page === page);

  return (
    <div className="questionsContainer">
      {questions.map((q) => (
        <div className="questionCard" key={q.id}>
          <h3 className="questionText">{q.text}</h3>

          <div className="answersList">
            {q.options.map((a) => (
              <div
                key={a.text}
                className={
                  "answerOption" +
                  (selectedAnswers[q.id]?.score === a.score ? " selected" : "")
                }
                onClick={() => onSelect(q.id, a.score)}
              >
                {a.text}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionList;
