import React from "react";
import './video.css';
export default function showVideo(){
    const Siva= 'https://www.youtube.com/embed/uAhQUzV5bck?autoplay=1';
    const cricket = 'https://www.youtube.com/embed/IrnOI55kRx8?autoplay=1';
    const tilak = 'https://www.youtube.com/embed/SvamqQb-SW0?si=AoCiSY5eBJ8MQTkE';   
    return(
        // <div className="bottom-4 right-4 w-[50px] h-[50px] shadow-lg">
        <div className="video-position">
            <iframe 
            src={Siva}
            // src="https://www.youtube.com/watch?v=ovGHe2G58Bz"
            // biw_IX0s0_E thirupathi malai valum

            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture">
            </iframe>
        </div>
    );
};