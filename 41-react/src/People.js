import { useEffect, useState } from "react";

export default function People() {
    const [ people, setPeople ] = useState([
        { id: "p01", name: "Alice", email: 21 },
        { id: "p02", name: "Bob", email: 22 },
        { id: "p03", name: "Carol", email: 23 },
        { id: "p04", name: "Dave", email: 24 },
    ])
    
    const getPeople = async () => {
        console.log("fetching people")
        
        const resp = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5&_order=desc")
        const json = await resp.json()
        console.log("people fetched")
        
        setPeople(json)
    }
    
    // useEffect(() => {
    //     getPeople()
    // }, [])
    
    return <div>
        <h2>People</h2>
        <button onClick={ getPeople }>Refresh</button>
        <ul>
            {
                people.map(({ id, email, name }, i) =>
                    <li key={ id }> { name } ({ email }) </li>
                )
            }
        </ul>
    </div>
}