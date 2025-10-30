import React from "react";
import currencies from "../Utils/currencies";

const CurrencySelector = ({ label, value, onChange }) => {
  return (
    <div className="flex flex-col">
      <span className="text-sm font-medium text-gray-700 mb-1">{label}</span>
      <div className="relative">
        <select
          name="sourceCurrency"
          id="sourceCurrency"
          onChange={onChange}
          value={value}
          className="w-48 p-2.5 bg-white/40 border border-gray-700 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.keys(currencies).map((items) => {
            return (
              <option value={items} key={items} className="py-2">
                {`${currencies[items].flag}   ${items}   ${currencies[items].name}`}
              </option>
            );
          })}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            className="w-4 h-4 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default CurrencySelector;
