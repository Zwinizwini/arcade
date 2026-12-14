
const BarreDeVie = ({tentative}) => {

    return (
        <div className={ tentative < 3 ? "barre-de-vie anime" : "barre-de-vie"} style={{boxShadow: `${tentative > 5 ? '0 0 14px rgba(61, 255, 154, 0.5)' : tentative < 3 ? "0 0 22px rgba(255, 77, 77, 0.8)" : "0 0 14px rgba(255, 178, 61, 0.5)"}`,
        borderColor: `${tentative > 5 ? "#3dff9a" : tentative < 3 ? "#ff4d4d" : "#ff9f1c"}`}}>
            <div className="hp-track">
                <div className="hp" style={{width: `${100-(10-tentative)*10}%`, 
                background: `${tentative > 5 ? "linear-gradient(180deg, #b8ffd6 0%, #3dff9a 48%, #12b96a 52%, #2ad985 100%)" :
                    tentative < 3 ? "linear-gradient(180deg, #ffb3b3 0%, #ff6a6a 48%, #ff6a6a 52%, #ff4d4d 100%)" : "linear-gradient(180deg, #ffe0a0 0%, #ffb23d 48%, #e07b00 52%, #ff9f1c 100%)"}`}}></div>
            </div>
        </div>
    )
}

export default BarreDeVie
