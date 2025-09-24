// src/components/ui/components.jsx
import React from 'react';

// ---------- Button ----------
export const Button = ({ children, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 ${className || ''}`}
    >
      {children}
    </button>
  );
};

// ---------- Card ----------
export const Card = ({ children, className }) => {
  return <div className={`bg-white shadow-md rounded-2xl ${className || ''}`}>{children}</div>;
};

export const CardContent = ({ children, className }) => {
  return <div className={`p-4 ${className || ''}`}>{children}</div>;
};

// ---------- Input ----------
export const Input = ({ className, ...props }) => {
  return (
    <input
      className={`border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className || ''}`}
      {...props}
    />
  );
};
