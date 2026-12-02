import Panel from "./Panel"
import { styled } from "@mui/material";
import { Tooltip, tooltipClasses } from "@mui/material";
import { tagList } from "../utils/liste";


const Resume = ({resume, resumeInfo}) => {

  const BootstrapTooltip = styled(({ className, ...props }) => (
      <Tooltip describeChild {...props} arrow classes={{ popper: className }} />
      ))(({ theme }) => ({
      [`& .${tooltipClasses.arrow}`]: {
          color: "#b388ff",
      },
      [`& .${tooltipClasses.tooltip}`]: {
          backgroundColor: "#0b1120",
          borderRadius: 0,
          border: "1px solid #b388ff",
          boxShadow: "0 0 8px rgba(179,136,255,0.55)",
          fontSize: "14px",
          fontFamily: "'Share Tech Mono', monospace",
      },
  }));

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
                const tagSort = donnee.toSorted((a,b) => b.cond.localeCompare(a.cond))
                return (
                  <div className="items" key={critere}>
                    <div className="lab">{critere}</div>
                    <div className="items-contenu">
                      {tagSort.map((valeur) => {
                        const descr = tagList.find((elem) => elem.name === valeur.name)
                        return (<BootstrapTooltip describeChild title={descr.desc} placement="top" key={valeur.name}>
                          <span className={`items-valeur ${valeur.cond}`} key={valeur.name}>
                            {valeur.name}
                          </span>
                        </BootstrapTooltip>)
                      }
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

