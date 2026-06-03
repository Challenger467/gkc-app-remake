import { useState } from "react"
import twitter from "../assets/twitter.svg" 
import insta from "../assets/instagram.svg" 
import facebook from "../assets/facebook.svg" 
import linkedin from "../assets/linkedin.svg" 
import apple from "../assets/apple.svg" 
import google from "../assets/google.svg" 
import styles from "../assets/style.module.css"
const Footer = () => {
  return (
    <footer className="h-[300px] bg-neutral-900 flex items-center justify-around">
        <div className="flex flex-col justify-center">
            <h4 className="text-[30px] text-white mb-[15px]">Our socials</h4>
            <div className="flex flex-row">
                <img className="w-[40px] h-[40px] mr-[20px] cursor-pointer" src={twitter} alt="social" />
                <img className="w-[40px] h-[40px] mr-[20px] cursor-pointer" src={insta} alt="social" />
                <img className="w-[40px] h-[40px] mr-[20px] cursor-pointer" src={facebook} alt="social" />
                <img className="w-[40px] h-[40px] mr-[20px] cursor-pointer" src={linkedin} alt="social" />
            </div>
            <button className="bg-white rounded-[8px] w-[156px] h-[48px] text-black text-[20px]
            mt-[35px] mb-0 font-semibold cursor-pointer">
            Contact us
            </button>
            
            <button className="bg-white rounded-[8px] w-[226px] h-[48px] flex justify-around items-center text-black text-[20px]
            mt-[35px] mb-0 font-semibold cursor-pointer ">
            <p className="mx-[20px]">Info on the website</p>
            </button>

            
        </div>
        <div className="mt-[50px]">
            <h4 className="text-[28px] text-white mb-[5px] text-center leading-9 ">Made by <br/> Anas AbdAlkhaleq</h4>
            <h4 className="text-[24px] text-white mb-[25px] text-center leading-7 ">a student in GKC</h4>
            <h4 className="text-[16px] text-white mb-[15px] text-center leading-7 ">not official GKC website
             but a redesign idea by<br/> Anas Abdalkhaleq
            </h4>
            
        </div>
        <div>
            <h4 className="text-[30px] text-white mb-[15px]">Get the mobile app</h4>
            <img src={apple} alt="img" className="w-[150px] my-[20px] cursor-pointer"/>
            <img src={google} alt="img" className="w-[150px] my-[20px] cursor-pointer"/>
        </div>

    </footer>
  )
}

export default Footer
