import Card from './Card';

import { useState } from "react";
import Button_func from './button';

import './App.css';
import Navbar from './Navbar';

function App(){

    const [count, setCount] = useState(0);

    // function increment(){
    //   setCount(count + 1);
    // }

    // function decrement(){
    //   setCount(count - 1);
    // }

    return(
    <div>

       <div className="count">
            Count: {count}
        </div>


        <Navbar />

       

        <div className='container'>

            <Card 
                title="Increment" 
                description="Increment the Counter" 
            >
                <Button_func 
                    onClick={() => setCount(count + 1)}
                    className="btninc" 
                    text="Increment" 
                />
            </Card>

            <Card 
                title="Decrement" 
                description="Decrement the Counter"
            >
                <Button_func 
                    onClick={() => setCount(count - 1)}
                    className="btndec" 
                    text="Decrement" 
                />
            </Card>


             <Card 
                title="Increment" 
                description="Increment the Counter" 
            >
            </Card>

            <Card 
                title="Increment" 
                description="Increment the Counter" 
            >
            </Card>

            <Card 
                title="Increment" 
                description="Increment the Counter" 
            >
            </Card>

            <Card 
                title="Increment" 
                description="Increment the Counter" 
            >
            </Card>

        </div>

    </div>
)
}

export default App;