import React, { useState } from 'react';
import './Contact.css';
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { themeContext } from "../../Context";
import { useContext } from "react";
const Contact = () => {
    const theme= useContext(themeContext)
    const darkMode= theme.state.darkMode;

  const form = useRef();

  const [done,setDone]=useState(false) //use useState hook for showing contact successfully
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_4gtja0m', 'template_61a68pk', form.current, {
        publicKey: '82BcE64K54tLD-yCb',
      })
      .then(
        (result) => {
          console.log('SUCCESS!', result.text);
          setDone(true);
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <div className="Contact-form">
        <div className="Contact-left">
            <div className="left-Contact">
                <span style={{color: darkMode? 'white': ''}}>Get in touch</span>
                <span>Contact me</span>
                <div className="blur s-blur1" 
                style={{background:"#0db1b181"}}
                ></div>
            </div>
        </div>

        <div className="Contact-right">
            <form ref={form} onSubmit={sendEmail}>
                <input type="text" name="user_name" className='user' placeholder='Name'/>
                <input type="email" name="user_email" className='user' placeholder='Email'/>
                <textarea name="message" className='user' placeholder='Message'/>
                <input type="Submit" value="send" className='button' style={{width: '8rem', height: '2.8rem', fontSize: '18px'}}/>
                <span>{done && "Thanks for contact me!"}</span>
                <div className="blur c-blur1" style={{background:"var(--purple)"}}></div>
            </form>
        </div>
    </div>
  )
}

export default Contact
