import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
       <img 
        src="https://d4l6e04z43qjx.cloudfront.net/img/sports/sports-logo-maker-6.png"
        alt="sports logo"
        width="70"
        height="40"
/>
      </div>

      <ul className="menu">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/services">Services</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navbar;
