import {NavLink} from 'react-router-dom';

const BottomNav = () => {
  return (
    <nav className='bottom-nav'>
        <NavLink to= "/"> Home </NavLink>
        <NavLink to= "/Finances"> Finances </NavLink>

    </nav>
  )
}

export default BottomNav