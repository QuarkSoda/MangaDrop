import { useState } from "react"
import "../styles/Navbar.css"
import Logo from "../assets/Logos/MangaDrop_SVG_Logo.svg"
import {HouseIcon, 
        IdentificationCardIcon, 
        BellIcon, 
        MagnifyingGlassIcon, 
        QuestionIcon, 
        BookmarkSimpleIcon, 
        EnvelopeIcon,
        ListIcon,
        XIcon} from "@phosphor-icons/react"


export default function Navbar() {
    return(
        <>
        <header className="header">
            <nav className="navbar">
                <div className="mangadrop-title-container">
                    <img src={Logo} alt="MangaDrop logo" width={120} height={40} className="mangadrop-logo" />
                    <p>MangaDrop</p>
                </div>

                {/*Burger Button*/}

                <ul className="icon-lists">
                    <li><a href="#"><HouseIcon size={25}/>Home</a></li>
                    <li><a href="#"><MagnifyingGlassIcon size={25}/>Search</a></li>
                    <li><a href="#"><IdentificationCardIcon size={25}/>Profile</a></li>
                    <li><a href="#"><BookmarkSimpleIcon size={25}/>Library</a></li>
                    <li><a href="#"><BellIcon size={25}/>Alerts</a></li>
                    <li><a href="#"><EnvelopeIcon size={25}/>Messages</a></li>
                    <li><a href="#"><QuestionIcon size={25}/>FAQ</a></li>
                </ul>

                <div className="mangadrop-logo-container">
                    <a href="#">
                       
                    </a>
                </div>
            </nav>
        </header>
        </>
    )
}