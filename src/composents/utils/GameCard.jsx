import { Link } from "react-router-dom"

const GameCard = ({titre, desc, list, lien}) => {
    return (
        <article className="gamecard">
            <div className="texte">
                <h3>{titre}</h3>
                <p>{desc}</p>
                <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
                    {list.map(tag => 
                        <span>{tag}</span>
                    )}
                </div>
                <Link to={`${lien}`} className="btn-violet">JOUER</Link>
            </div>
        </article>
    )
}

export default GameCard
