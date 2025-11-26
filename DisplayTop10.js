import React, { useState } from 'react';
import axios from 'axios';

const DisplayTop10 = () => {
  const [unitsSold, setUnitsSold] = useState('');
  const [season, setSeason] = useState('');
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');

  const handleFetch = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(`http://localhost:3000/top10?unitsSold=${unitsSold}&season=${season}`);
      setProducts(response.data);
      setMessage('');
    } catch (error) {
      setMessage('Error fetching data: ' + error.message);
      setProducts([]);
    }
  };

  return (
    <div>
      <h2>Top 10 Products by Units Sold</h2>
      <form onSubmit={handleFetch}>
        <label>
          Units Sold Greater Than:
          <input
            type="number"
            value={unitsSold}
            onChange={(e) => setUnitsSold(e.target.value)}
            required
          />
        </label>
        <label>
          Season:
          <input
            type="text"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            required
          />
        </label>
        <button type="submit">Fetch</button>
      </form>
      {message && <p>{message}</p>}
      {products.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Product Category</th>
              <th>Product Name</th>
              <th>Units Sold</th>
              <th>Returns</th>
              <th>Revenue</th>
              <th>Customer Rating</th>
              <th>Stock Level</th>
              <th>Season</th>
              <th>Trend Score</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={index}>
                <td>{product.productCategory}</td>
                <td>{product.productName}</td>
                <td>{product.unitsSold}</td>
                <td>{product.returns}</td>
                <td>{product.revenue}</td>
                <td>{product.customerRating}</td>
                <td>{product.stockLevel}</td>
                <td>{product.season}</td>
                <td>{product.trendScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DisplayTop10;
