import React from "react";
import './Projects.css';
import {Swiper,SwiperSlide} from 'swiper/react';
import Ecommerce from '../../img/ecommerce.png';
import Hoc from '../../img/hoc.png';
import MusicApp from '../../img/musicapp.png';
import Sidebar from '../../img/sidebar.png';
import 'swiper/css'
import { themeContext } from "../../Context";
import { useContext } from "react";
const Projects =()=>{
        const theme= useContext(themeContext)
        const darkMode= theme.state.darkMode;
    return(
        <div className="Projects" id="Projects">
           { /*Heading section */}
           <span style={{color: darkMode? 'white': ''}}>Recent Projects</span>
           <span>Portfolio</span>
           { /*slider section */}
            <Swiper
                spaceBetween={30}
                slidesPerView={3}
                grabCursor={true}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    481: { slidesPerView: 2 },
                    1025: { slidesPerView: 3 },
                }}
                className="Projects-slider"
            >
                <SwiperSlide>
                    <img src={Sidebar} alt="" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src={Ecommerce} alt="" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src={MusicApp} alt="" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src={Hoc} alt="" />
                </SwiperSlide>
            </Swiper>
        </div>
    )
}
export default Projects