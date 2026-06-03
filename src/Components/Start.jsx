import styles from "../assets/style.module.css"

const Start = () => {
  return (
    <section className="mt-[100px] mb-[100px] flex justify-center items-center">
        <div className={`w-[1000px] h-[320px] ${styles.transparent} shadow-xl rounded-[20px] flex flex-row items-center justify-between p-[60px]`}>
          <div>
          <h1 className="text-[70px] leading-19">Start Your Journey Now</h1>
          </div>

            <div className="flex flex-col justify-center w-[50%]">
                <p className={`${styles.paragraph} mt-[20px]`}>With our skilled instructors and creative students,
                    your kid will have the safest enviroment for learning and online education</p>
                <button className={`${styles.btnRed} rounded-[8px] w-[256px] h-[78px] text-white text-[36px]
                mt-[35px] mb-0`}>
                Sign Up
                </button>
            </div>

        </div>
    </section>
  )
}

export default Start
