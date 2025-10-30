import React, { useRef, useState } from "react";
import CurrencySelector from "./CurrencySelector";

const CurrencyConverter = () => {
  const amountInput = useRef();
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const convertHandler = () => {
    setIsLoading(true);
    fetch("http://localhost:3000/api/convert", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountInput.current.value,
        from: fromCurrency,
        to: toCurrency,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setConvertedAmount(data.targetAmount);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setIsLoading(false);
      });
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white/30 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Currency Converter
      </h1>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-full md:w-48">
          <input
            className="w-full p-3 bg-white/40 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 placeholder-gray-500"
            type="number"
            name="amount"
            id="amount"
            ref={amountInput}
            placeholder="Enter Amount"
          />
        </div>
        <div className="flex flex-col md:flex-row items-center gap-4">
          <CurrencySelector
            label="From Currency"
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          />
          <div className="text-2xl text-gray-600">→</div>
          <CurrencySelector
            label="To Currency"
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          />
        </div>
        <button
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={convertHandler}
          disabled={isLoading}
        >
          {isLoading ? "Converting..." : "Convert"}
        </button>
      </div>
      {convertedAmount > 0 && (
        <div className="mt-8 p-5 bg-white/40 rounded-lg text-center">
          <p className="text-lg text-gray-700">
            {amountInput.current?.value} {fromCurrency} ={" "}
            <span className="font-bold text-2xl text-blue-600">
              {convertedAmount.toFixed(2)} {toCurrency}
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;
