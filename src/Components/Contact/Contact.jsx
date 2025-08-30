import React from 'react'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import Mail_icon from '../../assets/mail_icon.svg'
import call_icon from '../../assets/call_icon.svg'
import location_icon from '../../assets/location_icon.svg'

const Contact = () => {
  return (
    <div id='contact' className='contact'>
        <div className="contact-title">
            <h2>Get in touch</h2>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="contact-section">
            <div className="contact-left">
                <h2>Lets talk</h2>
                <p>I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.</p>   
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={Mail_icon} alt="" />
                            <p>Email: haerypun14@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt="" />
                            <p>Phone: 9863426524</p>   
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt="" />
                            <p>Location: Kathmandu, Nepal</p>  
                        </div>

                    </div>
            </div>
            <form action="" className='contact-right'>
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="Your Name" required />
                <label htmlFor="email">Your Email</label>
                <input type="email" id="email" placeholder="Your Email" required />
                <label htmlFor="message">Your Message</label>
                <textarea id="message" placeholder="Your Message" required></textarea>
                <button type="submit" className='contact-submit'>Send Message</button>
            </form>
        </div>

    </div>
  )
}


export default Contact
