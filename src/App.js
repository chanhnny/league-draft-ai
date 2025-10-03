import React, { useState } from "react";
import bgImage from "./assets/backgroundLeagueAI.png";
import "./App.css";

function App() {
  const picks = ["1st Pick", "2nd Pick", "3rd Pick", "4th Pick", "5th Pick"];
  const roles = ["Top", "Jungle", "Mid", "Bottom", "Support"];

  const [activeSlot, setActiveSlot] = useState(null);
  const [chosenRole, setChosenRole] = useState(null);
  const [chosenSlot, setChosenSlot] = useState(null);

  const handleRoleSelect = (slotIndex, role) => {
    setChosenRole(role);
    setChosenSlot(slotIndex);
    setActiveSlot(null);
  };

  const handleReset = () => {
    setChosenRole(null);
    setChosenSlot(null);
    setActiveSlot(null);
  };

  return (
    <div
      className="app-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="team-wrapper">
        <h2 className="team-title">Your Team</h2>
        <div className="team-container">
          {picks.map((pick, i) => (
            <div key={i} className="champ-slot">
              <div className="slot-text">
                {chosenSlot === i && chosenRole
                  ? `You are ${chosenRole}`
                  : chosenSlot === null
                  ? pick
                  : ""} 
              </div>

              {chosenRole === null && (
                <button
                  className="role-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlot(activeSlot === i ? null : i);
                  }}
                >
                  Select Role
                </button>
              )}

              {activeSlot === i && (
                <div className="role-menu">
                  {roles.map((role, idx) => (
                    <button
                      key={idx}
                      className="role-option"
                      onClick={() => handleRoleSelect(i, role)}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="reset-container">
          <button className="reset-button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      <div className="team-wrapper">
        <h2 className="team-title">Enemy Team</h2>
        <div className="team-container">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="champ-slot"></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;