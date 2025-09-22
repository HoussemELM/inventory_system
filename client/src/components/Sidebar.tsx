import "./Sidebar.scss";
import { Link, NavLink } from 'react-router-dom';
import { BiSolidDashboard, BiTransfer, BiUser } from 'react-icons/bi';
import { FaProductHunt } from 'react-icons/fa';
import { useContext } from "react";
import AuthContext from "../providers/AuthProvider";
const Sidebar = () => {
  const { isAdmin}  = useContext(AuthContext);
  return (
    <aside className='sidebar' >
      <Link to={isAdmin?"/":"/products"} className="logo"><img src="/logo.png" alt="" /><span>Inventory Genius</span></Link>
      <ul>
      {isAdmin &&  <li><NavLink to='/'><BiSolidDashboard/> <span>Dashboard</span></NavLink></li>}
        <li><NavLink to='/products'><FaProductHunt/> <span>Products</span></NavLink></li>
       {isAdmin && <li><NavLink to='/employees'><BiUser/> <span>Employees</span></NavLink></li>}
        <li><NavLink to='/transactions'><BiTransfer/> <span>Transactions</span></NavLink></li>
      </ul>
    </aside >
  )
}

export default Sidebar
