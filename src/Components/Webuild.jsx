import React from 'react';
import { FaGooglePlay } from "react-icons/fa";
import { FaApple } from 'react-icons/fa';

const Webuild = () => {
    return (
        <div className='text-center mt-6'>
           <h1>We Build <br />
          <span className='text-gradient'>Productive</span> Apps</h1> 
        
        <p>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting <br />.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
       {/* button */}
        <div className='flex gap-2 items-center justify-center mt-3 '>
       
        <a 
                    className='border flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition'
                    href="https://play.google.com/store/apps"
                    target="_blank"
                >
                    <FaGooglePlay className='text-xl'/>
                    Google Playstore
                </a>

                {/* App Store */}
                <a 
                    className='border flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition'
                    href="https://www.apple.com/app-store/"
                    target="_blank"
                >
                    <FaApple className='text-xl'/>
                    App Store
                </a>
        </div>
        </div>
    );
};

export default Webuild;

