import { weight, pickWeighted } from "../../utils/liste"
import { animeListe } from "../../utils/liste.js"



const Reponse = ({setLigne, setAnime, setFinish, setTentative}) => {

    const handleClick = () => {
        setLigne([])
        setAnime(pickWeighted(animeListe, (a) => weight(a.score, 4)))
        setFinish({finie: false, trouve: false})
        setTentative(10)
    }

    return (
        <button onClick={() => handleClick()} className="btn-shine alt"><span style={{transform: "skewX(14deg)"}}>Affiche Suivante</span></button>
    )
}

export default Reponse
