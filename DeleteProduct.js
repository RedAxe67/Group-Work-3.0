import React, { useState } from 'react';
import axios from 'axios';

const DeleteProduct = () => {
  const [productName, setProductName] = useState('');
  const [message, setMessage] = useState('');

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/delete', { productName });
      setMessage('Product deleted successfully');
    } catch (error) {
      setMessage('Error deleting product: ' + error.message);
    }
  };

  return (
    <div>
      <h2>Delete Product</h2>
      <form onSubmit={handleDelete}>
        <label>
          Product Name:
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </label>
        <button type="submit">Delete</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default DeleteProduct;
