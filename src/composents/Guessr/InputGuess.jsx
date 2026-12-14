import { useState } from "react"
import { animeListe } from "../../utils/liste"
import { Autocomplete, TextField, InputAdornment, createFilterOptions } from "@mui/material"
import "../../styles/InputGuess.css"
import Panel from "../utils/Panel"


const InputGuess = ({setInput, finish, setIndice, setResume, input, dejaMis}) => {
    const [animeId, setAI] = useState(null)
    const filterOptions = createFilterOptions({
        limit: 10,
        stringify: (a) => `${a.titles ?? ""} ${a.titlesSyn ?? ""}`,
    })


    const ACCENT = "#b388ff";
    const MONO = "'Share Tech Mono', 'Shippori Mincho B1', monospace";
    const GLOW = "rgba(179,136,255,0.55)";
    const DANGER = "#ff4d4d";

    const mechaField = (invalid) => ({
    flex: "1 1 320px",
    "& .MuiOutlinedInput-root": {
        height: 56,
        borderRadius: 0,                       // angles droits
        backgroundColor: "#060a12",
        color: "#e8f0ff",
        fontFamily: MONO,
        fontSize: 20,
        letterSpacing: "0.04em",
        boxShadow: `inset 0 0 14px rgba(0,0,0,0.8), 0 0 10px ${invalid ? "rgba(255,77,77,0.55)" : GLOW}`,
        "& fieldset": { borderWidth: 2, borderColor: invalid ? DANGER : ACCENT },
        "&:hover fieldset": { borderColor: invalid ? DANGER : ACCENT },
        "&.Mui-focused fieldset": { borderWidth: 2, borderColor: invalid ? DANGER : ACCENT },
        "&.Mui-focused": { boxShadow: `inset 0 0 14px rgba(0,0,0,0.8), 0 0 18px ${GLOW}` },
    },
    "& .MuiInputBase-input": {caretColor: ACCENT, caretShape: "block"},
    "& .MuiInputBase-input::placeholder": { color: "#55627f", opacity: 1 },
    "& .MuiAutocomplete-endAdornment .MuiSvgIcon-root": { color: ACCENT },
    });

    const mechaPaper = {
    sx: {
        mt: "6px",
        borderRadius: 0,
        backgroundColor: "#0b1120",
        border: `2px solid ${ACCENT}`,
        boxShadow: `0 0 18px ${GLOW}`,
        color: "#e8f0ff",
        fontFamily: MONO,
        "& .MuiAutocomplete-option": { fontFamily: MONO, fontSize: 16 },
        "& .MuiAutocomplete-option.Mui-focused": { backgroundColor: `${ACCENT} !important` },
        "& .MuiAutocomplete-option[aria-selected='true']": { backgroundColor: `${ACCENT} !important` },
        "& .MuiAutocomplete-noOptions": { color: "#8fa3c4", fontFamily: MONO },
    },
    };

    const getAnimeId = (anime) => {
        return anime.id
    }


    return (
        <Panel classe={"inputUser"} styleHudin={{padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: "15px"}} finish={finish}>
            <label htmlFor="inputAnime" id="labelInput" className="lab">入力 // Quel est l'anime mystère ?</label>
            <div className="div-input">
                <form action=""
                    onSubmit={(e) => {
                        e.preventDefault()
                        setInput(animeId)
                        setAI(null)
                    }}
                >
                    <Autocomplete
                        options={animeListe}
                        filterOptions={filterOptions}
                        getOptionLabel={(a) => a.titles}
                        getOptionValue={getAnimeId}
                        value={animeId}
                        slotProps={{ paper: mechaPaper }}
                        sx={mechaField(dejaMis)}
                        onChange={(_event, newID) => {
                            setAI(newID)
                        }}
                        onSubmit={() => {
                            setInput(animeId)
                            setAI(null)
                        }}
                        noOptionsText="Aucun anime trouvé"
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="Entre le nom d'un anime…"
                                error={dejaMis}
                                slotProps={{
                                ...params.slotProps,
                                input: {
                                    ...params.slotProps.input,
                                    startAdornment: (
                                    <>
                                        <InputAdornment position="start" sx={{ color: "#b388ff", fontFamily: MONO, fontSize: 22, mr: 1 }}>
                                        &gt;
                                        </InputAdornment>
                                        {params.slotProps.input.startAdornment}
                                    </>
                                    ),
                                },
                                }}
                            />
                        )}
                        />                   
                    <button type="submit" disabled={finish.finie} className="btn-shine"><span>Deviner</span></button>
                </form>
                <button className="btn-shine alt" onClick={() => setIndice(prev => !prev)}>
                   <span>Indice</span>
                </button>
                <button className="btn-shine alt" onClick={() => setResume(prev => !prev)}>
                    <span>Résumé</span>
                </button>
            </div>
            {
                dejaMis &&
                    <div className="deja-mis animate__animated animate__shakeX">
                        <div className="barre"></div>
                        <div className="warning">
                            <span id="one" className="mono">警告<br/>WARNING</span>
                            <span id="two">Tu as déjà proposé « {input.titles} ». Essaie un autre anime !</span>
                        </div>
                    </div>
            }
            <div className="info">
                <span>
                    <span className="chip" id="correct"></span>
                    一致 Correct
                </span>
                <span>
                    <span className="chip" id="incorrect"></span>
                    不一致 Incorrect
                </span>
                <span>↑ La réponse est plus haute</span>
                <span>↓ La réponse est plus basse</span>
            </div>
        </Panel>
        
    )
}

export default InputGuess
