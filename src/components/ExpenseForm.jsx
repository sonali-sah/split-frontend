import { useState } from "react";

function ExpenseForm() {
  const [amount, setAmount] = useState("");
  const [people, setPeople] = useState("");
  const [result, setResult] = useState([]);

  const handleSplit = () => {
    const names = people.split(",").map((n) => n.trim());
    const share = (amount / names.length).toFixed(2);
    setResult(names.map((n) => ({ name: n, share })));
  };

  return (
    <div className="p-4 border rounded">
      <h2 className="font-bold mb-3">Add Expense</h2>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border w-full mb-3 p-2 rounded"
      />
      <input
        type="text"
        placeholder="People (comma separated)"
        value={people}
        onChange={(e) => setPeople(e.target.value)}
        className="border w-full mb-3 p-2 rounded"
      />
      <button
        onClick={handleSplit}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Split Amount
      </button>

      {result.length > 0 && (
        <div className="mt-4">
          <h3 className="font-bold mb-2">Split Results:</h3>
          <ul>
            {result.map((r, i) => (
              <li key={i}>
                {r.name} owes ₹{r.share}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
export default ExpenseForm;