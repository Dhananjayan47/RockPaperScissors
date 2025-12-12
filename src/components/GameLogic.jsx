import paperImg from '/images/Paper.png';
import rockImg from '/images/Rock.png';
import scissorsImg from '/images/Scissors.png'
import { useEffect, useState } from "react";

export default function ComputerPlay({msg,setScore, sendedInfo,refresh,nextStep }) {
    const images=[paperImg,rockImg,scissorsImg]
    const [result, setResult] = useState("");
    const [store, setStore] = useState(images[0]);

    const[yourImg,setYourImg]=useState('')
    const[computerImg,setComputerImg]=useState('')
    //    console.log();
    useEffect(()=>{
        let count=0;
        let index=0;

        const interval=setInterval(() => {
            if(count<6){
                setStore(images[index]);
                index= (index+1)%images.length;
                count++
            }else{
                clearInterval(interval)
            }
        }, 500);
        return()=> clearInterval(interval)
    },[])
    useEffect(()=>{
        
        const timer= setTimeout(()=>{
            if(refresh===false){
                computerHand()
            }
            console.log(refresh);
        },3000)
        return () => clearTimeout(timer)
    }, []);
    useEffect(()=>{
        const change=  setTimeout(() => {
            nextStep()
        }, 5000);
        return()=>clearTimeout(change)

    })

    function computerHand() {
        const comHand = Math.ceil(Math.random() * 3);
        let testValue = comHand;
        let setValue;
        
        if (testValue === 1) {
            setValue = "Rock";
        } else if (testValue === 2) {
            setValue = "Paper";
        } else {
            setValue = "Scissors";
        }
        setComputerImg(()=>{
            if(setValue==='Paper'){
                return paperImg
            }else if(setValue==='Rock'){
                return rockImg
            }
            else{
                return scissorsImg
            }
        })

        setYourImg(()=>{
            let value=sendedInfo;
            if(value==='Paper'){
                return paperImg
            }else if(value==='Rock'){
                return rockImg
            }
            else{
                return scissorsImg
            }
        })
        console.log(setValue);
        console.log(sendedInfo);
        // setStore(setValue);
        
        if(sendedInfo===setValue){
            setResult('Draw');
        }else if((sendedInfo==='Rock'&&setValue==='Scissors')||( sendedInfo==='Paper'&&setValue==='Rock') || (sendedInfo==='Scissors'&& setValue==='Paper')){
            setResult('You Won');
            setScore((prev)=>prev+1);
        }
        else{
            setResult('You Lose');
        }
        console.log(refresh);
        
    }

    return (
        <div className="main-container">
            <h1>WELCOME TO ROCK PAPER SCISSORS</h1>

            <div className="img-container ">
                <div className='nextImgStyle'>
                    <img src={yourImg?yourImg:store} alt="" className='img1' />
                </div>
                <div className='center'>
                    <h2>VS</h2>
                </div>
                <div className='nextImgStyle'>
                    <img src={computerImg?computerImg:store} alt="" className='img2'/>
                </div>
            </div>
            <div style={{display:'inline-flex',width:'100%',justifyContent:'space-around'}}>
                <h3 style={{color:'yellow'}}> 🔺 You</h3>
            {result===""?<h3>{msg}</h3>:<h3>Your Result  {result}</h3>}
                <h3 style={{color:'yellow'}}> Com 🔺</h3>
            </div>
        </div>
    );
}
