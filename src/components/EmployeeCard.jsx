// EmployeeCard.jsx
import React, { Component } from "react";

class EmployeeCard extends Component {
  render() {
    const { name, designation, department, isActive, onPromote } = this.props;

    return (
      <div className="border rounded-xl p-4 shadow-md w-64 text-center bg-gray-50">
        <h2 className="text-lg font-bold mb-1">{name}</h2>
        <p className="mb-1">
          <span className="font-semibold">Designation:</span> {designation}
        </p>
        <p className="mb-1">
          <span className="font-semibold">Department:</span> {department}
        </p>
        {/* Conditional Rendering */}
        {isActive ? (
          <p className="text-green-600 font-medium mb-3">Active ✅</p>
        ) : (
          <p className="text-red-600 font-bold mb-3">Not Available ❌</p>
        )}

        {/* Callback Prop */}
        <button
          onClick={onPromote}
          className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Promote
        </button>
      </div>
    );
  }
}

export default EmployeeCard;
