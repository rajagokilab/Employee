// App.jsx
import React, { useState } from "react";
import EmployeeList from "./components/EmployeeList";

const App = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Alice Johnson", designation: "Junior Dev", department: "IT", isActive: true },
    { id: 2, name: "Bob Smith", designation: "Analyst", department: "Finance", isActive: true },
    { id: 3, name: "Carol Williams", designation: "HR Executive", department: "HR", isActive: false },
  ]);

  // Callback function to promote employee
  const handlePromote = (id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? { ...emp, designation: "Senior " + emp.designation }
          : emp
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">🏢 Employee Directory</h1>
      <EmployeeList employees={employees} onPromote={handlePromote} />
    </div>
  );
};

export default App;
