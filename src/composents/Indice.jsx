import { useState } from "react"
import Panel from "./Panel"
import LoaderPuce from './LoaderPuce'

const Indice = ({indice, animeId, tentative,  indice1, indice2, indice3, setI1, setI2, setI3}) => {

    const [perso, setPerso] = useState('')
    const [image, setImage] = useState('')
    const [synopsis, setSyno] = useState('')

    const recupPerso = async () => {
        let favorite = 1000000
        const reponsePerso = await fetch(`https://api.tenrai.org/v1/anime/${animeId}/characters`)
        const {data, error} = await reponsePerso.json()
        if(error) console.error(error)
        if (data) {
            const persoMain = data.filter(perso => perso.role == "Main")
            persoMain.forEach(perso => {
                if (perso.favorites < favorite) {
                    setPerso(perso.character.name)
                    favorite = perso.favorites
                }
            })
            setPerso(prev => prev.split(',').reverse().join(' '))
        }
        
    }

    const recupImage = async () => {
        const reponse = await fetch(`https://api.tenrai.org/v1/anime/${animeId}/pictures`)
        const {data, error} = await reponse.json()
        if (error) console.error(error)
        if (data) {
            const random = Math.floor(Math.random() * data.length)
            setImage(data[random].jpg.image_url)
        }
    }

    const recupSynopsis = async () => {
        const reponse = await fetch(`https://api.tenrai.org/v1/anime/${animeId}`)
        const {data, error} = await reponse.json()
        if (error) console.error(error)
        if (data) {
            setSyno(data.synopsis)
        }
    }

    return (
        indice && 
            <Panel classe={"indice"} styleHudin={{padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: "14px", background: "linear-gradient(180deg, var(--tint), #0b1120)"}}>
                <h2>
                    Indices
                    <span className="mincho">情報</span>
                </h2>
                <div className="liste-indice">
                    <div className="items">
                        <div className="lab">Indice 1</div>
                        {!indice1 ? 
                            <button onClick={() => {
                                    setI1(true)
                                    recupImage()
                                }} 
                                className="reveal"
                                disabled={tentative < 7}
                            >
                                <svg data-dc-tpl="124" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect data-dc-tpl="125" x="5" y="11" width="14" height="10" rx="2"></rect><path data-dc-tpl="126" d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>
                                {tentative < 7 ? `encore ${7 - tentative} tentatives` : 'révéler'}
                            </button>: 
                            <div className="image">
                                {image === '' ?
                                    <LoaderPuce/> :
                                    <img src={image} alt="image de l'anime" />
                                }
                            </div>
                        }
                    </div>
                    <div className="items">
                        <div className="lab">Indice 2</div>
                        {!indice2 ? 
                            <button onClick={() => {
                                setI2(true)
                                recupPerso()
                                }} 
                                className="reveal"
                                disabled={tentative < 10}
                            >
                                <svg data-dc-tpl="124" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect data-dc-tpl="125" x="5" y="11" width="14" height="10" rx="2"></rect><path data-dc-tpl="126" d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>
                                {tentative < 10 ? `encore ${10 - tentative} tentatives` : 'révéler'}
                            </button>: 
                            <div className="texte">
                                {perso === '' ? 
                                    <LoaderPuce /> :
                                    <p>{perso}</p>
                                }
                            </div>
                        }
                    </div>
                    <div className="items">
                        <div className="lab">Indice 3</div>
                        {!indice3 ? 
                            <button onClick={() => {
                                setI3(true)
                                recupSynopsis()
                                }} 
                                className="reveal"
                                disabled={tentative < 13}
                            >
                            <svg data-dc-tpl="124" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect data-dc-tpl="125" x="5" y="11" width="14" height="10" rx="2"></rect><path data-dc-tpl="126" d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>
                            {tentative < 13 ? `encore ${13 - tentative} tentatives` : 'révéler'}
                            </button>: 
                            <div className="texte">
                                {synopsis === '' ? 
                                    <LoaderPuce/> :
                                    <p>{synopsis}</p>
                                }
                            </div>
                        }
                    </div>
                </div>
            </Panel>
    )

}

export default Indice
