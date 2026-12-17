

const BreakdownCard = ({name, expense, revenue}) => {
  return (
    <div className="chicken-box">
        <div className="chicken"> {name} </div>
        <div className="expense-revenue">
            <div>
                <p>Expenses</p>
                <h3> {expense} </h3>
            </div>
            <div>
                <p> Revenue</p>
                <h3> {revenue}</h3>
            </div>
        </div>
    </div>
  )
}

export default BreakdownCard