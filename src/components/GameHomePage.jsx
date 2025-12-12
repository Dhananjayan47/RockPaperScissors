import "./Game.css";
import RockImage from "/images/Rock.png";
import PaperImage from "/images/Paper.png";
import ScissorImage from "/images/Scissors.png";
import { useState } from "react";

export default function HomePage({score,setScore,msg,setMsg,infoGet,nextStep}) {
    const [imgName, setImgName] = useState("");
   
    function getName(e) {
        let nameOfImage;
        let clickImage=e;
        console.log(e);
        // console.log(imgName);
        
        if(clickImage==='rock'){
            nameOfImage='Rock'
            //  setImgName('rock')
        }
        else if(clickImage==='paper'){
            nameOfImage='Paper'
        }
        else{
            nameOfImage='Scissors'
        }
        setMsg(`YOU CHOOSE : ${nameOfImage} `)
        setImgName(nameOfImage);  
        infoGet(nameOfImage);
        nextStep();
    }
    return (
        <div className="main-container">
            <h1>WELCOME TO ROCK PAPER SCISSORS</h1>
            <div className="img-container">
                <div className="border" name="rock" onClick={()=>getName('rock')}>
                    <img src={RockImage} alt="" />
                    <h5>Rock</h5>
                </div>
                <div className="border" name="paper"onClick={()=>getName('paper')}>
                    <img src={PaperImage} alt="" />
                    <h5>Paper</h5>
                </div>
                <div className="border" name="scissors" onClick={()=>getName('scissors')}>
                    <img src={ScissorImage} alt="" />
                    <h5>Scissors</h5>
                </div>
            </div>
            <div className="bottom-div">
            <button onClick={()=>setScore(0)}>Restart</button>
            <h3>
                {msg}
                {imgName}
            </h3>
            <button> Score : {score}</button>
            </div>
        </div>
    );
}
