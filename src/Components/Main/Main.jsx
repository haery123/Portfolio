import React from 'react'
import './Main.css'
import p_photo from '../../assets/p_photo.jpg'

const Main = () => {
  return (
    <div id="main" className='main'>
        <img src={p_photo} alt="" />
        <h1>I'm<span> Hari Maya Gharti Magar,</span> Frontend developer.</h1>
        <p>I'm a frontend developer from Kathmandu, Nepal. Basically, I am working in my own way for now. I am planning to make a project on game that is based on nepali society. It will help kids and students to know more about Nepali society and Nepali geography.        </p>
        <div className="main-action">
            <div className="main-connect">Connect with Me</div>
            <div className="my-resume">My Resume</div>
        </div>
      
    </div>
  )
}

export default Main
