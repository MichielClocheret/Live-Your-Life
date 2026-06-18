import React, { useEffect, useState } from "react";
import { usePlayer } from "../contexts/PlayerContext";
import "../../css/StudentPhase.css";
import type { StudentPhaseKey } from "../components/StudentPhaseCategory";
import GameHeader from "../components/GameHeader";
import StudentPhaseCategory from "../components/StudentPhaseCategory";
import { getPlayerById, updatePlayer } from "../services/playerService";
import Button from "../components/Button";

interface StudentPhaseValues {
  sfVolunteerwork: number;
  sfSocialLife: number;
  sfFamilyTime: number;
  sfEducationTraining: number;
  sfStudentjobSpend: number;
  sfStudentjobSave: number;
  sfHealthyLiving: number;
}

type StudentPhaseConfigItem = {
  key: StudentPhaseKey;
  title: string;
  bullets: string[];
};

const studentPhaseConfig: StudentPhaseConfigItem[] = [
  {
    key: "sfVolunteerwork",
    title: "Volunteer work",
    bullets: [
      "You get to meet new people",
      "You feel fulfilled and appreciated",
    ],
  },
  {
    key: "sfSocialLife",
    title: "Social life",
    bullets: [
      "You have a large social network",
      "Parties, bars with friends, etc.",
    ],
  },
  {
    key: "sfFamilyTime",
    title: "Time with the family",
    bullets: [
      "You get support when times are hard",
      "You also offer your support",
    ],
  },
  {
    key: "sfEducationTraining",
    title: "Education and training",
    bullets: [
      "Investing in lifelong learning",
      "Lots of opportunities for work",
    ],
  },
  {
    key: "sfStudentjobSpend",
    title: "Student job – goal: spend",
    bullets: ["Work experience", "Budget for partying & travelling"],
  },
  {
    key: "sfStudentjobSave",
    title: "Student job – goal: save",
    bullets: ["Work experience", "Save for later"],
  },
  {
    key: "sfHealthyLiving",
    title: "Healthy living",
    bullets: ["Sports and healthy food", "Self-confidence and social contact"],
  },
];

const StudentPhasePage = () => {
  const { playerId: contextPlayerId } = usePlayer();
  const playerId = contextPlayerId ?? "b5cfde38-0fa7-41ec-9de4-9d440c4e93ac";

  const [choices, setChoices] = useState<StudentPhaseValues | null>(null);
  const [personaName, setPersonaName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!playerId) {
      setLoading(false);
      return;
    }

    getPlayerById(playerId)
      .then((player) => {
        if (!player.characterPlayer) return;

        setPersonaName(player.characterPlayer.name);

        setChoices({
          sfVolunteerwork: player.characterPlayer.sfVolunteerwork ?? 0,
          sfSocialLife: player.characterPlayer.sfSocialLife ?? 0,
          sfFamilyTime: player.characterPlayer.sfFamilyTime ?? 0,
          sfEducationTraining: player.characterPlayer.sfEducationTraining ?? 0,
          sfStudentjobSpend: player.characterPlayer.sfStudentjobSpend ?? 0,
          sfStudentjobSave: player.characterPlayer.sfStudentjobSave ?? 0,
          sfHealthyLiving: player.characterPlayer.sfHealthyLiving ?? 0,
        });
      })
      .finally(() => setLoading(false));
  }, [playerId]);

  if (loading || !choices) {
    return (
      <>
        <GameHeader />
        <p>Loading student phase…</p>
      </>
    );
  }

  const totalSelected = Object.values(choices).reduce(
    (sum, value) => sum + value,
    0
  );

  const remainingPoints = 5 - totalSelected;

  const handleTogglePoint = (key: StudentPhaseKey, index: number) => {
    const current = choices[key];

    if (index < current) {
      setChoices({ ...choices, [key]: current - 1 });
      return;
    }

    if (index === current) {
      if (current >= 3) return;
      if (totalSelected >= 5) return;

      setChoices({ ...choices, [key]: current + 1 });
    }
  };

  const renderChoices = (key: StudentPhaseKey) => {
    const activeCount = choices[key];

    return [0, 1, 2].map((index) => (
      <div
        key={index}
        className={"choice" + (index < activeCount ? " choice--active" : "")}
        onClick={() => handleTogglePoint(key, index)}
      >
        {index < activeCount ? "X" : ""}
      </div>
    ));
  };

  const handleSave = async () => {
    if (!playerId) return;

    setSaving(true);
    try {
      await updatePlayer(playerId, choices);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <GameHeader />

      <div className="student-phase">
        <div className="student-phase__header">STUDENT PHASE</div>

        <p className="remaining-points">
          Remaining points to assign: <strong>{remainingPoints}</strong>
        </p>

        <div className="student-grid">
          <div className="student-box persona" style={{ gridColumn: "span 3" }}>
            <p>
              <strong>PERSONA:</strong> {personaName}
            </p>
          </div>

          <div className="student-box" style={{ gridColumn: "span 2" }}>
            <p>
              Determine how your persona spends their time. The choices you make
              now may be to your advantage or disadvantage later.
            </p>
          </div>

          {studentPhaseConfig.map((section) => (
            <StudentPhaseCategory
              key={section.key}
              title={section.title}
              bullets={section.bullets}
              phaseKey={section.key}
              renderChoices={renderChoices}
            />
          ))}
        </div>

        <div className="student-phase-footer">
          <Button
            text={saving ? "Saving..." : "Save choices"}
            onClick={handleSave}
          />
        </div>
      </div>
    </>
  );
};

export default StudentPhasePage;