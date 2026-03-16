import { useState } from "react"

function Navbar() {

    const [name,setName] = useState("Muthu");
    const [displayName, setDisplayName] = useState("");

    function handleChange(e) {
        setName(e.target.value);
    }

    function handleSubmit() {
        setDisplayName(name)
    }

    return(
        <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs hover:bg-neutral-secondary-medium">
            <h1>My React Practice</h1>
            
            <button className="bg-amber-300 px-3 py-1 rounded hover:bg-gray-200">Click me</button>
            <br /><input type="text" value={name} onChange={handleChange} className="border-2 mt-3 p-2"/>
            <button onClick={handleSubmit}  className="ml-3 bg-amber-300 p-2 rounded hover:bg-amber-500">Add me</button>
            <p>You Added {displayName}</p>
        </div>   
    )
}

export default Navbar