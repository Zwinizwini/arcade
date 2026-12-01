
const Panel = ({children, styleGlow, styleHud, styleHudin, classe}) => {
    return (
    <div className="glow" style={styleGlow}>
      <div className="hud" style={styleHud}>
        <div className={`hud-in ${classe}`} style={styleHudin}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Panel
