import React, { useEffect, useCallback, useRef } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

export default function Carousel({ items = [] }) {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
    const autoplay = useRef()

    const scrollNext = useCallback(() => {
        if (!emblaApi) return
        emblaApi.scrollNext()
    }, [emblaApi])

    useEffect(() => {
        autoplay.current = setInterval(() => {
            scrollNext()
        }, 3000)
        return () => clearInterval(autoplay.current)
    }, [scrollNext])

    return (
        <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
                {items.map((url, index) => (
                    <div className="min-w-full flex-shrink-0" key={index}>
                        <img
                            src={url}
                            alt={`Slide ${index + 1}`}
                            className="w-full h-[400px] object-cover"
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}
