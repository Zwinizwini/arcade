import { useEffect } from "react"
import "../../styles/Table.css"
import 'animate.css';
import Panel from '../utils/Panel'
import { Tooltip, tooltipClasses } from "@mui/material";
import { tagList } from "../../utils/liste";
import { styled } from "@mui/material";

const Table = ({anime, input, setFinish, ligne, setLigne, setResume, setDM, finish}) => {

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

    const verifList = (animeList, inputList) => {
        return inputList.map((genre) => (
            {
                name: genre,
                status: animeList.includes(genre) ? "valid" : "faux"
            }
        ))
    }
    const veirfTag = (inputList, tag1, tag2) => {
        return inputList.map((genre) => (
            {
                name: genre,
                status: tag1.includes(genre) ? "valid" : tag2.includes(genre) ? "secondaire" : "faux"
            }
        ))
    }

    const genreResume = (animeList, list, resume) => {
        return list.reduce(
            (acc, current) => (animeList.includes(current) && !resume.includes(current)) ? acc.concat(current) : acc
            , [...resume]
        )
    }
    const tagResume = (tag1, tag2, list, resume) => {
        const res = resume.map((elem) => elem.name)
        return list.reduce(
            (acc, current) => (tag1.includes(current) && !res.includes(current)) ? acc.concat({name: current, cond: "valid"}) : (tag2.includes(current) && !res.includes(current)) ? acc.concat({name: current, cond: "secondaire"}) : acc
            , [...resume]
        )
    }

    

    const verifReponse = () => {
        setResume(prec => ({
            year: {
                valeur: anime.year === input.year ? input.year : prec.year.valeur,
                min: prec.year.min < input.year && input.year < anime.year ? input.year : prec.year.min,
                max: prec.year.max > input.year && input.year > anime.year ? input.year : prec.year.max
            },
            genres: genreResume(anime.genres, input.genres, prec.genres),
            tags: tagResume(anime.tagsMain, anime.tagSec, input.tagsMain, prec.tags),
            studios: genreResume(anime.studios, input.studios, prec.studios),
            source: anime.source === input.source ? input.source : prec.source,
            score: {
                valeur: anime.score === input.score ? input.score : prec.score.valeur,
                min: prec.score.min < input.score && input.score < anime.score ? input.score : prec.score.min,
                max: prec.score.max > input.score && input.score > anime.score ? input.score : prec.score.max
            }
        }))

        return setLigne(prec => [ 
            {
                input,
                result: {
                    title: anime.id === input.id ? "valid" : "faux",
                    year: anime.year === input.year ? "equal" : anime.year < input.year ? "lower" : "higher",
                    genre: verifList(anime.genres, input.genres),
                    tag: veirfTag(input.tagsMain, anime.tagsMain, anime.tagSec),
                    studio: verifList(anime.studios, input.studios),
                    source: anime.source === input.source ? "valid" : "faux",
                    score: anime.score === input.score ? "equal" : anime.score < input.score ? "lower" : "higher"
                }
            }
            ,...prec
        ])
    }

    useEffect(() => {
        if (input != null) {
            if (!ligne.find((anime) => anime.input.id === input.id)) {
                setDM(false)
                verifReponse()
                anime.id === input.id && setFinish({finie: true, trouve: true})
            } else {
                setDM(true)
            }
        }
    }, [input])

    return (
        ligne.length > 0 &&
            <Panel classe={"tableau"} styleHudin={{padding: "20px 20px 16px"}} finish={finish}>
                <div className="tab-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Anime</th>
                                <th>Year</th>
                                <th>Genre</th>
                                <th>Tag</th>
                                <th>Studio</th>
                                <th>Source</th>
                                <th>Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ligne.map(({input, result}) => (
                                <tr key={input.id}>
                                    <td className={`${result.title} animate__animated animate__bounceInLeft`}>{input.titles}</td>
                                    <td className={`${result.year === "equal" ? "valid" : "faux"} animate__animated animate__bounceInLeft a`}>
                                        {input.year}
                                        <span className="arr">
                                            {
                                                result.year === "lower" ? "↓" : result.year === "higher" && "↑"
                                            }
                                        </span>
                                    </td>
                                    <td className="animate__animated animate__bounceInLeft z">{result.genre.map((g) => (
                                        <span key={g.name} className={`tag ${g.status}`}>{g.name}</span>
                                    ))}</td>
                                    <td className="animate__animated animate__bounceInLeft e">{result.tag.map((g) => {
                                        const descr = tagList.find((elem) => elem.name === g.name)
                                        return (
                                            <BootstrapTooltip describeChild title={descr.desc} placement="top" key={g.name}>
                                                <span className={`tag ${g.status}`}>{g.name}</span>
                                            </BootstrapTooltip>
                                        ) 
                                    })}</td>
                                    <td className="animate__animated animate__bounceInLeft r">{result.studio.map((g) => (
                                        <span key={g.name} className={`tag ${g.status}`}>{g.name}</span>
                                    ))}</td>
                                    <td className={`${result.source} animate__animated animate__bounceInLeft t`}>{input.source}</td>
                                    <td className={`${result.score === "equal" ? "valid" : "faux"} animate__animated animate__bounceInLeft y`}>
                                        {input.score}
                                        <span className="arr">
                                            {
                                                result.score === "lower" ? "↓" : result.score === "higher" && "↑"
                                            }
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Panel>
            
    )
}

export default Table
