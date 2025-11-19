import Clicker from "./Clicker";
import { useMemo, useState } from "react";
import People from "./People";

const randomColour = () => {
    return `hsl(${ Math.random() * 360 }, 100%, 90%)`
}

export default function App({ children, clickerCount = 3 }) {
    const [ clickerVisible, setClickerVisible ] = useState(true)
    const [ count, setCount ] = useState(0)
    
    const colors = useMemo(() =>
            Array.from(
                { length: clickerCount },
                () => randomColour()
            ),
        [clickerCount]
    )
    
    const incrementCount = () => {
        setCount(c => c + 1)
    }
    
    return <>
        <button onClick={ () => setClickerVisible(v => !v) }>
            { clickerVisible ? "Hide clicker" : "Show clicker" }
        </button>
        
        <div> Total count: { count }</div>
        
        { clickerVisible &&
            <>
                { children }
                {
                    Array.from(
                        { length: clickerCount },
                        (_, i) =>
                            <Clicker
                                key={ `clicker${ i }` }
                                increment={ incrementCount }
                                storageKeyPrefix={ `k${ i }` }
                                colour={ colors[ i ] }
                            />
                    )
                }
            </>
        }
        
        <People/>
    </>
}