import { Link } from "react-router-dom";

function Header() {
    return (
        <header>
            <h1> 🎬 Movie Website - Web xem phim trực tuyến siêu cấp VIP PRO hay nhất mọi thời đại</h1>

            <nav>
                <Link to="/">Trang chủ</Link> |
                <Link to="/about">Giới thiệu</Link>
            </nav>
        </header>
    );
}

export default Header;