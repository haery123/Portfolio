import React, { useState } from 'react'
import './Navbar.css'
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Navbar = () => {
  const[menu, setMenu] = useState("home");

  return (
    <div className='navbar'>
        <img src="" alt="" />
        <ul className="nav-menu">
          <li><AnchorLink className='anchor-link' offset={50} href='#home' onClick={()=>setMenu("home")}><p>{menu==="home"}</p>Home</AnchorLink></li>
          <li><AnchorLink className='anchor-link' offset={50} href='#about' onClick={()=>setMenu("about")}><p>{menu==="about"}</p>About Me</AnchorLink></li>
          <li><AnchorLink className='anchor-link' offset={50} href='#services' onClick={()=>setMenu("services")}><p>{menu==="services"}</p>Services</AnchorLink></li>
          <li><AnchorLink className='anchor-link' offset={50} href='#portfolio' onClick={()=>setMenu("portfolio")}><p>{menu==="portfolio"}</p>Portfolio</AnchorLink></li>
          <li><AnchorLink className='anchor-link' offset={50} href='#contact' onClick={()=>setMenu("contact")}><p>{menu==="contact"}</p>Contact</AnchorLink></li>
          <AnchorLink className="back-to-top" href="#home" offset={50}><span style={{fontSize: "2rem", cursor: "pointer"}}>&uarr;</span></AnchorLink>
    </ul>
      
    </div>
  )
}

export default Navbar
