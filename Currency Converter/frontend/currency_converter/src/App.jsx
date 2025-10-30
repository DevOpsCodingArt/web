import React from "react";
import CurrencyConverter from "../component/CurrencyConverter";

const App = () => {
  return (
    <div className=" w-full h-screen flex space-y-12 flex-col items-center mt-20">
      <h1 className="text-3xl font-bold">Currency Exchange</h1>
      <CurrencyConverter />
    </div>
  );
};

export default App;
