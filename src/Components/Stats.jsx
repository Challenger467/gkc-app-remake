import styles from "../assets/style.module.css"
import { motion } from "motion/react"
const Stats = () => {
  return (
    <section className="md:pb-[120px] pb-[50px]">
        <div className={`${styles.red__gradient} md:visible invisible absolute animate-pulse duration-[10s] z-[0] w-[30%] h-[30%]
        left-30 top-490`}/>
        <div className={`${styles.yellow__gradient} md:visible invisible absolute z-[0] animate-pulse duration-[20s] w-[30%] h-[30%]
        left-140 top-490`}/>
        <div className={`${styles.blue__gradient} md:visible invisible animate-pulse duration-[15s] absolute z-[0] w-[30%] h-[30%]
        left-260 top-490`}/>
        <h1 className={`${styles.headingBig} md:text-[70px] text-[35px] mb-[10px] md:mb-[70px]`}>Some Stats</h1>
        <div className="flex md:flex-row flex-col justify-center items-center">

        <motion.div initial={{y:300}} transition={{duration:0.3}} whileInView={{y:0}} className="md:border-r-2 md:border-b-0 border-b-2">
            <h1 className="md:text-[48px] text-[35px] md:px-7 px-[7px] py-[30px] md:leading-15 leading-9">
                <span className={styles.redG}>
                    350+  
                </span><br/>
                Courses made for you that you can trust!
            </h1>
        </motion.div>
        <motion.div initial={{y:300}} transition={{duration:0.3}} whileInView={{y:0}} className="md:border-r-2 md:border-b-0 border-b-2">
            <h1 className="md:text-[48px] text-[35px] md:px-7 px-[7px] py-[30px] md:leading-15 leading-9">
                <span className={styles.yellowG}>
                    1954+  
                </span><br/>
                Active users accessing our amazing resources.
            </h1>
        </motion.div>
        <motion.div initial={{y:300}} transition={{duration:0.3}} whileInView={{y:0}} className="md:border-r-2 md:border-b-0 border-b-2">
            <h1 className="md:text-[48px] text-[35px] md:px-7 px-[7px] py-[30px] md:leading-15 leading-9">
                <span className={styles.blueG}>
                    201+  
                </span><br/>
                Teachers and instructors doing their best to help you.
            </h1>
        </motion.div>
        </div>

        <div className="mt-[50px] w-[600px] mx-auto">

        </div>
    </section>
  )
}

export default Stats
