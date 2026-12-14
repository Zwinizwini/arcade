import Panel from "../utils/Panel"

const HeadGuessr = ({nbGuess}) => {

    const tentativeMax = Array.from({ length: 20 }, (_, i) => (i))
    

    return (
        <div className="headerGuess">
            <div className="titre">
                <div className="lab">
                    目標：未確認 <span style={{color: "rgb(143, 163, 196)"}}>// TARGET: UNKNOWN</span>
                </div>
                <h1 className="mincho glitch" data-text="ANIME GUESS">
                    ANIME GUESS
                </h1>
                <p>
                    Devine l'anime mystère
                </p>
            </div>
            <Panel styleGlow={{minWidth: "300px"}} styleHudin={{padding: "14px 20px 16px"}} classe={"tentative"}>
                <div className="texte">
                    <span className="lab">試行回数 // Tentatives</span>
                    <span className="compteur mono">
                        {nbGuess}
                        <span>/20</span>
                    </span>
                </div>
                <div className="affichage">
                    {tentativeMax.map(((_,index) => (
                        <div key={index} style={{background: index < nbGuess ? "rgb(179, 136, 255)" : "rgb(26, 35, 56)", 
                            boxShadow: index < nbGuess ? "rgba(179, 136, 255, 0.55) 0px 0px 8px" : "none"
                        }}></div>
                    )))}
                </div>
            </Panel>    
        </div>
    )
}

export default HeadGuessr
