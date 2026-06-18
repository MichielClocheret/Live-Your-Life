import { useState } from "react";

import "../../css/InvestorProfilePage.css";
import GameHeader from "../../components/GameHeader";

import Button from "../../components/Button";
import QuestionList from "../../components/QuestionList";
import { updatePlayerInvestorsProfile } from "../../services/playerService";
import { usePlayer } from "../../contexts/PlayerContext";
import Loading from "../../components/Loading";

interface SelectedAnswer {
  score: number;
}

// Components

const profileLabel = (score: number) => {
  if (score <= 10) return { label: "Conservative", description: "You mainly invest in safe products such as bonds. Shares are recommended to a limited extent." };
  if (score <= 30) return { label: "Moderate", description: "You balance shares and bonds equally in your portfolio." };
  return { label: "Aggressive", description: "You mainly invest in shares. Bonds are only recommended to a limited extent." };
};

const InvestorProfile = () => {
  const [currentPage, SetCurrentPage] = useState(1);
  const [answers, setAnswers] = useState<{ [questionId: number]: SelectedAnswer }>({});
  const [totalScore, setTotalScore] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { playerId } = usePlayer();

  const Total_Questions = 10;

  const allQuestionsAnswered =
    Object.keys(answers).length === Total_Questions &&
    Object.values(answers).every((answer) => typeof answer.score === "number");

  const calculateScore = async () => {
    if (!allQuestionsAnswered) {
      alert("Answer all questions.");
      return;
    }
    const score = Object.values(answers).reduce((sum, answer) => sum + answer.score, 0);
    setTotalScore(score);
    try {
      if (playerId) {
        setIsLoading(true);
        await updatePlayerInvestorsProfile(playerId, score);
        setIsLoading(false);
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to save score. Please try again.");
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (<><GameHeader /><Loading /></>);
  }

  if (isSubmitted && totalScore !== null) {
    const { label, description } = profileLabel(totalScore);
    return (
      <>
        <GameHeader />
        <div className="frameContainer">
          <div className="ipSubmittedWrap">
            <div className="ipSubmittedScore">{totalScore} / 50</div>
            <div className="ipSubmittedLabel">{label}</div>
            <p className="ipSubmittedDesc">{description}</p>
            <p className="ipSubmittedWait">Please wait until the host continues the game.</p>
          </div>
        </div>
      </>
    );
  }

  //return
  return (
    <>
      <GameHeader />
      <div className="frameContainer">
        <div className="frameInvestorProfile">
          <h1 className="titelblok">Investor Profile</h1>
          <p>
            Discover which investment profile suits you best. Answer the
            following questions honestly for an accurate analysis.
          </p>
        </div>
        <QuestionList
          page={currentPage}
          onSelect={(questionId, score) =>
            setAnswers((prev) => ({ ...prev, [questionId]: { score } }))
          }
          selectedAnswers={answers}
        />

        <div className="quizButtons">
          {currentPage > 1 && (
            <Button
              text="Previous"
              onClick={() => SetCurrentPage((prev) => Math.max(prev - 1, 1))}
            />
          )}

          {currentPage < 5 && (
            <Button
              text="Next"
              onClick={() => SetCurrentPage((prev) => prev + 1)}
            />
          )}

          {currentPage === 5 && (
            <>
              <Button
                text="Calculate score"
                backgroundColor="#FEC700"
                onClick={calculateScore}
                disabled={!allQuestionsAnswered}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default InvestorProfile;
