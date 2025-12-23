import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'
import image from '../../Image/5466967.jpg'

const Header = () => {
    return (

        <header>
            <div className="logo"><img src={image} alt="image" /></div>
            <nav>
                <ul>
                    <li><Link to={"/"}>Home</Link></li>
                    <li><Link to={"/about"}>About us</Link></li>
                    <li><Link to={"/portfolio"}>Portfolio</Link></li>
                    <li><Link to={"/news"}>News</Link></li>
                    <li id='contact'><Link to={"/contact"}>Contact us</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header