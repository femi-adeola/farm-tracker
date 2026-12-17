import BreakdownCard from "../components/BreakdownCard"
import { Link } from 'react-router-dom'

const Finances = ({items, sales }) => {
  const spent = items.reduce((sum, item ) => sum + item.qty * item.price, 0)
  const earned = sales.reduce ((sum, sale)=> sum + sale.qty * sale.price, 0)
  const profit = earned - spent 
  const breakdowns = [
    {id: 1, name: 'Chicken', expense: '$24.52', revenue: '$84.00'},
    {id: 2, name: 'Ostrich', expense: '$243.92', revenue: '$0.00'},
    {id: 3, name: 'Goat', expense: '$50.00', revenue: '$120.00'}
  ]
  return (
    <div className= "finances">

      <header className= "finances-header">
        <h1>Finances</h1>
      </header>

    <section className= "invoice-section"> 
      
      
      <Link to ="/expenses" className="card">
        <h3> Expenses </h3>
        <p>  {items.length} invoices </p>
      </Link>

      <Link to ="/sales" className ="card">
        <h3> Revenue</h3>
        <p> {sales.length } invoices</p>
      </Link>
    </section>

    <section className= "overview-section">

    <h3>Overview</h3>
    <div className ="overview-box">
      <p>Expenses</p>
      <h2>${spent.toFixed(2)}</h2>
    </div>
 
    <div className="overview-box">
      <p> Revenue</p>
      <h2> ${earned.toFixed (2)} </h2>
    </div>

    < div className= "overview-box" >
      <p> Profit</p>
      <h2>  {profit < 0 ? '-' : ''}${Math.abs(profit).toFixed(2)} </h2>
    </div>
    </section>

    <section className="breakdown-section">
      <h3>Breakdowns</h3>

      <div className="chicken-ostrich">
        {breakdowns.map( (item) => (
          <BreakdownCard
          key={item.id}
          name={item.name}
          expense= {item.expense}
          revenue= {item.revenue}
          />
        ))}
       

      </div>
    </section>

    </div>


 
  )
}

export default Finances