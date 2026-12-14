import '../App.css'
import { Link } from 'react-router-dom';
import PageTransition from '../composents/utils/PageTransition';
import { motion } from 'framer-motion';

function App() {

  const getPornhwa = async (variable = {format:"TV", sort: "SCORE_DESC", isMain: true}) => {
        const query = `
        query($sort: [MediaSort], $format: MediaFormat, $isMain: Boolean, $isAdult: Boolean, $startDateGreater: FuzzyDateInt, $countryOfOrigin: CountryCode, $page: Int)  {
      Page(page: $page) {
          pageInfo {
          hasNextPage
          }
        media(sort: $sort, format: $format, isAdult: $isAdult, startDate_greater: $startDateGreater, countryOfOrigin: $countryOfOrigin) {
          title {
            english
            romaji
          }
          genres
          tags {
            name
            rank
          }
          studios(isMain: $isMain) {
            nodes {
              name
            }
          }
          source
          meanScore
          relations {
            edges {
              relationType
              node {
                format
              }
            } 
          }
          idMal
          startDate {
            year
          }
        }
      }
    }
        `

        const queryTag = `
        query Query {
          MediaTagCollection {
            name
            description
            isAdult
          }
        }
        `
        const url = 'https://graphql.anilist.co',
            options = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    query: queryTag,
                    variables: variable
                })
            };
        
            try {
                const response = await fetch(url, options)
                const {data} = await response.json();
                data.MediaTagCollection.forEach((elem) => {
                  if (!elem.isAdult) {
                    setTL(prev => [...prev, {name: elem.name, desc: elem.description}])
                  }
                })
                setLoader(true)
            } catch (error) {
                console.error(error)
            }

  }


  return (
    <div className='home'>
      <PageTransition />
      <div className="fond"></div>
      <div className="crt"></div>
      <motion.div className='jeux' initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{duration: 1.2}}>
        <div className="liste-jeux">
          <h3 className='lab'>// SYSTÈME EN LIGNE</h3>
          <Link to={'/image-guess'} className='btn-shine'>Affiche</Link>
          <Link to={'/guess'} className='btn-shine'>Aniguessr</Link>
        </div>
        <div className='radar'>
          <svg width={"100%"} height={"100%"} viewBox='0 0 220 220'>
            <circle cx={110} cy={110} r={105.5} fill='rgb(11, 17, 32)' stroke='var(--accent)' strokeWidth={2}/>
            <circle cx={110} cy={110} r={78} fill='none' stroke='var(--accent)' strokeWidth={1} opacity={0.5}/>
            <circle cx={110} cy={110} r={52} fill='none' stroke='var(--accent)' strokeWidth={1} opacity={0.5}/>
            <circle cx={110} cy={110} r={26} fill='none' stroke='var(--accent)' strokeWidth={1} opacity={0.5}/>
            <line x1={110} x2={110} y1={5.5} y2={214.5} stroke='var(--accent)' strokeWidth={1} opacity={0.5}/>
            <line x1={5.5} x2={214.5} y1={110} y2={110} stroke='var(--accent)' strokeWidth={1} opacity={0.5}/>
            <circle cx={150} cy={60} r={5} fill='var(--accent2)' style={{filter: "drop-shadow(0 0 2px var(--accent2))"}} id='cercle1'/>
            <circle cx={50} cy={100} r={3} fill='var(--accent2)' style={{filter: "drop-shadow(0 0 2px var(--accent2))"}}/>
            <circle cx={120} cy={120} r={4} fill='var(--accent2)' style={{filter: "drop-shadow(0 0 2px var(--accent2))"}}/>
          </svg>
          <svg width={"100%"} height={"100%"} viewBox='0 0 220 220' className='spin'>
            <defs>
              <linearGradient id='degradeRadar' x1={1} y1={0} x2={0} y2={0}>
                <stop offset="0%" stopColor='#b388ff' stopOpacity={0.8}/>
                <stop offset="100%" stopColor='#b388ff' stopOpacity={0}/>
              </linearGradient>
            </defs>
            <path d="M110 110 L110 6 A104 104 0 0 1 184 36 Z" fill="url(#degradeRadar)"/>
          </svg>
        </div>
      </motion.div>
    </div>
  )
}

export default App
