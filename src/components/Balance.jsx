import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

const Balance = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

  return (
    <div>
      <h2>Your Balance</h2>
      <h1>₹{total}</h1>
    </div>
  );
};

export default Balance;
