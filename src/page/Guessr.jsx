import { useEffect, useState } from "react"
import InputGuess from "../composents/Guessr/InputGuess"
import { animeListe, weight, pickWeighted } from "../utils/liste"
import Table from "../composents/Guessr/Table"
import Reponse from "../composents/Guessr/Reponse"
import Resume from "../composents/Guessr/Resume"
import "../styles/Guessr.css"
import HeadGuessr from "../composents/Guessr/HeadGuessr"
import Indice from "../composents/Guessr/Indice"
import PageTransition from "../composents/utils/PageTransition"
import { motion } from "framer-motion"

const Guessr = () => {

    const [input, setInput] = useState(null)
    const [anime, setAnime] = useState({})
    const [finish, setFinish] = useState({finie: false, trouve: false})
    const [ligne, setLigne] = useState([])
    const [resume, setResume] = useState({
        year: {
            valeur: null,
            min: 1980,
            max: 2027
        },
        genres: [],
        tags: [],
        studios: [],
        source: null,
        score: {
            valeur: null,
            min: 0,
            max: 10
        }
    })
    const [indice, setIndice] = useState(false)
    const [resumeInfo, setRI] = useState(false)
    const [dejaMis, setDM] = useState(false)
    const [indice1, setI1] = useState(false)
    const [indice2, setI2] = useState(false)
    const [indice3, setI3] = useState(false)
    

    useEffect(() => {
        setAnime(pickWeighted(animeListe, (a) => weight(a.score, 4)))
    }, [])

    useEffect(() => {
        ligne.length === 20 && setFinish({finie:true, trouve: false})
    }, [ligne])

    useEffect(() => {
        console.log(anime)
    }, [anime])

    return (
        <div className="aniguessr">
            <PageTransition/>
            <div className="fond"></div>
            <div className="crt"></div>
            <motion.div className="quiz" initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{duration: 1.2}}>
                <HeadGuessr nbGuess={ligne.length}/>
                <Reponse finish={finish} nbGuess={ligne.length} anime={anime} setFinish={setFinish} setAnime={setAnime} setLigne={setLigne} setResume={setResume} setI1={setI1} setI2={setI2} setI3={setI3} setIndice={setIndice} setResumeI={setRI}/>
                <InputGuess setInput={setInput} finish={finish} setIndice={setIndice} setResume={setRI} input={animeListe.find((anime) => anime.id === input)} dejaMis={dejaMis}/>
                <Indice indice={indice} tentative={ligne.length} animeId={anime.id} indice1={indice1} indice2={indice2} indice3={indice3} setI1={setI1} setI2={setI2} setI3={setI3} finish={finish}/>
                <Resume resume={resume} resumeInfo={resumeInfo} finish={finish}/>
                <Table anime={anime} input={animeListe.find((anime) => anime.id === input)} setFinish={setFinish} finish={finish} ligne={ligne} setLigne={setLigne} resume={resume} setResume={setResume} setDM={setDM}/>
            </motion.div>
        </div>
    )
}

export default Guessr
