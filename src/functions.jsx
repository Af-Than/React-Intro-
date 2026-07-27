import { Link } from 'react-router-dom';
import { useState } from 'react';

function Functions(){
    const [name, setName] = useState('');
    const [submitted, setSubmitted] = useState('');
    const [color, setcolor] = useState('#8c4747');
    const [inputcolor, setInputColor] = useState('');
    const [count, setCount] = useState(0);

    // ✅ Car state - object with 3 properties
    const [car, setCar] = useState({year: 2024, make: "Ford", model: "Mustang"});

    const increment = () => {
        setCount(c => c + 1);
        setCount(c => c + 1);
    };
    const decrement = () => {
        setCount(count - 1);
    };
    const reset = () => {
        setCount(0);
    };

    const handleKey = (e) => {
        if (e.key === 'Enter' && name.trim() !== '') {
            setSubmitted(name);
        }
    };

    const [inputpressed, setInputPressed] = useState(false);
    const handleColorChange = (e) => {
        setcolor(e.target.value);
    };
    const setinputbutton = () => {
        setInputPressed(true);
        setInputColor(color);
    };

    // ✅ Car handlers - ...car keeps the other properties, only updates one
    function handleYearChange(event){
        setCar(c => ({...c, year: event.target.value}));
    }
    function handleMakeChange(event){
        setCar({...car, make: event.target.value});  // ✅ completed from image
    }
    function handleModelChange(event){
        setCar({...car, model: event.target.value}); // ✅ same pattern
    }

    return(
        <>
        <div>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Enter your name..."
            />
            {submitted && <h1>Hello {submitted}</h1>}
        </div>

        <div className="color-box">
            <input type="color" value={color} onChange={handleColorChange} />
            <button onClick={setinputbutton}>Click the button to set the color</button>
            {inputpressed && <div style={{width: '100px', height: '100px', backgroundColor: color, marginTop: '10px'}}></div>}
        </div>

        <div className="counter">
            <div>
                <h1>Counter</h1>
                <h2>the count is : {count}</h2>
            </div>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>

        {/* ✅ Car section */}
        <div>
            <p>Your favorite car is: {car.year} {car.make} {car.model}</p>
            <input type="number" value={car.year}  onChange={handleYearChange}/>
            <input type="text"   value={car.make}  onChange={handleMakeChange}/>
            <input type="text"   value={car.model} onChange={handleModelChange}/>
        </div>
        </>
    );
}

export default Functions;