import { useEffect, useState } from "react"
import InputGuess from "../composents/InputGuess"
import { animeListe } from "../utils/liste"
import Table from "../composents/Table"
import Reponse from "../composents/Reponse"
import Resume from "../composents/Resume"
import "../styles/Guessr.css"
import HeadGuessr from "../composents/HeadGuessr"
import Indice from "../composents/Indice"
import PageTransition from "../composents/PageTransition"
import { motion } from "framer-motion"

export const weight = (score, { floor = 4, k = 1, min = 0.1, fallback = 7 } = {}) => {
    const s = Number.isFinite(Number(score)) ? Number(score) : fallback;
    return Math.max(Math.pow(s - floor, k), min);
};

export function pickWeighted(items, getWeight) {
    const weights = items.map(getWeight);
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;

    for (let i = 0; i < items.length; i++) {
        r -= weights[i];
        if (r <= 0) return items[i];
    }
    return items[items.length - 1];
}

const Guessr = () => {

    const [input, setInput] = useState(null)
    const [anime, setAnime] = useState({})
    const [finish, setFinish] = useState(false)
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
        console.log(anime)
    }, [anime])

    useEffect(() => {
        ligne.length === 20 && setFinish(true)
    }, [ligne])

    useEffect(() => {
        console.log(resume)
    }, [resume])


    return (
        <div className="aniguessr">
            <PageTransition/>
            <div className="fond"></div>
            <div className="crt"></div>
            <motion.div className="quiz" initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{duration: 1.2}}>
                <HeadGuessr nbGuess={ligne.length}/>
                <Reponse finish={finish} nbGuess={ligne.length} anime={anime} setFinish={setFinish} setAnime={setAnime} setLigne={setLigne} setResume={setResume} setI1={setI1} setI2={setI2} setI3={setI3}/>
                <InputGuess setInput={setInput} finish={finish} setIndice={setIndice} setResume={setRI} input={animeListe.find((anime) => anime.id === input)} dejaMis={dejaMis}/>
                <Indice indice={indice} tentative={ligne.length} animeId={anime.id} indice1={indice1} indice2={indice2} indice3={indice3} setI1={setI1} setI2={setI2} setI3={setI3}/>
                <Resume resume={resume} resumeInfo={resumeInfo}/>
                <Table anime={anime} input={animeListe.find((anime) => anime.id === input)} setFinish={setFinish} ligne={ligne} setLigne={setLigne} resume={resume} setResume={setResume} setDM={setDM}/>
            </motion.div>
        </div>
    )
}

export default Guessr
