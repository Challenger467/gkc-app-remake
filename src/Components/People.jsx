import styles from "../assets/style.module.css"
import { motion } from "motion/react"

const People = () => {
  return (
    <section className="flex flex-col mt-[120px]">
        <div className={`${styles.red__gradient} absolute z-[0] w-[50%] h-[50%]
        left-190 top-630 animate-pulse`}/>

        <div className={`my-[70px] self-start`}>
            <h1 className={`${styles.headingBig} md:text-[70px] text-[35px]`}>What are People <br/> Saying about us</h1>
        </div>
        <div className="flex md:flex-row flex-col items-center
        justify-center self-center">
            <motion.div initial={{y:300}} transition={{duration:0.3}} whileInView={{y:0}} whileHover={{backgroundColor:"rgba(229, 229, 229, 0.8)"}} className={`${styles.btnTransparent} mb-[30px] rounded-[20px] shadow-xl md:w-[425px] min-w-[100px] min-h-[50px] md:h-[270px] p-[20px]
            flex flex-col items-start justify-center mr-[20px]`}>
                <p className={`text-[20px] leading-6`}>With our skilled instructors and creative students,
                    your kid will have the safest enviroment.</p>
                <h4 className="md:text-[36px] text-[30px] mt-[10px]">Dr. Mohamed Kohail</h4>
                <h5 className={`${styles.paragraph} text-[32px]`}>Founder</h5>
            </motion.div>
            <motion.div initial={{y:300}} transition={{duration:0.5}} whileInView={{y:0}} whileHover={{backgroundColor:"rgba(229, 229, 229, 0.8)"}} className={`${styles.btnTransparent} mb-[30px] rounded-[20px] shadow-xl md:w-[425px] min-w-[100px] min-h-[50px] md:h-[270px] p-[20px]
            flex flex-col items-start justify-center mr-[20px]`}>
                <p className={`text-[20px] leading-6`}>With our skilled instructors and creative students,
                    your kid will have the safest enviroment.</p>
                <h4 className="md:text-[36px] text-[30px] mt-[10px]">Dr. Mohamed Kohail</h4>
                <h5 className={`${styles.paragraph} text-[32px]`}>Founder</h5>
            </motion.div>
            <motion.div initial={{y:300}} transition={{duration:0.7}} whileInView={{y:0}} whileHover={{backgroundColor:"rgba(229, 229, 229, 0.8)"}} className={`${styles.btnTransparent} mb-[30px] rounded-[20px] shadow-xl md:w-[425px] min-w-[100px] min-h-[50px] md:h-[270px] p-[20px]
            flex flex-col items-start justify-center mr-[20px]`}>
                <p className={`text-[20px] leading-6`}>With our skilled instructors and creative students,
                    your kid will have the safest enviroment.</p>
                <h4 className="md:text-[36px] text-[30px] mt-[10px]">Dr. Mohamed Kohail</h4>
                <h5 className={`${styles.paragraph} text-[32px]`}>Founder</h5>
            </motion.div>



        </div>
    </section>
  )
}

export default People
