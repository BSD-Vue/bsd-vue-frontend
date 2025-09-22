import React, { createContext, useState, useEffect } from "react";

export const MarksContext = createContext();

export const MarksProvider = ({ children }) => {
  const [marks, setMarks] = useState(() => {
    const saved = sessionStorage.getItem("marks");
    return saved ? JSON.parse(saved) : null;
  });

  const [globalVariable, setGlobalVariable] = useState(() => {
    const saved = sessionStorage.getItem("globalVariable");
    return saved ? JSON.parse(saved) : null;
  });

  const [reportPeriod, setReportPeriod] = useState(() => {
    const saved = sessionStorage.getItem("reportPeriod");
    return saved ? JSON.parse(saved) : null;
  });

  const initializeVariable = (value) => {
    setMarks(value.marks);
    sessionStorage.setItem("marks", JSON.stringify(value.marks));

    setGlobalVariable(value.marks);
    sessionStorage.setItem("globalVariable", JSON.stringify(value.marks));

    setReportPeriod(value.reportingPeriod);
    sessionStorage.setItem(
      "reportPeriod",
      JSON.stringify(value.reportingPeriod)
    );
  };

  const logout = () => {
    setMarks(null);
    setGlobalVariable(null);
    setReportPeriod(null);

    sessionStorage.removeItem("marks");
    sessionStorage.removeItem("globalVariable");
    sessionStorage.removeItem("reportPeriod");
  };

  return (
    <MarksContext.Provider
      value={{
        globalVariable,
        initializeVariable,
        marks,
        setMarks,
        logout,
        reportPeriod,
        setReportPeriod,
      }}
    >
      {children}
    </MarksContext.Provider>
  );
};
