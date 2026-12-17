import {useState} from 'react'
import {Link} from 'react-router-dom';


const ExpenseDetail = ({items, setItems}) => {
 
   const [name, setName] = useState('')
   const [qty, setQty ]= useState('')
   const [price, setPrice] = useState('')


    const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0)
    const discount = 23.5
    const tax = 36.42
    const total = subtotal - discount + tax

  const handleAdd =() => {
    if (!name || !qty || !price) return 

    const newItem = {
      id: Date.now(),
      name: name, 
      qty: Number (qty),
      price: Number(price),
    }

    setItems([...items, newItem])
    setName('')
    setQty('')
    setPrice('')
  }


  const handleDelete = (id) =>{
    setItems(items.filter ((item) => item.id !== id))
  }
  return (
   
    <div className="detail">
      <header className="detail-header">
        <Link to="/finances">← Back</Link>
        <h1>Expense</h1>
      </header>

      <div className='add-form'>
        <input 
          placeholder='Item name'
          value={name}
          onChange={(e) => setName (e.target.value)}
        />

        <input
          type='number'
          placeholder= 'Quantity'
          value ={qty}
          onChange={(e) => setQty(e.target.value)}
        />

        <input 
        placeholder='price'
        type='number'
        value={price}
        onChange={(e) => setPrice (e.target.value)}
        />

        <button onClick={handleAdd}>ADD ITEMS </button>
      </div>
      
      <div className="detail-list">
        
        {items.map((item) => (
          <div className="detail-row" key={item.id}>
            <span>{item.name}</span>
            <span>{item.qty} x ${item.price}</span>
            <strong>${(item.qty * item.price). toFixed(2)}</strong>
            <button className='delete-btn' onClick={()=> handleDelete(item.id)}> x </button>
          </div>
          
        ))}
      </div>
      <div className="summary">
          <div className="summary-row subtotal">
            <span>Subtotal</span>

            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <div className="summary-row">
            <span>Discount</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </div>
    </div>
  )
}


  

export default ExpenseDetail