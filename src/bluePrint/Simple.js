import { useEffect, useState } from "react"

export default function SimpleGame(){
    const [val,setVal]=useState('---')
    const [com,setCom]=useState('----')
    const [result,setResult]=useState('----')
    useEffect(() => {
        console.log('val updated to:', val);
    }, [val]);
    // console.log(comPlayer);
    function changeval(e){
        const local = e.target.name
        const comPlayer=Math.ceil(Math.random()*3)
        
        
        let computerChoice = '';
        if(comPlayer===1){
            computerChoice='rock';
        }
        else if(comPlayer===2){
            computerChoice = 'paper';
        }
        else{
            computerChoice = 'scissors';
        }

        setVal(computerChoice);
        setCom(local);  
        console.log(` computer choice ${computerChoice} and your choice ${local}`)     

        if(local===computerChoice){
            console.log('draw')
            setResult('draw')
        }
        else if((local==='paper'&&computerChoice ==='scissors')|| (local==='rock'&& computerChoice==='paper')||(local==='scissors'&& computerChoice==='rock')){
            console.log('lose')
            setResult('lose')
        }else{
            console.log('won');
            setResult('won')
    }
}
     return<>
    <h1>Game</h1>
    <button name="paper" onClick={changeval}>paper</button>
    <button name="rock" onClick={changeval}>rock</button>
    <button name="scissors" onClick={changeval}>scissors</button>
    <h3>choose ONE</h3>
    <p>You Choose {com} and Computer Choose {val}</p>
    <p> your result is {result}</p>
    </>
}