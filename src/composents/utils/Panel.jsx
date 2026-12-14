
const Panel = ({children, styleGlow, styleHud, styleHudin, classe, finish = {finie: false, trouve: false}}) => {
    return (
    <div className="glow" style={{...styleGlow, filter: finish.finie && (finish.trouve ? "drop-shadow(0 0 8px rgba(61, 255, 154, 0.5))" : "drop-shadow(0 0 8px rgba(255, 77, 77, 0.8))")}}>
      <div className="hud" style={{...styleHud, background: finish.finie && (finish.trouve ? "#3dff9a" : "rgb(255, 77, 77)")}}>
        <div className={`hud-in ${classe}`} style={styleHudin}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Panel
