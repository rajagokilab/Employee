// EmployeeList.jsx
import React from "react";
import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({ employees, onPromote }) => {
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {employees.map((emp) => (
        <EmployeeCard
          key={emp.id}
          name={emp.name}
          designation={emp.designation}
          department={emp.department}
          isActive={emp.isActive}
          onPromote={() => onPromote(emp.id)}
        />
      ))}
    </div>
  );
};

export default EmployeeList;
