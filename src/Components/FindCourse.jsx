import styles from "../assets/style.module.css"
import english from '../assets/english.png'
import norania from '../assets/norania.png'
import matific from '../assets/matific.png'
import { motion } from "motion/react"

const FindCourse = () => {
  return (
    <section className="flex md:flex-row flex-col md:justify-between justify-start items-start">
        <motion.div initial={{x:-300}} whileInView={{x:0}} className="md:w-[50%]">
            <h1 className={`${styles.headingBig} md:text-[70px] text-[25px]`}>Find the Perfect <br/> Course for your <br/> Kid</h1>
            <p className={`text-[20px] leading-6 text-neutral-600 w-[100%] md:w-[100%] mt-[30px]`}>With such a wide variety of courses for all educational stages,
            all of your kids requirements would be fulfilled and great opportunities for 
            learning new skills are ahead!</p>
            <button className={`${styles.btnBlue} md:inline hidden rounded-[8px] w-[316px] h-[88px] text-white text-[36px] mt-[55px] mb-0`}>
                Browse Courses
            </button>
            <button className={`${styles.btnBlue} md:hidden inline rounded-[8px] w-[226px] h-[68px] text-white text-[26px] mt-[55px] ml-0 mb-0`}>
                Browse Courses
            </button>
        </motion.div>
        <div className="hidden md:block">
            <motion.img initial={{x:300,scale:1}} whileInView={{x:0}} whileHover={{scale:1.3,y:-40}} src={english} alt="c1" className="md:min-w-[280px] md:h-[280px] w-[180px] h-[180px] rounded-[20px] border-2 z-10 shadow-xl md:absolute right-80"/>
            <motion.img initial={{x:300,scale:1}} whileInView={{x:0}} whileHover={{scale:1.3,y:-40}}src={matific} alt="c2" className="min-w-[280px] h-[280px] rounded-[20px] border-2 z-20 shadow-xl md:absolute right-40 top-640 "/>
            <motion.img initial={{x:300,scale:1}} whileInView={{x:0}} whileHover={{scale:1.3,y:-40}} src={norania} alt="c3" className="min-w-[280px] h-[280px] rounded-[20px] border-2 z-30 shadow-xl md:absolute right-100 top-650"/>
        </div>
    </section>
  )
}

export default FindCourse
