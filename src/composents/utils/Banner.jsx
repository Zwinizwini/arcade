import '../../styles/Banner.css'
import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom'

const Banner = () => {


    return (
        <header className="banner">
            <div className='nav'>
                <div>
                    <Link to={'/'}>
                        <img src={logo} alt="logo" style={{width: "36px", height: "36px"}}/>
                        {/* <svg data-dc-tpl="9" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><polygon data-dc-tpl="10" points="18,2 32,10 32,26 18,34 4,26 4,10" style={{fill: "none", stroke: "var(--accent)", strokeWidth: 2}}></polygon><polygon data-dc-tpl="11" points="18,10 25,14 25,22 18,26 11,22 11,14" style={{fill: "var(--accent"}}></polygon></svg> */}
                        <span className="titre">
                            <span className='latin'>ANIME ARCADE</span>
                            <span className='jap'>アニメアーケード</span>
                        </span>
                    </Link>
                </div>
            </div>
            <div className="barre"></div>
        </header>
    )
}

export default Banner
