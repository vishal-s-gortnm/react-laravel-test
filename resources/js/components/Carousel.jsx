import React from 'react'
import Slider from "react-slick";
import { arr } from "../assets/imageExport"


const Carousel = () => {
    var settings = {
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 3000,
        autoplaySpeed: 3000,
        adaptiveHeight: true,
        cssEase: "ease-in",
        arrows: true,
    };
    return (
<div className="w-full max-w-screen-xl mx-auto overflow-hidden">
<Slider {...settings}>
                <div>
                <img src={arr[0]} alt="slides" className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover" />                    
                </div>
                <div>
                <img src={arr[1]} alt="slides" className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover" />                    
                </div>
                <div>
                <img src={arr[2]} alt="slides" className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover" />                    
                </div>
                <div>
                <img src={arr[3]} alt="slides" className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover" />                    
                </div>
                <div>
                <img src={arr[4]} alt="slides" className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-cover" />                    
                </div>
            </Slider>
        </div>
    )
}

export default Carousel
