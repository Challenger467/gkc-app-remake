import { useState, useEffect } from "react"
import { motion } from "motion/react"
import styles from "../assets/style.module.css"

const SKM = () => {
  const [width, setWidth] = useState(window.innerWidth)
  const [isMedium, setIsMedium] = useState(true)

  window.onresize = () => {
    setWidth(window.innerWidth)
  }

  useEffect(() =>{
    if(width < 768){
        setIsMedium(false)
    }else{
        setIsMedium(true)
    }
  },[width])

  return (
    <section className={`md:mt-[120px] mt-[50px] md:mb-[120px] md:px-[50px] mb-[30px] flex flex-col md:flex-row justify-between items-start
    ${isMedium ? styles.laptopImg : ""} ${isMedium ? styles.laptopImgAnimate : ""}`}>
        <div className="self-center m-[30px] inline md:hidden">
            <h1 className={`${styles.headingBig}  md:text-[70px] text-[35px]`}>
                <span className={styles.redG}>Skills</span>,
                <span className={styles.blueG}> Knowledge</span><br/>
                and
                <span className={styles.yellowG}> Morals</span>
            </h1>
            <p className={`${styles.paragraph} pt-[10px]`}>An online platform specialized
                in supporting children and young people on three main axes:
                skill, knowledge, morals</p>
        </div>
        <div className="mr-0 flex flex-col justify-between items-center mx-0 my-[40px]">
            <motion.div initial={{x:-200}} whileInView={{x:0}} whileHover={{backgroundColor:"#f04a259a"}} className={`sm:w-[550px] sm:h-[200px] w-[230px] ${styles.btnTransparentRed} mb-[36px] rounded-[8px] p-[20px] shadow-lg border-neutral-300`}>
                <h1 className="text-[36px]">Skills</h1>
                <p className={styles.paragraph}>We focus on improving kids'
                    skills according to their abilities and personalities by professional specialists</p>
            </motion.div>
            <motion.div initial={{x:-200}} whileInView={{x:0}} whileHover={{backgroundColor:"#286dd59b"}} className={`sm:w-[550px] sm:h-[200px] w-[230px] ${styles.btnTransparentBlue} mb-[36px] rounded-[8px] p-[20px] shadow-lg border-neutral-300`}>
                <h1 className="text-[36px]">Knowledge</h1>
                <p className={styles.paragraph}>We use cutting-edge educational methods
                    to simplify and deliver essential knowledge based for kids.</p>
            </motion.div>
            <motion.div initial={{x:-200}} whileInView={{x:0}} whileHover={{backgroundColor:"#f4a8059e"}} className={`sm:w-[550px] sm:h-[200px] w-[230px] ${styles.btnTransparentYellow} mb-[36px] rounded-[8px] p-[20px] shadow-lg border-neutral-300`}>
                <h1 className="text-[36px]">Morals</h1>
                <p className={styles.paragraph}>The most important part on our message
                    is to teach kids how to be polite and modest with a a sense of commitment</p>
            </motion.div>
        </div>
        <div className="ml-[100px] self-center mt-[230px] hidden md:inline">
            <h1 className={`${styles.headingBig}  md:text-[80px] text-[50px]`}>
                <span className={styles.redG}>Skills</span>,
                <span className={styles.blueG}> Knowledge</span><br/>
                and
                <span className={styles.yellowG}> Morals</span>
            </h1>
            <p className={`${styles.paragraph} pt-[10px]`}>An online platform specialized
                in supporting children and young people on three main axes:
                skill, knowledge, morals</p>
        </div>
    </section>
  )
}

export default SKM
