import { createContext, useState, useEffect } from "react";

export const DisciplineContext = createContext();

export const DisciplineProvider = ({ children }) => {
  const [incidents, setIncidents] = useState([]);

  // 🔄 Load from LocalStorage (on app start)
  useEffect(() => {
    const savedData = localStorage.getItem("incidents");
    if (savedData) {
      setIncidents(JSON.parse(savedData));
    }
  }, []);

  // 💾 Save to LocalStorage (whenever data changes)
  useEffect(() => {
    localStorage.setItem("incidents", JSON.stringify(incidents));
  }, [incidents]);

  // ➕ CREATE (Add Incident)
  const addIncident = (incident) => {
    const alertLevel =
      incident.severity === "High"
        ? "Red"
        : incident.severity === "Medium"
        ? "Orange"
        : "Green";

    const newIncident = {
      ...incident,
      alertLevel: alertLevel,
      status: "Pending",
    };

    setIncidents((prev) => [...prev, newIncident]);
  };

  // ✏️ UPDATE (Change Status / Punishment)
  const updateStatus = (id, newStatus) => {
    setIncidents((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  // ❌ DELETE (Remove Incident)
  const deleteIncident = (id) => {
    setIncidents((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <DisciplineContext.Provider
      value={{
        incidents,
        addIncident,
        updateStatus,
        deleteIncident,
      }}
    >
      {children}
    </DisciplineContext.Provider>
  );
};
