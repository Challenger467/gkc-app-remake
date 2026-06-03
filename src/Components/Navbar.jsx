import { motion } from "motion/react"

import styles from '../assets/style.module.css'
import logo from "../assets/logo.png"
import { IoMdSettings } from "react-icons/io";

const Navbar = () => {
   const navItems = [
    "Home",
    "Dashboard",
    "Courses",
    "Contact us"
  ]
  return (
    <nav className={`fixed w-[90%] h-[50px] mt-3 rounded-[8px] shadow-lg flex flex-row items-center mx-auto z-50 justify-between ${styles.transparent}`}>

        <div className="flex items-center h-[100%]">
            <img src={logo} alt="gkc logo" className="h-[90px] w-[90px]"/>
        </div>

        <div className="h-[100%]">
          <ul className="flex flex-row justify-center items-center h-[100%]">
            {navItems.map((item, index) =>(
              <li className={`px-4 rounded-[10px] py-[10px] text-[20px] ${styles.navBtn}`} key={index}>
                {item}
              </li>
            ))}
            
          </ul>
        </div>

        <div className="h-[100%] flex flex-row items-center">
          <button className={`${styles.btnRed} rounded-l-[8px] h-[100%] w-[100px] text-[20px] text-white`}>
          
            Log in
            </button>
          <button className={`${styles.btnTransparent} h-[100%] w-[100px] text-[20px] text-black hover:bg-black`}>
          
            Sign up
            </button>


        </div>
    </nav>
)}


export default Navbar
