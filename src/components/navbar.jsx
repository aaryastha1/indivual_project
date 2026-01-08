import useAuth from "../hooks/useAuth";
import { Link } from "react-router-dom";


const Navbar = () => {
const { logout } = useAuth();


return (
<nav>
{/* <Link to="/dashboard">Dashboard</Link> */}
{/* <Link to="/closet">Closet</Link> */}
{/* <button onClick={logout}>Logout</button> */}
</nav>
);
};


export default Navbar;