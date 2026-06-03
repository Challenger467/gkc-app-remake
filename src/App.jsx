import React from 'react'
import styles from './assets/style.module.css'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import SKM from './Components/SKM'
import Stats from './Components/Stats'
import FindCourse from './Components/FindCourse'
import People from './Components/People'
import Start from './Components/Start'
import Footer from './Components/Footer'

const App = () => (
    <div className={`${styles.inderRegular} h-[100%] w-[100%] mx-0`}>
      <div className="mx-[150px] flex flex-col items-center">
        <Navbar/>
        <Hero/>
      </div>
      <SKM/>
      <div className="mx-[150px]">
        <Stats/>
        <FindCourse/>
        <People/>
        <Start/>
      </div>
      <Footer/>
    </div>
)


export default App
