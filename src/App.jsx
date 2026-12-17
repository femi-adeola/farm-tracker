import Sales from './pages/Sales'
import {Routes, Route} from 'react-router-dom'
import {useState, useEffect } from 'react'
import Home from './pages/Home'
import Finances from './pages/Finances'
import ExpenseDetail from './pages/ExpenseDetail'
import BottomNav from "./components/BottomNav"
import './App.css'

const startItems = [
    {id: 1, name: 'Raatite feed', qty: 2, price:36.88 },
    {id: 2, name: 'Layer feed', qty: 6, price:27.99},
    {id: 3, name: 'grower feed', qty:4, price: 27.99},
    {id: 4, name: 'dog food', qty: 1, price: 62.99},
]

const startSales = [
     { id:1, name:'Egg Sales', qty: 10, price: 3.2 },
     { id:2, name: 'Chicken sale', qty:2, price: 25},
]
    
 
const App = () => {
  const [items, setItems] = useState ( () => {
    const saved = localStorage.getItem('items')
    return saved ? JSON.parse(saved) : startItems
  })

 const[sales, setSales] = useState ( () => {
    const saved = localStorage.getItem('sales')
    return saved ? JSON.parse(saved) : startSales
 })

 useEffect (() =>{
  localStorage.setItem('items', JSON.stringify(items))
 }, [items])

 useEffect (()=>{
  localStorage.setItem('sales', JSON.stringify (sales))
 }, [sales])
  return (

    <>
   <Routes>
    <Route path= "/" element ={<Home />}/>
    <Route path= "/finances" element = {<Finances items= {items} sales={sales} />}/>
    <Route path= "/expenses" element ={<ExpenseDetail items={items} setItems={setItems} />}/>
    <Route path="/sales" element={ <Sales sales ={sales} setSales={setSales} /> }/>
   </Routes>

   <BottomNav/>
   </>
  )
}

export default App