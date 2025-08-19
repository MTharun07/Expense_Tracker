import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

const IncomeExpense = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map((t) => t.amount);

  const income = amounts
    .filter((a) => a > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expense = (
    amounts.filter((a) => a < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  return (
    <div style={{ display: "flex", justifyContent: "space-around", margin: "20px" }}>
      <div>
        <h3>Income</h3>
        <p style={{ color: "green" }}>+₹{income}</p>
      </div>
      <div>
        <h3>Expense</h3>
        <p style={{ color: "red" }}>-₹{expense}</p>
      </div>
    </div>
  );
};

export default IncomeExpense;
