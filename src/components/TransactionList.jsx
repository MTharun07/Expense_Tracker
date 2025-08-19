import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

const TransactionList = () => {
  const { transactions, deleteTransaction } = useContext(GlobalContext);

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>History</h3>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {transactions.map((t) => (
          <li
            key={t.id}
            style={{
              margin: "10px 0",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              backgroundColor: t.amount < 0 ? "#ffe6e6" : "#e6ffe6",
            }}
          >
            {t.text} <span>₹{t.amount}</span>
            <button
              onClick={() => deleteTransaction(t.id)}
              style={{
                marginLeft: "10px",
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 8px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
