import React from "react";
import './Skills.css';
import HeartEmoji from '../../img/heartemoji.png';
import Glasses from '../../img/glasses.png';
import Humble from '../../img/humble.png';
import Cards from "../Cards/Cards";
import Resume from './Rajdip_cv.pdf';
import { themeContext } from "../../Context";
import { useContext } from "react";
import { motion } from "framer-motion";
const Services =()=>{
     const transition ={ duration:1, type: 'spring'} //for animation create object animation type is spring.
    const theme= useContext(themeContext)
    const darkMode= theme.state.darkMode;
    return(
<div className="services" id="Skills">
    <div className="left-services">
        <span style={{color: darkMode? 'white': ''}}>My Skills</span>
        <span>
        I have Good knowledge of Frontend with framework
        <br/> 
        and Backend Technologies.
        <br/>
        Strong command in Java and Object Oriented Programming.
        </span>
        {/*Resume add */}
        <a href={Resume} download>
            <button className="button s-button">Download CV</button>
        </a>
        <div className="blur s-blur1" style={{background:"#0db1b181"}}></div>
    </div>
    <div className="right-services">

        {/*first card */}
        <motion.div // use animation in cards
                whileInView={{left:'14rem'}}
                initial={{left:'25rem'}}
                transition={transition}
        style={{left: '14rem'}}>
            <Cards 
            emoji={Glasses}
            heading={"Frontend Developer"}
            detail={"Html, Css, JavaScript, React.js"}
            /> 
        </motion.div>

         {/*Second card */}
         <motion.div 
                whileInView={{left:'-4rem'}}
                initial={{top:'12rem', left:'-8rem'}}
                transition={transition}
         style={{top: "12rem", left:"-4rem"}}>
        <Cards
        emoji={HeartEmoji}
        heading={"Backend Developer"}
        detail={"Node.Js, Express.js, MongoDB"}
        />
         </motion.div>

         {/*Third card */}
         <motion.div 
                whileInView={{left:'12rem'}}
                initial={{top:'19rem', left:'16rem'}}
                transition={transition}
         style={{top: "19rem", left:"12rem"}}>
            <Cards
            emoji={Humble}
           heading={'Programming Language'}
           detail={"Java, JavaScript"}
            />
         </motion.div>

         <div className="blur s-blur2" style={{background:"var(--purple)"}}></div>
    </div>
</div>
    )
}
export default Services