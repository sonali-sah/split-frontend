import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  const [amount, setAmount] = useState("");
  const [peopleCount, setPeopleCount] = useState(3); // total people in split
  const [myShare, setMyShare] = useState(null);

  const handleSplit = () => {
    const total = parseFloat(amount);
    if (!total || total <= 0) {
      alert("Enter a valid amount");
      return;
    }

    const share = (total / peopleCount).toFixed(2); // equal share
    setMyShare(share);
    setAmount("");
  };

  return (
    <div className="dashboard">
      <h2>Welcome, {user?.name || user?.email || "Guest"}</h2>
      <button onClick={logout}>Logout</button>

      <div className="expense-box"> 
        <h3>Split Expense</h3>
        <input
          type="number"
          placeholder="Enter total amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="number"
          placeholder="Total people"
          value={peopleCount}
          onChange={(e) => setPeopleCount(e.target.value)}
        />
        <button onClick={handleSplit}>Calculate My Share</button>
      </div>

      {myShare && (
        <div className="results">
          <h4>Your share:</h4>
          <p>₹{myShare}</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
