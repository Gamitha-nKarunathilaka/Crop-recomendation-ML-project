import { useState } from "react";

export default function Test3(){
    const [count,setCount] = useState(0)
    const[status,setStatus] = useState("Sleping")
    return(
<div className="flex items-center justify-center w-full h-full bg-yellow-500">
        <div className="w-[400px] h-[400px] bg-white flex justify-center items-center flex-col">
            <h1 className="text-6xl">{count}</h1>
            <div className="w-full h-[50px] flex justify-center items-center border-2 gap-5">
                <button onClick={
                    ()=>{
                        setCount(count-1)
                        
                    }
                } className="w-[100px] h-[45px] bg-amber-800 text-white "> 
                    Decrement
                </button>
                <button onClick={
                    ()=>{
                        setCount(count+1)
                    }
                } className="w-[100px] h-[45px] bg-green-700 text-white "> 
                    Increment
                </button>
                
            </div>
             <h1 className="text-6xl">{status}</h1>
            <div className="w-full h-[50px] flex justify-center items-center border-2 gap-5">
                <button onClick={
                    ()=>{
                        setStatus("Sleep")
                        
                    }
                } className="w-[100px] h-[45px] bg-amber-800 text-white "> 
                    Decrement
                </button>
                <button onClick={
                    ()=>{
                        setStatus("Awake")
                    }
                } className="w-[100px] h-[45px] bg-green-700 text-white "> 
                    Increment
                </button>
                
            </div>
        </div>
        
</div>
    );
}