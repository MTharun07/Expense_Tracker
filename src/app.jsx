import React from "react";
import Balance from "./components/Balance";
import IncomeExpense from "./components/IncomeExpense";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";
import Chart from "./components/Chart";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Expense Tracker</h1>
      <Balance />
      <IncomeExpense />
      <TransactionList />
      <AddTransaction />
      <Chart />
    </div>
  );
}

export default App;
