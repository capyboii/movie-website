import { Link } from "react-router-dom";

function Header() {
    return (
        <header>
            <h1>Movie Website</h1>

            <nav>
                <Link to="/">Trang chủ</Link> |
                <Link to="/about">Giới thiệu</Link>
            </nav>
        </header>
    );
}

export default Header;