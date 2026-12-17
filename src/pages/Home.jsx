import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="home">
      <h1> Farm Tracker </h1>
      <p> Keep track of what you spend on your farm , what you earn, and your profit. </p>
      <Link to ="/finances" className="home-btn"> View Finances </Link>
    </div>
  )
}

export default Home