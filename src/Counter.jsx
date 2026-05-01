import {useState} from 'react';

function Counter () {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    }

    const decrement = () =>{
        setCount(count - 1);
    }

    const reset = () =>{
        setCount(0);
    }

    return (<div className='manu'>
                <p className='must'>{count}</p>
                <button className='sonu' onClick={increment}>Increment</button>
                <button className='sonu' onClick={reset}>Reset</button>
                <button className='sonu' onClick={decrement}>Decrement</button>
            </div>);
}

export default Counter