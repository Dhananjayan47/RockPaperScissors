import ComputerPlay from "./GameLogic";
import "./Game.css";
import HomePage from "./GameHomePage";
import { useState } from "react";

export default function RockPaperScissors() {
    const [show,setShow]=useState(true);
   const [score, setScore] = useState(0);
    const [msg, setMsg] = useState("SELECT ANY ONE");
    const [infoSend,setInfoSend]=useState('');
       // let refresh=show;
    function getInfoFromChild(data){
        // let dataFromChild=data
        // setInfo(data);
        setInfoSend(data)
    }
    function nextStep(){
        setShow((previous)=>{return !previous})
    }

    return (
        <>
            {show ? (
                <HomePage msg={msg} score={score} setScore={setScore} setMsg={setMsg} infoGet={getInfoFromChild} nextStep={nextStep} />
            ) : (
                <ComputerPlay msg={msg} setScore={setScore} sendedInfo={infoSend} refresh={show} nextStep={nextStep}/>
                
            )}
        </>
    );
}
