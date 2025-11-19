import { useRef, useEffect, useState } from "react";

const countKey = (prefix) => `${ prefix }-count`

const loadCount = (prefix) => {
    const savedCount = localStorage.getItem(countKey(prefix))
    const initialCount = parseInt(savedCount)
    
    console.log('count loaded from local storage')
    
    return isNaN(initialCount) ? 0 : initialCount
}

const saveCount = (prefix, count) => {
    localStorage.setItem(countKey(prefix), count.toString())
    console.log('count saved to local storage')
}

const deleteCount = (prefix) => {
    localStorage.removeItem(countKey(prefix))
    console.log('count deleted from local storage')
}

export default function Clicker(
    {
        storageKeyPrefix,
        colour = "darkorchid",
        increment = () => {
        }
    }
) {
    const [ count, setCount ] = useState(() => loadCount(storageKeyPrefix))
    
    const incrementCount = () => {
        setCount(c => c + 1)
        increment()
    }
    
    useEffect(() => {
        saveCount(storageKeyPrefix, count)
    }, [ count ])
    
    useEffect(() => {
        return () => {
            deleteCount(storageKeyPrefix)
        }
    }, [])
    
    return (
        <div>
            <p>Click count: { count }</p>
            <button onClick={ incrementCount } style={ { backgroundColor: colour } }>
                Click me!
            </button>
        </div>
    )
}