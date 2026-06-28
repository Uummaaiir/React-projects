import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import styled from "styled-components";
import RoleDice from "./RoleDice";
import { useState } from "react";

const GamePlay = () => {

     const [score, setScore] =useState(0);
     const [selectNumber,setSelectNumber] = useState();
     const [currentDice, setCurrentDice] = useState(1);
     const [error, setError] =useState("")


    const generateRandomNumber = (min, max) => {
        return Math.floor(Math.random() * (max - min) + min);
    };

    const roleDice = () => {

        if(!selectNumber){
          
          setError("You jave not selected any number")
          return;
        }
      
        const randomNumber = generateRandomNumber(1, 7);
        setCurrentDice(randomNumber); 

        if(selectNumber===randomNumber){
          setScore((prev) => prev+randomNumber)
        }else{
          setScore((prev)=> prev-2)
        }

        setSelectNumber(undefined)
        
        // ✅ FIXED
    };

  
  return (
     <MainContainer>
       <div className="top_section">
        <TotalScore score={score}
        />
      <NumberSelector
      error={error}
      setError={setError}
      selectNumber={selectNumber}
      setSelectNumber={setSelectNumber}/>
       </div>
       <RoleDice
       currentDice={currentDice}
       roleDice={roleDice}/>
     </MainContainer>
  );
};

export default GamePlay;

const MainContainer = styled.div`
padding-top: 70px;
.top_section{
  display: flex;
  justify-content: space-between;
  align-items: center;
}

`;
