import { useState, createContext, useEffect} from "react";

export const StyleContext = createContext()

export const StyleProvider = ({children}) => {

    const [styleCSS, setCSS] = useState(false)

    return (
        <StyleContext.Provider value={{styleCSS, setCSS}}>
            {children}
        </StyleContext.Provider>
    )
}