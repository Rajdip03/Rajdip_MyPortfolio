import React, { useState } from "react";
import './Navbar.css'
import Toggle from "../Toggle/Toggle";
import { Link } from 'react-scroll'; //for scrolling we have (yarn add react-scroll in terminal) then import this
const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);

    React.useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    return (
        <div className="n-wrapper">
            <div className="n-left">
                <div className="n-name">Rajdip</div>
                <Toggle />
            </div>
            <div className={`n-hamburger ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                <span></span>
                <span></span>
                <span></span>
            </div>
            <div className={`n-right ${menuOpen ? 'active' : ''}`}>
                <div className="n-list">
                    <ul>
                        <Link spy={true} to='Navbar' smooth={true} onClick={closeMenu}>
                            <li>Home</li>
                        </Link>
                        <Link spy={true} to='Skills' smooth={true} onClick={closeMenu}>
                            <li>Skills</li>
                        </Link>
                        <Link spy={true} to='Experience' smooth={true} onClick={closeMenu}>
                            <li>Experience</li>
                        </Link>
                        <Link spy={true} to='Projects' smooth={true} onClick={closeMenu}>
                            <li>Projects</li>
                        </Link>
                    </ul>
                </div>
                <button className="button n-button" onClick={closeMenu}>
                    Contact
                </button>
            </div>
            <div className={`n-overlay${menuOpen ? ' active' : ''}`} onClick={closeMenu}></div>
        </div>
    )
}

export default Navbar