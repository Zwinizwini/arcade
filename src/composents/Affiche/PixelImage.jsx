import { useEffect, useRef, useState } from "react"

const PixelImage = ({image, tentative, isFlou, isInvert}) => {

    const canva = useRef(null)
    const img = useRef(null)
    const [dimensions, setDimensions] = useState({width: 0, height: 0})

    const handleLoad = (e) => {
        const { naturalWidth, naturalHeight} = e.target
        setDimensions({width: naturalWidth, height: naturalHeight})
    }

    const pixelisation = (image) => {
        if (dimensions.width > 0) {
            canva.current.width = dimensions.width
            canva.current.height = dimensions.height

            const bloc = Math.max(1, Math.round(tentative * 3))
            const widthReduite = Math.ceil(image.naturalWidth / bloc)
            const heightReduite = Math.ceil(image.naturalHeight / bloc)

            const ctx = canva.current.getContext('2d')
            ctx.drawImage(image, 0, 0, widthReduite, heightReduite)
            ctx.imageSmoothingEnabled = false
            ctx.drawImage(canva.current, 0, 0, widthReduite, heightReduite, 0, 0, canva.current.width, canva.current.height)
        }
    }

    useEffect(() => {
      pixelisation(img.current)  
    }, [dimensions, tentative])

    return (
        <>
            <img ref={img} src={image} alt="" onLoad={(e) => handleLoad(e)} style={{display: "none"}}/>
            <canvas ref={canva} style={{display: isFlou ? 'none' : 'flex', filter: isInvert ? 'invert(1)' : ''}}></canvas>
        </>
    )
}

export default PixelImage
