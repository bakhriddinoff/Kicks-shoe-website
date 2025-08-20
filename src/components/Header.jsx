import logo from '../assets/logo.jpg'
import { FaSearch } from "react-icons/fa";
import { FaUser } from "react-icons/fa";

export default function Header() {
    return (
        <header>
            <nav>
                <a href="#">New Drops🔥</a>
                <a href="#">Men</a>
                <a href="#">Women</a>
            </nav>

            <a className='logo' href="/"></a>
            <img src={logo} alt="Kicks" />

            <ul className="header-icons">
                <li className='search-field'>
                    <input type="search" className='search' />
                    <FaSearch />
                </li>
                <li><FaUser /></li>
                <li className='cart'>
                    0
                </li>
            </ul>
        </header>
    )
}