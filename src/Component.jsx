import { useState } from "react"

function Component(){

    const [name, setName] = useState("Abbas");
    const [age, setAge] = useState(0);

    const updateName = () => {
        setName("Sonu");
    }

    const updateAge = () => {
        setAge(age + 1);
    }

    const decreseAge = () => [
        setAge(age - 1)
    ]

    return (    <div>
                    <p>Name: {name} </p>
                    <button onClick={updateName}>Set Name</button>

                    <p>Age: {age} </p>
                    <button onClick={updateAge}>Increment</button>
                    <button onClick={decreseAge}>Decrement</button>
                </div>);
}

export default Component