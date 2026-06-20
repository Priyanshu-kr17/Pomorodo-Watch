import React, { useCallback, useRef, useState } from "react";
import ReactDOM from "react-dom/client"

function App(){
    const [timeleft,setTimeleft] = useState(25*60); // 25 minutes in seconds   
    const [isrunning,setisrunning] = useState(false);
    const [sessionnote,setsessionnote] = useState("");
    const [notes,setnotes] = useState([]);
    let timeref = useRef(null);
    
    const start = useCallback(()=>{
        if(!isrunning){
            timeref.current = setInterval(()=>{
            setTimeleft((currtime)=>{
                if(currtime<=1){
                clearInterval(timeref.current);
                timeref.current = null;
                setisrunning(false);
                return 0;
                }
                else return currtime - 1;
            })
        },1000)}
        setisrunning(true);
    } ,[])

    


    const stop = useCallback(()=>{
        clearInterval(timeref.current);
        timeref.current=null;
        setisrunning(false);
        setTimeleft(25*60);
        
    },[])

    const note = useCallback(()=>{
        if(sessionnote.trim()!=""){
            setnotes((prev)=>[...prev,sessionnote]); // add new note
            setsessionnote(""); // clear session note 
        }
       

    },[sessionnote])

    const minutes = Math.floor(timeleft / 60);
    const seconds = String(timeleft % 60).padStart(2, "0");

    return(
        <div className="app">
            <h1>Pomodoro Timer</h1>
             <div className="timer">
                <div>{minutes}:{seconds}</div>
                <button className="start" onClick={start}>Start</button>
                <button className="stop" onClick={stop}>Stop</button>
            </div>
            <div className="notes">
                <input type="text" placeholder="Write a note..." value={sessionnote} onChange={(e)=>{setsessionnote(e.target.value)}}/>
                <button className="start" onClick={note}>Save</button>
                <ul>
                 {notes.map((note,index)=>(
                    <li key={index}>{note}</li>
                 ))}
                </ul>
            </div>
        </div>

    )
}



ReactDOM.createRoot(document.getElementById("root")).render(<App></App>)