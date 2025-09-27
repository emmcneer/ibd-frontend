import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...');
  const [count, setCount] = useState(0);
  const [ticker, setTicker] = useState('');
  const [stockData, setStockData] = useState(null);
  const [error, setError] = useState(null);
  const API_BASE = "https://ibd-backend-production.up.railway.app";
  
  useEffect(() => {
   fetch(`${API_BASE}/api/message`) 
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => setMessage(`Error: ${err.message}`));
  }, []);

  const fetchStockData = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/stock/${ticker}`);
      const data = await response.json();
      if (data.error) {
        setError(data.error);
        setStockData(null);
      } else {
        setStockData(data);
        setError(null);
      }
    } catch (err) {
      setError(`Error: ${err.message}`);
      setStockData(null);
      }
  };

  return (
    <>
    {/* Logos */}
      <div className = "Logo-container">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      
      {/*Welcome message */}

      <h1>IBD Trading app</h1>
      <p>{message}</p>
      
      {/* Counter button */}

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    
    {/* Ticker search */}

    <div className="stock-search">
    <h2>  Stock </h2>
    <input 
      type = "text"
      value = {ticker}
      onChange = {(e) => setTicker(e.target.value.toUpperCase())}
      placeholder = "Enter stock ticker (e.g., AAPL)"
    />
    <button onClick={fetchStockData}>Get Stock Data</button>
    </div>

  {/* Error message */}
  {error && <p className="error">{error}</p>}

  {/* Stock data */}
  {stockData && (
    <div className="stock-data">
      <h2>{stockData.ticker}</h2>
      <p><strong>Price:</strong> ${stockData.price ?? "N/A"}</p>
    <p><strong>Market Cap:</strong> ${stockData.marketCap ?? "N/A"}</p>
    <p><strong>P/E Ratio:</strong> {stockData.peRatio ?? "N/A"}</p>
    <p><strong>EPS:</strong> {stockData.eps ?? "N/A"}</p>
    <p><strong>Volume:</strong> {stockData.volume?.toLocaleString() ?? "N/A"}</p>


      <h3>5-Day Price History</h3>
      <ul>
        {stockData.history?.map((day, idx) => (
          <li key={idx}>
            {new Date(day.Date).toLocaleDateString() ?? "N/A"}: ${day.Close ?? "N/A"}
            </li>
        ))}
      </ul>
    </div>
    )}
    {/* Docs footer */}
    <p className="read-the-docs">
      Click on the Vite and React logos to learn more
    </p>
    </>
  );
}


export default App;
