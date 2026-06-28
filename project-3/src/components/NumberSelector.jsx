import React, { useState } from 'react'
import styled from 'styled-components';

const NumberSelector = ({
   error, setError, selectNumber,setSelectNumber
}) => {
   const arrNumber = [1,2,3,4,5,6];

   const numberSelectorHandle = (value) =>{
      setSelectNumber(value)
      setError("")
   }
 
  return (
    <NumberselectorContainer>
        <p className='error'>{error}</p>
        <div className='flex'> 
        {
            arrNumber.map((value,i)=>(
                <Box 
                isSelected= {value === selectNumber}
                key={i}
                onClick={()=>numberSelectorHandle(value)}>{value}</Box>
            ))
        }
        </div>
        <p>select Number</p>
        
    </NumberselectorContainer>
  )
}

export default NumberSelector;

const NumberselectorContainer = styled.div`
display: flex;
flex-direction: column;
align-items: end;

.flex{
    display: flex;
    gap: 24px;
}

p{
    font-size: 24px;
    font-weight: 500;
}
.error{
    color: red;
}
`;

const Box = styled.div`
    height: 72px;
    width: 72px;
    border: 1px solid black;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 700;
    background-color: ${(props) => (props.isSelected ? "black" : "white")};
    color: ${(props) => (!props.isSelected ? "black" : "white")};
    
`;