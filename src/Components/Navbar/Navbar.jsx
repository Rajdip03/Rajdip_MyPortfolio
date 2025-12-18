import React from "react";
import './Navbar.css'
import Toggle from "../Toggle/Toggle";
import { Link } from 'react-scroll'; //for scrolling we have (yarn add react-scroll in terminal) then import this
const Navbar = ()=> {
    return (
        <div className="n-wrapper">
            <div className="n-left">
                <div className="n-name">Rajdip</div>
                <Toggle/>
            </div>
            <div className="n-right">
                <div className="n-list">
                    <ul>
                        <Link spy={true} to='Navbar' smooth={true}>
                        <li>Home</li>
                        </Link>
                        <Link spy={true} to='Skills' smooth={true}>
                        <li>Skills</li>
                        </Link>
                        <Link spy={true} to='Experience' smooth={true}>
                        <li>Experience</li>
                        </Link>
                        <Link spy={true} to='Projects' smooth={true}>
                        <li>Projects</li>
                        </Link>
                    </ul>
                </div>
                <button className="button n-button">
                    Contact
                </button>
            </div>
        </div>
    )
}

export default Navbar