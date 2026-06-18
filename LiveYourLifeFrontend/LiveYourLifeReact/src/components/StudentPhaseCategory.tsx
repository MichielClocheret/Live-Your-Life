import React from "react";

export type StudentPhaseKey =
  | "sfVolunteerwork"
  | "sfSocialLife"
  | "sfFamilyTime"
  | "sfEducationTraining"
  | "sfStudentjobSpend"
  | "sfStudentjobSave"
  | "sfHealthyLiving";

interface StudentPhaseCategoryProps {
  title: string;
  bullets: string[];
  phaseKey: StudentPhaseKey;
  renderChoices: (key: StudentPhaseKey) => React.ReactNode;
}

const StudentPhaseCategory = ({
  title,
  bullets,
  phaseKey,
  renderChoices,
}: StudentPhaseCategoryProps) => {
  return (
    <div className="student-box">
      <h3>{title}</h3>

      <ul>
        {bullets.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>

      <div className="choice-row">{renderChoices(phaseKey)}</div>
    </div>
  );
};

export default StudentPhaseCategory;
