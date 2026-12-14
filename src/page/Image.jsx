import { animeListe } from '../utils/liste.js'
import { weight, pickWeighted } from "../utils/liste"
import { useEffect, useState } from 'react'
import PageTransition from "../composents/utils/PageTransition.jsx"
import { motion } from "framer-motion"
import Panel from '../composents/utils/Panel.jsx'
import '../styles/Affiche.css'
import InputAffiche from '../composents/Affiche/InputAffiche.jsx'
import BarreDeVie from '../composents/Affiche/BarreDeVie.jsx'
import Reponse from '../composents/Affiche/Reponse.jsx'
import PixelImage from '../composents/Affiche/PixelImage.jsx'




const Image = () => {

    const [image, setImage] = useState('')
    const [anime, setAnime] = useState(pickWeighted(animeListe, (a) => weight(a.score, 4)))
    const [isFlou, setIsFlou] = useState(true)
    const [dejaMis, setDM] = useState(null)
    const [ligne, setLigne] = useState([])
    const [isInvert, setIsInvert] = useState(false)
    const [finish, setFinish] = useState({finie: false, trouve: false})
    const [tentative, setTentative] = useState(10)

    const recupImage = async (animeId) => {
        const reponse = await fetch(`https://api.tenrai.org/v1/anime/${animeId}/pictures`)
        const {data, error} = await reponse.json()
        if (error) console.error(error)
        if (data) {
            const random = Math.floor(Math.random() * data.length)
            setImage(data[random].jpg.large_image_url)
        }
    }

    useEffect(() => {
        recupImage(anime.id)
    }, [anime])

    useEffect(() => {
        console.log(anime)
    }, [anime])


    useEffect(() => {
        if (tentative === 0) {
            setFinish({finie: true, trouve: false})
        }
    }, [tentative])

    return (
        <div className='imageGuess'>
            <PageTransition/>
            <div className="fond"/>
            <div className="crt"/>
            <div className="image-quiz">
                <div className="headerGuess">
                    <div className="titre">
                        <div className="lab">
                            目標：未確認 <span style={{color: "rgb(143, 163, 196)"}}>// TARGET: UNKNOWN</span>
                        </div>
                        <h1 className="mincho glitch" data-text="AFFICHE GUESS">
                            AFFICHE GUESS
                        </h1>
                        <p>
                            Devine l'affiche mystère
                        </p>
                    </div>
                </div>

                
                
                <div className="image-jeu">
                    <Panel classe={"image"} styleGlow={{flex: "0 1 400px"}} finish={finish}>
                        <div className="img" style={{borderColor: finish.finie && (finish.trouve ? 'rgb(61, 255, 154)' : "rgb(255, 77, 77)"), boxShadow: finish.finie && (finish.trouve ? "0 0 14px rgba(61, 255, 154, 0.5)" : "0 0 14px rgba(255, 77, 77, 0.8)")}}>
                            {
                                finish.finie ?
                                    <img src={image} alt="cover anime" draggable={false} onContextMenu={(e) => e.preventDefault()}/> :
                                    <>
                                        <img src={image} alt="cover anime" draggable={false} onContextMenu={(e) => e.preventDefault()} style={{filter: `${isFlou ? `blur(${tentative}px)` : ''} ${isInvert ? "invert(1)" : ""}`, display: isFlou ? "flex" : "none"}}/>
                                        <PixelImage image={image} tentative={tentative} isFlou={isFlou} isInvert={isInvert}/>
                                    </>
                                        
                            }
                        </div>
                        {finish.finie && <Reponse setAnime={setAnime} setFinish={setFinish} setLigne={setLigne} setTentative={setTentative}/>}
                        <BarreDeVie tentative={tentative}/>
                    </Panel>

                    <div className="image-input">
                        <InputAffiche dejaMis={dejaMis} setDM={setDM} setLigne={setLigne} ligne={ligne} setTentative={setTentative} anime={anime} setFinish={setFinish} finish={finish}/>
                        {ligne.length > 0 &&
                            <Panel classe={'liste'} finish={finish}>
                                {ligne.map((a, index) => 
                                    <div key={a.title} className={`tag ${a.verif ? 'valid' : 'faux'}`}>
                                        <span>{String(ligne.length - index).padStart(2,'0')}</span>
                                        <span>{a.title}</span>
                                        <span>{a.verif ? "✓" : "✕"}</span>
                                    </div>
                                )}
                            </Panel>
                        }
                    </div>
                </div>
                <div className={"switch"}>
                    <label htmlFor="flou" className='lab'>
                        Flou
                        <div className="switch-div"/>
                        <input type="radio" name="switch" id="flou" defaultChecked onChange={() => setIsFlou(true)}/>
                    </label>
                    <label htmlFor="pixel" className='lab'>
                        Pixel
                        <div className="switch-div"/>
                        <input type="radio" name="switch" id="pixel" onChange={() => setIsFlou(false)}/>
                    </label>
                    <label htmlFor="invert" className='lab'>
                        Invert
                        <div className="switch-div"></div>
                        <input type="checkbox" name="invert" id="invert" onChange={() => setIsInvert(prev => !prev)}/>
                    </label>
                </div>
            </div>
        </div>
    )
}

export default Image
