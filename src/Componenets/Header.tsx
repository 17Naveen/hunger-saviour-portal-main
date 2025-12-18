import { MdOutlineRestaurant } from "react-icons/md";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="navbar shadow">
      <div className="container-fluid">
        <Link className="navbar-brand brand-primary-color fw-bold" to="/">
          <MdOutlineRestaurant />
          Hunger Saviour
        </Link>
      </div>
    </nav>
  );
};

export default Header;
