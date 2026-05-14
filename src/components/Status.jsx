import Square from "./Square";

function Status({winner, IsNext}){

    let message ="";

    function handleStatus(){
    if(!winner){
        message="We have a winner!! player : " + winner;
    }else{
        message="Next up is player: "+ (IsNext ? 'X' : 'O');
    }
}

return(
    <>

    
    <p>{message}</p>
     {winner? <><button onClick={() => window.location.reload(false)}>Play Again?</button> </>: <></>}
    </>
);


}
export default Status;