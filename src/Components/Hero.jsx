import React from 'react'
import book from "../assets/smart.png"
import styles from "../assets/style.module.css"

const Hero = () => (
    <section className="flex md:flex-row flex-col items-center justify-between
    pt-[60px] md:items-end z-10">
        <div>
            <h1 className={`${styles.headingBig} md:text-[70px] text-[35px]`}>Your Kid's <br/>
                <span className={`${styles.redToBlueG}`}> Amazing </span><br/>
                 Future is Here
            </h1>
            <button className={`${styles.btnBlue} md:inline hidden rounded-[8px] w-[276px] h-[88px] text-white text-[36px] mt-[55px] mb-0`}>
                Get Started
            </button>
        </div>
        
        <div>
            <img src={book} alt="book" className="md:w-[800px] md:h-[550px] md:min-w-[600px] min-w-[270px] min-h-[30px]"/>
        </div>
        <button className={`${styles.btnBlue} md:hidden inline rounded-[8px] w-[206px] h-[68px] text-white text-[26px] mt-[55px] mb-0`}>
            Get Started
        </button>
    </section>
)


export default Hero
