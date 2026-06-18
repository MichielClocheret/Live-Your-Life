import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getTeams } from '../../services/teamService';
import '../../css/Docent_InvestorsProfile.css';
import Navigation from '../../components/Navigation';
import GradientBackground from '../../components/GradientBackground';
import { useGame } from '../../contexts/GameContext';
import { useLobby } from '../../contexts/LobbyContext';
import { usePlayer } from '../../contexts/PlayerContext';
import { usePlayerRoomStatus } from '../../contexts/PlayerRoomContext';

import { jsPDF } from 'jspdf';
import { TeamColors } from '../../teamColors';
import { getNextPhase, getPreviousPhase } from '../../utils/GamePhaseHelper';
import type { GamePhase } from '../../types';

interface CalculationSheet {
  f1Housingcost?: number | null;
  f1OtherLivingExpenses?: number | null;
  f1TsPurchaseamount?: number | null;
  f1TsMonthlyCost?: number | null;
  f1TsCarInsurance?: number | null;
  f1InsFire?: number | null;
  f1InsFamily?: number | null;
  f1InsHospitalisation?: number | null;
  f1InsAccident?: number | null;
  f1StudentJobSave?: number | null;
  f1Total?: number | null;
  f2Housingcost?: number | null;
  f2OtherLivingExpenses?: number | null;
  f2TsMonthlyCost?: number | null;
  f2InsFire?: number | null;
  f2InsFamily?: number | null;
  f2InsHospitalisation?: number | null;
  f2InsAccident?: number | null;
  f2PartnerMonthlySalary?: number | null;
  f2CurrentAccount?: number | null;
  f2SavingsAccount?: number | null;
  f2InvestmentFund?: number | null;
  f2Subtotal?: number | null;
  f3ImpactEc1?: number | null;
  f3ImpactEc2?: number | null;
  f3ImpactEc3?: number | null;
  f3Total?: number | null;
}

interface CharacterPlayer {
  name?: string | null;
  sfVolunteerwork?: number;
  sfSocialLife?: number;
  sfFamilyTime?: number;
  sfEducationTraining?: number;
  sfStudentjobSpend?: number;
  sfStudentjobSave?: number;
  sfHealthyLiving?: number;
  job?: string | null;
  f1GrossMonthly?: number | null;
  f1NetMonthly?: number | null;
  f2GrossMonthly?: number | null;
  f2NetMonthly?: number | null;
  numberChildren?: number | null;
  supportPartnerParents?: string | null;
  calculationSheet?: CalculationSheet | null;
}

interface Player {
  id?: string | null;
  name?: string | null;
  investorsProfile?: number | null;
  characterPlayer?: CharacterPlayer | null;
}

const fmt = (n: number | null | undefined) =>
  n != null ? n.toLocaleString("nl-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—";

interface Team {
  id?: string | null;
  name?: string | null;
  players?: Player[] | null;
  completed?: boolean | null;
}

const investorLabel = (score: number | null | undefined): string => {
  if (score === null || score === undefined) return "—";
  if (score <= 10) return "Conservative";
  if (score <= 30) return "Moderate";
  return "Aggressive";
};

const isTeamCompleted = (team: Team, currentPhase: GamePhase): boolean => {
  const players = team.players ?? [];
  if (players.length === 0) return false;

  switch (currentPhase) {
    case "InvestersProfile":
      return players.every(p => p.investorsProfile !== null && p.investorsProfile !== undefined);

    case "Personas":
      return true;

    case "GamePhase1": {
      // All 10 personas have a default SF sum of 2; students add exactly 3 extras → sum becomes 5
      return players.every(p => {
        const cp = p.characterPlayer;
        if (!cp) return false;
        const sfSum =
          (cp.sfVolunteerwork ?? 0) +
          (cp.sfSocialLife ?? 0) +
          (cp.sfFamilyTime ?? 0) +
          (cp.sfEducationTraining ?? 0) +
          (cp.sfStudentjobSpend ?? 0) +
          (cp.sfStudentjobSave ?? 0) +
          (cp.sfHealthyLiving ?? 0);
        return sfSum >= 5;
      });
    }

    case "GamePhase2":
      return players.every(p => {
        const cs = p.characterPlayer?.calculationSheet;
        return cs?.f1Housingcost !== null && cs?.f1Housingcost !== undefined;
      });

    case "GamePhase3":
      return players.every(p => {
        const cs = p.characterPlayer?.calculationSheet;
        return cs?.f3Total !== null && cs?.f3Total !== undefined;
      });

    default:
      return false;
  }
};

const Docent_InvestorsProfile: React.FC = () => {
  const { lobbyId } = useParams<{ lobbyId: string }>();
  const { connection, phase, setPhase } = useGame();
  const { setLobbyId } = useLobby();
  const { setPlayerId } = usePlayer();
  const { setJoinedRoom } = usePlayerRoomStatus();

  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [selectedPlayer, setSelectedPlayer] = useState<{ player: Player; colorIndex: number } | null>(null);

  const fetchTeams = async (silent = false): Promise<Team[]> => {
    if (!lobbyId) {
      if (!silent) setLoading(false);
      return [];
    }
    if (!silent) setLoading(true);
    try {
      const data = await getTeams(lobbyId);
      const arr: Team[] = Array.isArray(data) ? data : [];
      setTeams(arr);
      return arr;
    } catch (err: any) {
      console.error('Error fetching teams:', err);
      return [];
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    if (!lobbyId) return;
    fetchTeams();
    const interval = setInterval(async () => {
      const freshTeams = await fetchTeams(true);
      // Keep the open player-detail view in sync without requiring a re-click
      setSelectedTeam((prevTeam) => {
        if (!prevTeam) return prevTeam;
        return freshTeams.find((t) => t.id === prevTeam.id) ?? prevTeam;
      });
      setSelectedPlayer((prev) => {
        if (!prev) return prev;
        const freshPlayer = freshTeams.flatMap((t) => t.players ?? []).find((p) => p.id === prev.player.id);
        return freshPlayer ? { ...prev, player: freshPlayer } : prev;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [lobbyId]);

  const handleSelectPlayer = async (player: Player, colorIndex: number, teamId: string | null | undefined) => {
    const freshTeams = await fetchTeams();
    const freshTeam = freshTeams.find(t => t.id === teamId);
    const freshPlayer = freshTeam?.players?.find(p => p.id === player.id) ?? player;
    const freshActualTeam = freshTeam ?? selectedTeam;
    setSelectedTeam(freshActualTeam ?? null);
    setSelectedPlayer({ player: freshPlayer, colorIndex });
  };

  const changePhase = async (targetPhase: GamePhase) => {
    if (!lobbyId) {
      console.error("No lobbyId found");
      return;
    }

    if (!connection) {
      console.error("No SignalR connection");
      return;
    }

    try {
      console.log("Host clicked phase button, invoking ChangePhase on server...");
      await connection.invoke("ChangePhase", lobbyId, targetPhase);
    } catch (err) {
      console.error("Error invoking ChangePhase:", err);
    }
  };

  const downloadAllPlayersPdf = () => {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const W = 297;
    const H = 210;
    const margin = 12;
    const colGap = 5;
    const usableW = W - 2 * margin;
    const colW = (usableW - 2 * colGap) / 3;

    const parseColor = (hex: string): [number, number, number] => {
      const clean = hex.replace('#', '').slice(0, 6);
      return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
    };

    let isFirst = true;

    teams.forEach((team) => {
      (team.players || []).forEach((player, playerIndex) => {
        if (!isFirst) doc.addPage();
        isFirst = false;

        const cp = player.characterPlayer;
        const cs = cp?.calculationSheet;
        const [cr, cg, cb] = parseColor(TeamColors[playerIndex % TeamColors.length]);

        // Header
        const headerH = 28;
        doc.setFillColor(cr, cg, cb);
        doc.roundedRect(margin, margin, usableW, headerH, 5, 5, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(20);
        doc.setTextColor(15, 26, 51);
        doc.text((player.name || 'Unknown player').toUpperCase(), margin + 8, margin + 11);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.text(`Team: ${(team.name || 'Unknown team').toUpperCase()}`, margin + 8, margin + 20);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text(`Investor Profile: ${investorLabel(player.investorsProfile)}`, margin + colW + colGap + 28, margin + 17);

        // Three columns
        const colStartY = margin + headerH + 5;
        const colH = H - colStartY - margin;
        const col1X = margin;
        const col2X = margin + colW + colGap;
        const col3X = margin + 2 * (colW + colGap);

        doc.setFillColor(238, 238, 239);
        doc.roundedRect(col1X, colStartY, colW, colH, 4, 4, 'F');
        doc.roundedRect(col2X, colStartY, colW, colH, 4, 4, 'F');
        doc.roundedRect(col3X, colStartY, colW, colH, 4, 4, 'F');

        const titleBoxH = 9;
        const titleBoxY = colStartY + 4;
        doc.setFillColor(254, 199, 0);
        doc.roundedRect(col1X + 4, titleBoxY, colW - 8, titleBoxH, 2, 2, 'F');
        doc.roundedRect(col2X + 4, titleBoxY, colW - 8, titleBoxH, 2, 2, 'F');
        doc.roundedRect(col3X + 4, titleBoxY, colW - 8, titleBoxH, 2, 2, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(28, 36, 55);
        doc.text('Phase 1', col1X + colW / 2, titleBoxY + 6.5, { align: 'center' });
        doc.text('Phase 2', col2X + colW / 2, titleBoxY + 6.5, { align: 'center' });
        doc.text('Phase 3', col3X + colW / 2, titleBoxY + 6.5, { align: 'center' });

        const startY = titleBoxY + titleBoxH + 6;
        const lh = 6;

        const line = (x: number, y: number, text: string, size = 8, bold = false) => {
          doc.setFont('helvetica', bold ? 'bold' : 'normal');
          doc.setFontSize(size);
          doc.setTextColor(28, 36, 55);
          doc.text(text, x + 5, y);
          return y + lh;
        };

        const sectionLabel = (x: number, y: number, text: string) => {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(10);
          doc.setTextColor(28, 36, 55);
          doc.text(text, x + 5, y);
          return y + lh + 1;
        };

        const transportTotal =
          cs?.f1TsPurchaseamount != null || cs?.f1TsMonthlyCost != null
            ? (cs?.f1TsPurchaseamount ?? 0) + (cs?.f1TsMonthlyCost ?? 0) + (cs?.f1TsCarInsurance ?? 0)
            : null;
        const insVals = [cs?.f1InsFire, cs?.f1InsFamily, cs?.f1InsHospitalisation, cs?.f1InsAccident].filter((v): v is number => v != null);
        const insTotal = insVals.length > 0 ? insVals.reduce((a, b) => a + b, 0) : null;

        // Phase 1
        let y1 = startY;
        y1 = sectionLabel(col1X, y1, 'Time Distribution');
        y1 = line(col1X, y1, `• Volunteer Work: ${cp?.sfVolunteerwork ?? '—'}`);
        y1 = line(col1X, y1, `• Social Contacts: ${cp?.sfSocialLife ?? '—'}`);
        y1 = line(col1X, y1, `• Family Time: ${cp?.sfFamilyTime ?? '—'}`);
        y1 = line(col1X, y1, `• Education & Training: ${cp?.sfEducationTraining ?? '—'}`);
        y1 = line(col1X, y1, `• Student Job – Save: ${cp?.sfStudentjobSave ?? '—'}`);
        y1 = line(col1X, y1, `• Student Job – Spend: ${cp?.sfStudentjobSpend ?? '—'}`);
        line(col1X, y1, `• Healthy Living: ${cp?.sfHealthyLiving ?? '—'}`);

        // Phase 2
        let y2 = startY;
        y2 = line(col2X, y2, `Job: ${cp?.job || '—'}`, 8, true);
        y2 += 2;
        y2 = line(col2X, y2, `Net: ${fmt(cp?.f1NetMonthly)}`);
        y2 = line(col2X, y2, `Gross: ${fmt(cp?.f1GrossMonthly)}`);
        y2 += 2;
        y2 = sectionLabel(col2X, y2, 'Choices');
        y2 = line(col2X, y2, `• Housing: ${fmt(cs?.f1Housingcost)}`);
        y2 = line(col2X, y2, `• Other Living Expenses: ${fmt(cs?.f1OtherLivingExpenses)}`);
        y2 = line(col2X, y2, `• Transport: ${fmt(transportTotal)}`);
        y2 = line(col2X, y2, `• Insurance: ${fmt(insTotal)}`);
        y2 = line(col2X, y2, `• Savings & Investment: ${fmt(cs?.f1StudentJobSave)}`);
        y2 += 2;
        line(col2X, y2, `Remaining Budget: ${fmt(cs?.f1Total)}`, 9, true);

        // Phase 3
        let y3 = startY;
        y3 = line(col3X, y3, `Net: ${fmt(cp?.f2NetMonthly)}`);
        y3 = line(col3X, y3, `Gross: ${fmt(cp?.f2GrossMonthly)}`);
        y3 += 2;
        y3 = line(col3X, y3, `Partner: ${fmt(cs?.f2PartnerMonthlySalary)}`);
        y3 = line(col3X, y3, `Kids: ${cp?.numberChildren ?? '—'}`);
        y3 = line(col3X, y3, `Partner Parent Support: ${cp?.supportPartnerParents || '—'}`);
        y3 += 2;
        y3 = line(col3X, y3, `Total Phase 3: ${fmt(cs?.f2Subtotal)}`, 8, true);
        y3 += 2;
        y3 = line(col3X, y3, `• Current Account: ${fmt(cs?.f2CurrentAccount)}`);
        y3 = line(col3X, y3, `• Savings Account: ${fmt(cs?.f2SavingsAccount)}`);
        y3 = line(col3X, y3, `• Investment: ${fmt(cs?.f2InvestmentFund)}`);
        y3 += 2;
        y3 = sectionLabel(col3X, y3, 'Event Cards');
        y3 = line(col3X, y3, `• Event Card 1: ${fmt(cs?.f3ImpactEc1)}`);
        y3 = line(col3X, y3, `• Event Card 2: ${fmt(cs?.f3ImpactEc2)}`);
        y3 = line(col3X, y3, `• Event Card 3: ${fmt(cs?.f3ImpactEc3)}`);
        y3 += 2;
        line(col3X, y3, `Final Budget: ${fmt(cs?.f3Total)}`, 9, true);
      });
    });

    if (isFirst) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(14);
      doc.setTextColor(100, 100, 100);
      doc.text('No players found.', W / 2, H / 2, { align: 'center' });
    }

    doc.save(`players-lobby-${lobbyId}.pdf`);
  };

  const nextPhase = getNextPhase(phase);
  const previousPhase = getPreviousPhase(phase);
  const showPreviousButton =
    phase !== "PreGame" &&
    phase !== "Lobby" &&
    phase !== "InvestersProfile" &&
    phase !== "Results";
  const showNextButton = phase !== "Results";
  const isEndGame = nextPhase === "Results";

  const handleStopGame = async () => {
    try {
      if (connection && lobbyId) {
        await connection.invoke("LeaveLobby", lobbyId);
        await connection.stop();
      }
    } catch (err) {
      console.error("Error stopping game connection:", err);
    } finally {
      setPhase("PreGame");
      setLobbyId(null);
      setPlayerId(null);
      setJoinedRoom(false);
      localStorage.removeItem("lobbyId");
      localStorage.removeItem("playerId");
      window.location.replace("/");
    }
  };

  return (
    <div className={`dashboard${selectedPlayer ? ' dashboard--player-detail' : ''}`}>
      <Navigation
        hostMode
        hostActions={[
          ...(showPreviousButton
            ? [
                {
                  label: "Go to previous phase",
                  onClick: () => changePhase(previousPhase),
                  backgroundColor: "#FFFFFF",
                  textColor: "#101828",
                },
              ]
            : []),
          ...(showNextButton
            ? [
                {
                  label: isEndGame ? "End game" : `Go To ${nextPhase}`,
                  onClick: () => changePhase(nextPhase),
                  backgroundColor: isEndGame ? "#4CAF50" : "#FEC700",
                  textColor: isEndGame ? "#FFFFFF" : "#101828",
                },
              ]
            : []),
          {
            label: "STOP GAME",
            onClick: handleStopGame,
            backgroundColor: "#D64A00",
            textColor: "#FFFFFF",
          },
        ]}
      />

      {!lobbyId && (
        <div className="errorContainer">
          <h2>No lobby ID found</h2>
        </div>
      )}

      {lobbyId && (
        <>
          {selectedPlayer ? (
            /* ── PLAYER DETAIL SCREEN ── */
            <GradientBackground className="playerDetailBackground">
              <div className="playerDetail">
                <h2 className="playerDetailHeading">
                  Student in <span className="playerDetailHeadingTeam">{(selectedTeam?.name || 'TEAM NAME')}</span>
                </h2>

                <div className="playerDetailCard">
                  <div className="playerDetailHeader" style={{ backgroundColor: TeamColors[selectedPlayer.colorIndex % TeamColors.length] }}>
                    <div className="playerDetailIdentity">
                      <div className="playerDetailName">{(selectedPlayer.player.name || 'No playername').toUpperCase()}</div>
                      <div className="playerDetailPersona">
                        Assigned Persona: {selectedPlayer.player.characterPlayer?.name || '—'}
                      </div>
                    </div>
                    <button className="playerDetailClose" onClick={() => setSelectedPlayer(null)}>✕</button>
                  </div>

                  {(() => {
                    const cp = selectedPlayer.player.characterPlayer;
                    const cs = cp?.calculationSheet;
                    const housingCost = cs?.f1Housingcost;
                    const livingExpenses = cs?.f1OtherLivingExpenses;
                    const transportTotal =
                      cs?.f1TsPurchaseamount != null || cs?.f1TsMonthlyCost != null
                        ? (cs?.f1TsPurchaseamount ?? 0) + (cs?.f1TsMonthlyCost ?? 0) + (cs?.f1TsCarInsurance ?? 0)
                        : null;
                    const insVals = [
                      cs?.f1InsFire,
                      cs?.f1InsFamily,
                      cs?.f1InsHospitalisation,
                      cs?.f1InsAccident,
                    ].filter((v): v is number => v != null);
                    const insTotal = insVals.length > 0 ? insVals.reduce((a, b) => a + b, 0) : null;
                    return (
                      <div className="phaseColumns">
                        {/* FASE 1 */}
                        <div className="phaseColumn">
                          <div className="phaseColumnTitle">Phase 1</div>
                          <p className="phaseItem"><strong>Investor Profile:</strong> {investorLabel(selectedPlayer.player.investorsProfile)}</p>
                          <p className="phaseItemLabel">Time Distribution</p>
                          <ul className="phaseList">
                            <li>Volunteer Work ({cp?.sfVolunteerwork ?? '—'})</li>
                            <li>Social Contacts ({cp?.sfSocialLife ?? '—'})</li>
                            <li>Family Time ({cp?.sfFamilyTime ?? '—'})</li>
                            <li>Education & Training ({cp?.sfEducationTraining ?? '—'})</li>
                            <li>Student Job – Save ({cp?.sfStudentjobSave ?? '—'})</li>
                            <li>Student Job – Spend ({cp?.sfStudentjobSpend ?? '—'})</li>
                            <li>Healthy Living ({cp?.sfHealthyLiving ?? '—'})</li>
                          </ul>
                        </div>

                        {/* FASE 2 */}
                        <div className="phaseColumn">
                          <div className="phaseColumnTitle">Phase 2</div>
                          <p className="phaseItem"><strong>Job:</strong> {cp?.job || '—'}</p>
                          <p className="phaseItem">
                            <strong>Net:</strong> {fmt(cp?.f1NetMonthly)}&nbsp;&nbsp;
                            <strong>Gross:</strong> {fmt(cp?.f1GrossMonthly)}
                          </p>
                          <p className="phaseItemLabel">Choices</p>
                          <ul className="phaseList">
                            <li>Housing: {fmt(housingCost)}</li>
                            <li>Other Living Expenses: {fmt(livingExpenses)}</li>
                            <li>Transport: {fmt(transportTotal)}</li>
                            <li>Insurance: {fmt(insTotal)}</li>
                            <li>Savings & Investment: {fmt(cs?.f1StudentJobSave)}</li>
                          </ul>
                          <p id='resterendBudget' className="phaseItem phaseBold phaseBudget">Remaining Budget: {fmt(cs?.f1Total)}</p>
                        </div>

                        {/* FASE 3 */}
                        <div className="phaseColumn">
                          <div className="phaseColumnTitle">Phase 3</div>
                          <p className="phaseItem">
                            <strong>Net:</strong> {fmt(cp?.f2NetMonthly)}&nbsp;&nbsp;
                            <strong>Gross:</strong> {fmt(cp?.f2GrossMonthly)}
                          </p>
                          <p className="phaseItem"><strong>Partner:</strong> {fmt(cs?.f2PartnerMonthlySalary)}</p>
                          <p className="phaseItem"><strong>Kids:</strong> {cp?.numberChildren ?? '—'}</p>
                          <p className="phaseItem"><strong>Partner Parent Support:</strong> {cp?.supportPartnerParents || '—'}</p>
                          <p id='totaal3' className="phaseItem phaseBold">Total Phase 3: {fmt(cs?.f2Subtotal)}</p>
                          <ul className="phaseList">
                            <li>Current Account: {fmt(cs?.f2CurrentAccount)}</li>
                            <li>Savings Account: {fmt(cs?.f2SavingsAccount)}</li>
                            <li>Investment: {fmt(cs?.f2InvestmentFund)}</li>
                          </ul>
                          <p className="phaseItemLabel">Event Cards</p>
                          <ul className="phaseList">
                            <li>Event Card 1: {fmt(cs?.f3ImpactEc1)}</li>
                            <li>Event Card 2: {fmt(cs?.f3ImpactEc2)}</li>
                            <li>Event Card 3: {fmt(cs?.f3ImpactEc3)}</li>
                          </ul>
                          <p id='eindbudget' className="phaseItem phaseBold">Final Budget: {fmt(cs?.f3Total)}</p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </GradientBackground>
          ) : selectedTeam ? (
            /* ── TEAM PLAYER GRID ── */
            <GradientBackground className="teamPlayersBackground">
              <div className="teamDetail">
                <button className="teamDetailBack" onClick={() => setSelectedTeam(null)}>
                  ← Back to teams
                </button>
                <h2 className="teamDetailTitle">
                  Students in <span className="teamDetailTitleTeam">{(selectedTeam.name || 'TEAM NAME').toUpperCase()}</span>
                </h2>
                <div className="playersGrid">
                  {(selectedTeam.players || []).length > 0 ? (
                    (selectedTeam.players || []).map((player, i) => (
                      <div
                        key={player.id || Math.random()}
                        className="playerCard"
                        style={{ backgroundColor: TeamColors[i % TeamColors.length] }}
                        onClick={() => handleSelectPlayer(player, i, selectedTeam?.id)}
                      >
                        <div className="playerCardName">{(player.name || 'Unknown player').toUpperCase()}</div>
                        <div className="playerCardInfo">Team: <strong>{(selectedTeam.name || 'Unknown team').toUpperCase()}</strong></div>
                        <div className="playerCardInfo">Assigned Persona: <strong>{player.characterPlayer?.name || '—'}</strong></div>
                        <div className="playerCardInfo">Investors profile: <strong>{investorLabel(player.investorsProfile).toUpperCase()}</strong></div>
                      </div>
                    ))
                  ) : (
                    <p>No players</p>
                  )}
                </div>
              </div>
            </GradientBackground>
          ) : (
            /* ── TEAM GRID ── */
            <GradientBackground className="teamOverviewBackground">
              <div className="teamOverviewActions">
                <button className="downloadPdfBtn" onClick={downloadAllPlayersPdf} disabled={loading || teams.length === 0}>
                  Download PDF – all players
                </button>
              </div>
              <div className="teamsGrid">
                {loading ? (
                  <p>Loading teams...</p>
                ) : teams.length === 0 ? (
                  <p>No teams found.</p>
                ) : (
                  teams.map((team) => (
                    <div
                      key={team.id || Math.random()}
                      className="teamCard"
                      onClick={() => { setSelectedTeam(team); setSelectedPlayer(null); }}
                    >
                      <div className="teamHeader">
                        <div className="teamTitle">{team.name || 'Unknown team'}</div>
                        <div className={`status ${isTeamCompleted(team, phase) ? 'completed' : 'notCompleted'}`}>
                          {isTeamCompleted(team, phase) ? 'Completed' : 'Not completed'}
                        </div>
                      </div>
                      <div className="members">
                        {(team.players || []).length > 0 ? (
                          <ul>
                            {(team.players || []).map((player) => (
                              <li key={player.id || Math.random()}>
                                {player.name || 'Unknown player'}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p>No players</p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </GradientBackground>
          )}
        </>
      )}
    </div>
  );
};

export default Docent_InvestorsProfile;
