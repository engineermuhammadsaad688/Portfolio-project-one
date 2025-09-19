import { useRef, useState } from 'react'
import logo from '../../assets/logo.svg'
import './Navbar.css';
import underline from "../../assets/nav_underline.svg"
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from "../../assets/menu_open.svg"
import menu_close from "../../assets/menu_close.svg"

const Navbar = () => {
    const [menu, setMenu] = useState("home")
    // const [open, setOpen] = useState(false) // mobile menu state
    const menuRef = useRef(); 
    const openMenu =()=>{
        menuRef.current.style.right="0"
    }
        const closeMenu =()=>{
        menuRef.current.style.right="-350px"
    }

    return (
        <div className="navbar">
            <img src={logo} alt="logo" />

            {/* Mobile open button */}
            <img 
              src={menu_open} onClick={openMenu}
              className="nav-mob-open" 
              alt="open menu"
            />

            {/* Menu */}
            <ul ref={menuRef} className={`nav-menu ${open ? "active" : ""}`}>
                {/* Mobile close button */}
                <img
                    src={menu_close}onClick={closeMenu}
                    className="nav-mob-close"
                    alt="close menu"
                />

                <li>
                    <AnchorLink className="anchor-link" offset={50} href="#home">
                        <p onClick={() => setMenu("home")}>Home</p>
                    </AnchorLink>
                    {menu === "home" && <img src={underline} alt="underline" />}
                </li>
                <li>
                    <AnchorLink className="anchor-link" offset={50} href="#about">
                        <p onClick={() => setMenu("about")}>About Me</p>
                    </AnchorLink>
                    {menu === "about" && <img src={underline} alt="underline" />}
                </li>
                <li>
                    <AnchorLink className="anchor-link" offset={50} href="#services">
                        <p onClick={() => setMenu("services")}>Services</p>
                    </AnchorLink>
                    {menu === "services" && <img src={underline} alt="underline" />}
                </li>
                <li>
                    <AnchorLink className="anchor-link" offset={50} href="#work">
                        <p onClick={() => setMenu("work")}>Portfolio</p>
                    </AnchorLink>
                    {menu === "work" && <img src={underline} alt="underline" />}
                </li>
                <li>
                    <AnchorLink className="anchor-link" offset={50} href="#contact">
                        <p onClick={() => setMenu("contact")}>Contact</p>
                    </AnchorLink>
                    {menu === "contact" && <img src={underline} alt="underline" />}
                </li>
            </ul>

            {/* Desktop button */}
            <div className="nav-connect">
                <AnchorLink className="anchor-link" offset={50} href="#contact">
                    Connect With Me
                </AnchorLink>
            </div>
        </div>
    )
}

export default Navbar
