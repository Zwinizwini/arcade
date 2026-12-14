import { motion } from "framer-motion"

const PageTransition = () => {
  return (
    <>
        <motion.div className="porte gauche" initial={{x:"0%"}} animate={{x:"-100%"}} exit={{x:"0%"}} transition={{duration: 1}}>
            <div className="plate">
                HANGAR 07
                <small>格納庫 // SECTEUR A</small>
            </div>
            <div className="num">07-A</div>
        </motion.div>
        <motion.div className="porte droite" initial={{x:"0%"}} animate={{x:"100%"}} exit={{x:"0%"}} transition={{duration: 1}}>
            <div className="plate">
                ANIME ARCADE
                <small>入口 // SECTEUR B</small>
            </div>
            <div className="num">07-B</div>
        </motion.div>
    </>
  )
}

export default PageTransition
