import Square from "./Square";
import { useState } from "react";


function Board(){

    const [isNext, setIsNext]= useState(true);
    const [squares, setSquares] = useState(Array(9).fill(null));
    const winner= calculateWinner(squares);

    function handleClick(i){
        if(squares[i]||calculateWinner(squares)){
            return;
        }
        const nextSquares=squares.slice();
        if(isNext){
        nextSquares[i]="X";
        }
        else{
            nextSquares[i]="O";
        }
        setSquares(nextSquares);
        setIsNext(!isNext);
        
        
    }
let status;
if(winner){
    status= "We have a winner! Congratulations player: "+ winner +". To play again reload the page" ;
    
}
else{
    status ="Next player up is "+ (isNext? "X":"O");
}
if(!squares.includes(null)&& !winner){
    status="Sorry! No winner this round. Reload the page to play again";
}


    return(


    <>
        <div className="table">
        <table>
            <tr>
                <td>
                    <Square value={squares[0]} onSquareClick={() => handleClick(0)}/>
                </td>
                <td>
                    <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
                </td>
                <td>
                    <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
                </td>
            </tr>

            <tr>
                <td>
                    <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
                </td>
                <td>
                    <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
                </td>
                <td>
                    <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
                </td>
            </tr>
            <tr>
                <td>
                    <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
                </td>
                <td>
                    <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
                </td>
                <td>
                    <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
                </td>
            </tr>
        </table>
   </div>

       
     
       <div className="status">
            <p>{status}</p> 
       </div>

        {winner? <><button onClick={() => window.location.reload(false)}>Play Again?</button> </>: <></>}
       
    </>
   
       
    );

    function calculateWinner(squares) {
        const lines = [
          [0, 1, 2],
          [3, 4, 5],
          [6, 7, 8],
          [0, 3, 6],
          [1, 4, 7],
          [2, 5, 8],
          [0, 4, 8],
          [2, 4, 6]
        ];
        for (let i = 0; i < lines.length; i++) {
          const [a, b, c] = lines[i];
          if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
          }
        }
        return null;}
      
}
export default Board;