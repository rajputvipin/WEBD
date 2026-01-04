// For arrays and state

import { useState } from "react";

export default function LudoBoard2(){
    let [moves , setMoves] = useState({blue:0, red:0, yellow:0, green:0});
    let[arr,SetArr] = useState(["no moves"]);
    
    let updateBlue=()=>{
        setMoves((prevMoves)=>{
            return(
                {...prevMoves, blue:prevMoves.blue+1}
            )
    });

    
    SetArr((prevArr)=>{
        return([...arr, "blue moves"])
    });
    console.log(arr);
    }
    


    let updateYellow=()=>{
        setMoves((prevMoves)=>{
            return(
                {...prevMoves, yellow:prevMoves.yellow+1}
            )
    });
    SetArr((prevArr)=>{
        return([...arr, "Yellow moves"])
    });
    console.log(arr);
    }


    let updateRed=()=>{
        
        setMoves((prevMoves)=>{
            return(
                {...prevMoves, red:prevMoves.red+1}
            )
    });
    SetArr((prevArr)=>{
        return([...arr, "Red moves"])
    });
    console.log(arr);
    }


    let updateGreen=()=>{
       
        setMoves((prevMoves)=>{
            return(
                {...prevMoves, green:prevMoves.green+1}
            )
    });
    SetArr((prevArr)=>{
        return([...arr, "Green moves"])
    });
    console.log(arr);
    }


    return(<div>
        <p>Game Begins</p>
        <p>{arr}</p>
        <div className="board">
            <p>Blue moves={moves.blue}</p>
            <button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
            <p>Yellow moves={moves.yellow}</p>
            <button style={{backgroundColor:"yellow", color:"black"}} onClick={updateYellow}>+1</button>
            <p>Red moves={moves.red}</p>
            <button style={{backgroundColor:"red"}} onClick={updateRed}>+1</button>
            <p>Green moves={moves.green}</p>
            <button style={{backgroundColor:"green"}} onClick={updateGreen}>+1</button>
        </div>
    </div>)
}