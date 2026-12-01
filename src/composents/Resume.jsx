import Panel from "./Panel"

const Resume = ({resume, resumeInfo}) => {
  return (
    resumeInfo && 
      <Panel classe={"resume"} styleHud={{background: "#3dff9a"}} styleHudin={{padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: "14px"}}>
        <h2>Ce que tu as trouvé <span>要約</span></h2>
        <div className="contenu">
          {
            Object.entries(resume).map(([critere, donnee]) => {
              if (critere === "year" || critere === "score") {
                return (
                  <div className="items" key={critere}>
                    <div className="lab">{critere}</div>
                    <div className="items-contenu">
                      {donnee.valeur != null ? 
                        <span className="items-valeur">{donnee.valeur}</span> :
                        <span className="items-valeur-inter">{donnee.min} - {donnee.max}</span>
                      }
                    </div>
                  </div>
                )
              } else if (critere === "source") {
                return (
                  <div className="items" key={critere}>
                    <div className="lab">{critere}</div>
                    <div className="items-contenu">
                      {
                        donnee != null &&
                          <span className="items-valeur">
                            {donnee}
                          </span>
                      }
                    </div>
                  </div>
                )
              } else if (critere === "tags") {
                return (
                  <div className="items" key={critere}>
                    <div className="lab">{critere}</div>
                    <div className="items-contenu">
                      {donnee.map((valeur) => 
                        <span className={`items-valeur ${valeur.cond}`} key={valeur.name}>
                          {valeur.name}
                        </span>
                      )}
                    </div>
                  </div>
                )
              } else {
                return (
                  <div className="items" key={critere}>
                    <div className="lab">{critere}</div>
                    <div className="items-contenu">
                      {donnee.map((valeur) => 
                      <span className="items-valeur" key={valeur}>
                        {valeur}
                      </span>)}
                    </div>
                  </div>
                )
              }
            })
          }
        </div>
      </Panel>
    
  )
}

export default Resume

