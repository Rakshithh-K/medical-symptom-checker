import { Link, NavLink } from "react-router-dom";

function Navbar() {

    return (

        <nav>

            <h2>
                <Link to="/" className="navbar-logo">
                    MedCheck AI
                </Link>
            </h2>

            <div>

                <NavLink to="/" end>
                    Homejenfej
                </NavLink>

                <NavLink to="/diseases">
                    Explore Diseases
                </NavLink>

                <NavLink to="/history">
                    History
                </NavLink>

            </div>

        </nav>

    );
}

export default Navbar;