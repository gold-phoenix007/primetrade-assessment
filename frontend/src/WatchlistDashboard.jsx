import React, { useState, useEffect } from 'react';

export default function WatchlistDashboard() {
  const [watchlist, setWatchlist] = useState([]);
  const [symbol, setSymbol] = useState('');
  const [price, setPrice] = useState('');
  const [notes, setNotes] = useState('');
  const token = localStorage.getItem('token'); 

  const fetchWatchlist = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/watchlist', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setWatchlist(data);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    if (token) fetchWatchlist();
  }, [token]);

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/watchlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ asset_symbol: symbol, target_price: parseFloat(price), notes })
      });
      if (response.ok) {
        setSymbol(''); setPrice(''); setNotes('');
        fetchWatchlist();
      }
    } catch (err) {
      console.error("Error adding item:", err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>My Trading Watchlist Tracker</h2>
      
      <form onSubmit={handleAddItem} style={{ marginBottom: '20px' }}>
        <input type="text" placeholder="Ticker Symbol (e.g. BTC)" value={symbol} onChange={e => setSymbol(e.target.value)} required />
        <input type="number" step="any" placeholder="Target Entry Price" value={price} onChange={e => setPrice(e.target.value)} required />
        <input type="text" placeholder="Strategy Notes" value={notes} onChange={e => setNotes(e.target.value)} />
        <button type="submit">Add Ticker</button>
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Asset Symbol</th>
            <th>Target Price</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {watchlist.map(item => (
            <tr key={item.id}>
              <td><strong>{item.asset_symbol}</strong></td>
              <td>${item.target_price}</td>
              <td>{item.notes || 'No context details added'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}