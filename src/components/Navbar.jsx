
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg cbtl-navbar">
      <div className="container">
        <Link className="navbar-brand cbtl-brand" to="/">
          THE COFFEE BEAN
          <span>& TEA LEAF</span>
        </Link>

        <div className="navbar-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/about">Our Story</NavLink>
          <NavLink to="/locations">Locations</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
