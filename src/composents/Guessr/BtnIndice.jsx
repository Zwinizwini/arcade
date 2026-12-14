import LoaderPuce from "../utils/LoaderPuce"


const BtnIndice = ({setIindex, setIcontent, fonction, tentative, compteur, Icontent, Iindex, image = false, index}) => {
    return (
        <div className="items">
            <div className="lab">Indice {index}</div>
            {!Iindex ? 
                <button onClick={() => {
                        setIcontent('')
                        setIindex(true)
                        fonction()
                    }} 
                    className="reveal"
                    disabled={tentative < compteur}
                >
                    <svg data-dc-tpl="124" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect data-dc-tpl="125" x="5" y="11" width="14" height="10" rx="2"></rect><path data-dc-tpl="126" d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>
                    {tentative < compteur ? `encore ${compteur - tentative} tentatives` : 'révéler'}
                </button>: 
                image ? 
                    <div className="image">
                        {Icontent === '' ?
                            <LoaderPuce/> :
                            <img src={Icontent} alt="image de l'anime" onContextMenu={(e) => e.preventDefault()} draggable={false}/>
                        }
                    </div> :
                    <div className="texte">
                        {Icontent === '' ? 
                            <LoaderPuce/> :
                            <p>{Icontent}</p>
                        }
                    </div>
                
            }
        </div>
    )
}

export default BtnIndice
