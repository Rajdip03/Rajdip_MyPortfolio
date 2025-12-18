import React from 'react';
import './Intro.css'
import Github from '../../img/github.png';
import LinkedIn from '../../img/linkedin.png';
import vector1 from '../../img/Vector1.png';
import vector2 from '../../img/Vector2.png';
import crown from '../../img/crown.png';
import thumbup from '../../img/thumbup.png';
import glassesimoji from '../../img/glassesimoji.png';
import Rajdip01 from '../../img/Rajdip 01.png';
import FloatingDiv from '../FloatingDiv/FloatingDiv';
import { motion } from 'framer-motion' //for animation we have to add (yarn add framer motion) then import motion.  
import { themeContext } from '../../Context'; //usecontext and usereduce is a hook that is use for toggle. 
import { useContext } from "react";
const Intro = ()=> {
    const transition ={ duration:2, type: 'spring'} //for animation create object animation type is spring.
     const theme= useContext(themeContext) 
     const darkMode= theme.state.darkMode;
    return (
        <div className="intro">
            <div className="intro-left">
                <div className="intro-name">
                    <span style={{color: darkMode? 'white': ''}}>Hi I Am </span>
                    <span>Rajdip Mondal </span>
                    <span>Full Stack Developer</span>
                </div>
                <button className="button intro-button">Hire me</button>
                <div className="intro-icons">
                    <a href='https://github.com/Rajdip03'target='_main'>
                        <img src={Github} alt="" /> 
                    </a>
                   <a href='https://www.linkedin.com/in/rajdip-mondal-54a877296'target='_main'>
                    <img src={LinkedIn} alt="" />
                   </a>
                </div>
            </div>
            <div className="intro-right">
            <img src={vector1} alt=" " />
            <img src={vector2} alt=" " />
            <img src={Rajdip01} alt=" " />

            <motion.img //use motion in this image for animation
            initial={{left:'-36%'}}
            whileInView={{left:'-24%'}}
            transition={transition}
            src={glassesimoji} alt="" />

                <motion.div // if i use motion in div then also use with closing div .
                initial={{top:'-4%' , left:'74%'}}
                whileInView={{left:'68%'}}
                transition={transition}
                style={{top: '-4%', left: '68%'}}
                className='FloatingDiv'
                >
                    <FloatingDiv image={crown} txt1='Web' txt2='Developer'/>
                </motion.div> 

                <motion.div 
                    initial={{left:'9rem', top:'18rem'}}
                     whileInView={{left:'0rem'}}
                    transition={transition}
                style={{top:'18rem', left:'0rem'}}
                className='FloatingDiv'
                >
                    <FloatingDiv image={thumbup} txt1='Best Unique' txt2='Design' />
                </motion.div>
                {/*Blur div */}
                <div className="blur" style={{background: "rgb(238,210,255)"}}></div>
                <div className="blur" style={{
                    background: '#C1F5FF',
                    height: '11rem',
                    width: '21rem',
                    top: '17rem',
                    left:'-9rem'
                }}>
                </div>
            </div>
        </div>
    )
}
export default Intro