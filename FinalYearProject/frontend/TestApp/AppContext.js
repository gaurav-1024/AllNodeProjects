// AppContext.js
import React, { createContext, useState, useContext } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [name, setName] = useState("");
  const [video_count, setVideoCount] = useState(0);
  const [challenge_count, setChallengeCount] = useState(0);

  return (
    <AppContext.Provider value={{ name, setName,video_count, setVideoCount,challenge_count, setChallengeCount}}>
      {children}
    </AppContext.Provider>
  );
};

// ✅ Custom hook for easy access
export const useApp = () => useContext(AppContext);
