import { useState } from "react"
import { weight, pickWeighted } from "../../utils/liste.js"
import { animeListe } from "../../utils/liste.js"
import Panel from "../utils/Panel.jsx"

const Reponse = ({finish, anime, setFinish, setAnime, setLigne, setResume, nbGuess, setI1, setI2, setI3, setIndice, setResumeI}) => {

    const [image, setImg] = useState('')

    const nextGuess = () => {
        setFinish({finie: false, trouve: false})
        setAnime(pickWeighted(animeListe, (a) => weight(a.score, 4)))
        setLigne([])
        setImg('')
        setI1('')
        setI2('')
        setI3('')
        setIndice(false)
        setResumeI(false)
        setResume({
            year: {
                valeur:null,
                min: 1980,
                max: 2027
            },
            genres: [],
            tags: [],
            studios: [],
            source: null,
            score: {
                valeur:null,
                min: 0,
                max: 10
            }
        })
    }

    const getImage = async () => {
        const response = await fetch(`https://api.tenrai.org/v1/anime/${anime.id}/pictures`)
        const {data, error} = await response.json()
        if (error) console.error(error)
        if (data) setImg(data[0].jpg.image_url)
    }
    
    finish.finie && getImage()
    
    return (
        finish.finie &&
            <Panel classe={"reponse"} finish={finish} styleHudin={{padding: "24px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "stretch"}}>
                <img src={image} alt="image de cover"/>
                <div className="reponse-info">
                    <div className="titre">
                        <div className="target mono">
                            目標確認 // TARGET CONFIRMED
                        </div>
                        <h2 className="mincho">{anime.titles}</h2>
                        <p>Trouvé en <span>{nbGuess} tentatives</span> sur 20</p>
                    </div>
                    <div>
                        <button onClick={() => {nextGuess()}} className="btn-shine">PROCHAIN ANIME
                            <svg data-dc-tpl="98" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path data-dc-tpl="99" d="M5 12h14"></path><path data-dc-tpl="100" d="M13 6l6 6-6 6"></path></svg>
                        </button>
                    </div>
                </div>
            </Panel>
        
    )
}

export default Reponse
