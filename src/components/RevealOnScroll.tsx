import { useEffect, useRef, type ReactElement } from "react";


export function RevealOnScroll ({children} : React.PropsWithChildren) {

    const ref = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (!ref.current) return
            if (entry.isIntersecting) {
                ref.current.classList.add("visible")
            }
        }, {threshold: 0.2, rootMargin: "0px 0px -50px 0px"})

        if (ref.current) observer.observe(ref.current)

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="reveal">
            {children}
        </div>
    )
}