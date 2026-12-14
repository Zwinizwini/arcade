import { useState } from "react"
import Panel from "../utils/Panel"
import BtnIndice from "./BtnIndice"

const Indice = ({indice, animeId, tentative, indice1, indice2, indice3, setI1, setI2, setI3, finish}) => {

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
            <Panel classe={"indice"} styleHudin={{padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: "14px", background: "linear-gradient(180deg, var(--tint), #0b1120)"}} finish={finish}>
                <h2>
                    Indices
                    <span className="mincho">情報</span>
                </h2>
                <div className="liste-indice">
                    <BtnIndice setIindex={setI1} setIcontent={setImage} fonction={recupImage} tentative={tentative} compteur={7} Icontent={image} Iindex={indice1} image={true} index={"1"}/>
                    <BtnIndice setIindex={setI2} setIcontent={setPerso} fonction={recupPerso} tentative={tentative} compteur={10} Icontent={perso} Iindex={indice2} index={"2"}/>
                    <BtnIndice setIindex={setI3} setIcontent={setSyno} fonction={recupSynopsis} tentative={tentative} compteur={13} Icontent={synopsis} Iindex={indice3} index={"3"}/>
                </div>
            </Panel>
    )

}

export default Indice
