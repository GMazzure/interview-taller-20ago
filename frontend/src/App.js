import './App.css';
import React, { useState } from 'react';

function App() {
  const [transactionAmount, setTransactionAmount] = useState('');
  const [transactionDescription, setTransactionDescription] = useState('');

  const handleSubmitForm = async (ev) => {
    ev.preventDefault()
    console.log("Submit")
    console.log(transactionAmount, transactionDescription)
    console.log("fetching...")

    const result = await fetch("http://localhost:5000/transaction",{
      method: "POST",
      body: JSON.stringify({
        amount: transactionAmount,
        description: transactionDescription
      })
    })
    console.log(result)
  }

  return (
    <div className="App">
      <form action="">
        <div>
          <label htmlFor="transactionAmount">Transaction Amount:</label>
          <input type="number" name='transactionAmount' value={transactionAmount} onChange={(ev) => setTransactionAmount(ev.target.value)} />
        </div>

        <div>
          <label htmlFor="transactionDescription">Transaction Description:</label>
          <input type="text" name='transactionDescription' value={transactionDescription} onChange={(ev) => setTransactionDescription(ev.target.value)}  />
        </div>

        <button onClick={handleSubmitForm}></button>

      </form>
    </div>
  );
}

export default App;
