import { useState } from 'react'
import { Link } from 'react-router-dom'

const Sales = ({ sales, setSales }) => {
  const [name, setName] = useState('')
  const [qty, setQty] = useState('')
  const [price, setPrice] = useState('')

  const total = sales.reduce((sum, sale) => sum + sale.qty * sale.price, 0)

  const handleAdd = () => {
    if (!name || !qty || !price) return

    const newSale = {
      id: Date.now(),
      name: name,
      qty: Number(qty),
      price: Number(price),
    }

    setSales([...sales, newSale])
    setName('')
    setQty('')
    setPrice('')
  }

  const handleDelete = (id) => {
    setSales(sales.filter((sale) => sale.id !== id))
  }

  return (
    <div className="detail">
      <header className="detail-header">
        <Link to="/finances">← Back</Link>
        <h1>Revenue</h1>
      </header>

      <div className="add-form">
        <input
          placeholder="Item sold"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button onClick={handleAdd}>Add sale</button>
      </div>

      <div className="detail-list">
        {sales.map((sale) => (
          <div className="detail-row" key={sale.id}>
            <span>{sale.name}</span>
            <span>{sale.qty} x ${sale.price}</span>
            <strong>${(sale.qty * sale.price).toFixed(2)}</strong>
            <button className="delete-btn" onClick={() => handleDelete(sale.id)}>✕</button>
          </div>
        ))}
      </div>

      <div className="summary">
        <div className="summary-row total">
          <span>Total</span>
          <strong>${total.toFixed(2)}</strong>
        </div>
      </div>
    </div>
  )
}

export default Sales