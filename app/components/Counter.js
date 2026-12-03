'use client' ;

import { useState } from 'react';

export default function Counter({amount, color}) {
    const [count, setCount] = useState(0);

    function handleClick() {
        const newCount = count + amount;
        if (newCount > 10) {
            setCount(0);
        } else {
            setCount(newCount);
        }
    }

    return (
        <div style={{margin: '20px'}}>
            <p>Count: {count}</p>
            <button
                onClick={handleClick}
                style={{backgroundColor: color, padding: '8px 16px'}}
            >
                Add {amount}
            </button>
        </div>
    );
}

