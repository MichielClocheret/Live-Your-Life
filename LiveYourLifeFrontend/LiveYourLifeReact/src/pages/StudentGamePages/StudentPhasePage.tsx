import { useEffect, useMemo, useState } from "react";
import { usePlayer } from "../../contexts/PlayerContext";
import { useCalculationSheet2 } from "../../contexts/CalculationSheet2Context";
import "../../css/StudentPhase.css";
import type { StudentPhaseKey } from "../../components/StudentPhaseCategory";
import GameHeader from "../../components/GameHeader";
import StudentPhaseCategory from "../../components/StudentPhaseCategory";
import { getPlayerById, updateSFPlayer } from "../../services/playerService";
import Button from "../../components/Button";
import type { UpdatePlayerCharacterSFRequest } from "../../types";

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

type CharacterPlayerDto = Partial<StudentPhaseValues> & {
  name?: string;
};

type PlayerDto = {
  characterPlayer?: CharacterPlayerDto;
};

const SAVE_PER_POINT = 5000;
const SAVE_MAX = 15000;

const studentPhaseConfig: StudentPhaseConfigItem[] = [
  {
    key: "sfVolunteerwork",
    title: "Volunteer work",
    bullets: ["You get to meet new people", "You feel fulfilled and appreciated"],
  },
  {
    key: "sfSocialLife",
    title: "Social life",
    bullets: ["You have a large social network", "Parties, bars with friends, etc."],
  },
  {
    key: "sfFamilyTime",
    title: "Time with the family",
    bullets: ["You get support when times are hard", "You also offer your support"],
  },
  {
    key: "sfEducationTraining",
    title: "Education and training",
    bullets: ["Investing in lifelong learning", "Lots of opportunities for work"],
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

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const StudentPhasePage = () => {
  const { playerId: contextPlayerId } = usePlayer();
  const playerId = contextPlayerId ?? "b5cfde38-0fa7-41ec-9de4-9d440c4e93ac";

  const { setField } = useCalculationSheet2();

  const [defaultChoices, setDefaultChoices] = useState<StudentPhaseValues | null>(null);
  const [extraChoices, setExtraChoices] = useState<StudentPhaseValues | null>(null);
  const [personaName, setPersonaName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (!savedSuccess) return;
    const timer = setTimeout(() => setSavedSuccess(false), 3000);
    return () => clearTimeout(timer);
  }, [savedSuccess]);

  useEffect(() => {
    if (!playerId) {
      setLoading(false);
      return;
    }

    getPlayerById(playerId)
      .then((raw) => {
        const player = raw as unknown as PlayerDto;
        if (!player.characterPlayer) return;

        const fetchedPersonaName = player.characterPlayer.name ?? null;
        const fetchedChoices = {
          sfVolunteerwork: player.characterPlayer.sfVolunteerwork ?? 0,
          sfSocialLife: player.characterPlayer.sfSocialLife ?? 0,
          sfFamilyTime: player.characterPlayer.sfFamilyTime ?? 0,
          sfEducationTraining: player.characterPlayer.sfEducationTraining ?? 0,
          sfStudentjobSpend: player.characterPlayer.sfStudentjobSpend ?? 0,
          sfStudentjobSave: player.characterPlayer.sfStudentjobSave ?? 0,
          sfHealthyLiving: player.characterPlayer.sfHealthyLiving ?? 0,
        };

        setPersonaName(fetchedPersonaName);
        setDefaultChoices(fetchedChoices);
        setExtraChoices({
          sfVolunteerwork: 0,
          sfSocialLife: 0,
          sfFamilyTime: 0,
          sfEducationTraining: 0,
          sfStudentjobSpend: 0,
          sfStudentjobSave: 0,
          sfHealthyLiving: 0,
        });
      })
      .finally(() => setLoading(false));
  }, [playerId]);

  const choices = useMemo(() => {
    if (!defaultChoices || !extraChoices) return null;
    return {
      sfVolunteerwork: defaultChoices.sfVolunteerwork + extraChoices.sfVolunteerwork,
      sfSocialLife: defaultChoices.sfSocialLife + extraChoices.sfSocialLife,
      sfFamilyTime: defaultChoices.sfFamilyTime + extraChoices.sfFamilyTime,
      sfEducationTraining: defaultChoices.sfEducationTraining + extraChoices.sfEducationTraining,
      sfStudentjobSpend: defaultChoices.sfStudentjobSpend + extraChoices.sfStudentjobSpend,
      sfStudentjobSave: defaultChoices.sfStudentjobSave + extraChoices.sfStudentjobSave,
      sfHealthyLiving: defaultChoices.sfHealthyLiving + extraChoices.sfHealthyLiving,
    };
  }, [defaultChoices, extraChoices]);

  const totalExtraSelected = useMemo(() => {
    if (!extraChoices) return 0;
    return Object.values(extraChoices).reduce((sum, value) => sum + value, 0);
  }, [extraChoices]);

  const remainingPoints = 3 - totalExtraSelected;

  // ✅ map SAVE points -> money and push to CalculationSheet2
  useEffect(() => {
    if (!choices) return;
    const money = clamp(choices.sfStudentjobSave * SAVE_PER_POINT, 0, SAVE_MAX);
    setField("studentJobSave", String(money));
  }, [choices?.sfStudentjobSave, setField]);

  const handleTogglePoint = (key: StudentPhaseKey, index: number) => {
    if (!choices || !defaultChoices || !extraChoices) return;

    const defaultCount = defaultChoices[key];
    const extraCount = extraChoices[key];
    const current = choices[key];
    const editableStart = defaultCount;

    if (index < editableStart) {
      return;
    }

    if (index < current) {
      setExtraChoices({ ...extraChoices, [key]: extraCount - 1 });
      return;
    }

    if (index === current) {
      if (current >= 3) return;
      if (totalExtraSelected >= 3) return;

      setExtraChoices({ ...extraChoices, [key]: extraCount + 1 });
    }
  };

  const renderChoices = (key: StudentPhaseKey) => {
    const activeCount = choices?.[key] ?? 0;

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
    if (!playerId || !choices) return;

    setSaving(true);
    try {
      const payload: UpdatePlayerCharacterSFRequest = {
        playerId: playerId,
        sfEducationTraining: choices.sfEducationTraining,
        sfFamilyTime: choices.sfFamilyTime,
        sfHealthyLiving: choices.sfHealthyLiving,
        sfSocialLife: choices.sfSocialLife,
        sfStudentjobSave: choices.sfStudentjobSave,
        sfStudentjobSpend: choices.sfStudentjobSpend,
        sfVolunteerwork: choices.sfVolunteerwork
      };
      await updateSFPlayer(payload);
      setSavedSuccess(true);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !choices || !defaultChoices || !extraChoices) {
    return (
      <>
        <GameHeader />
        <p>Loading student phase…</p>
      </>
    );
  }

  return (
    <>
      <GameHeader />

      <div className="student-phase">
        <div className="student-phase__header">STUDENT PHASE</div>

        {remainingPoints > 0 && (
          <p className="remaining-points">
            Assign all {remainingPoints} remaining point{remainingPoints > 1 ? "s" : ""} before saving.
          </p>
        )}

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

        <div className="student-phase-footer" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {savedSuccess && (
            <p style={{ color: "green", margin: 0, fontSize: "14px", fontWeight: "bold" }}>
              ✓ Your student phase choices have been saved!
            </p>
          )}
          <Button
            text={saving ? "Saving..." : "Save choices"}
            onClick={handleSave}
            disabled={saving || remainingPoints > 0}
          />
        </div>
      </div>
    </>
  );
};

export default StudentPhasePage;
