import { Link } from 'react-router-dom';

const Nav = () => {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">

                    <li className="nav-item">
                        <Link className="nav-link active" aria-current="page" to="/"></Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/App">SignUp</Link>  <Link className="nav-link" to="/login">Login</Link>  <Link className="nav-link" to="/home">Home</Link> <Link className="nav-link" to="/logout">Logout</Link>
                    </li>
                </div>
            </nav>
        </div>
    )
}

export default Nav