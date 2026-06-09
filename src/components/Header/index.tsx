import { Link } from 'react-router-dom';
import './header.css'

function Header() {
    return (
        <Link to="/">
            <h1>
                <span className="dev">Dev</span>
                <span className="currency">Currency</span>
            </h1>
        </Link>
    )
}

export default Header;