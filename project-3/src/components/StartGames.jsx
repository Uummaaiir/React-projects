import React from 'react'
import styled from 'styled-components'

const StartGames = ({toggle}) => {
  return(
    <Container>
       <div>
        <img src="/images/dices.png" alt="" />
       </div>
      <div>
         <Heading>Dice Game</Heading>
        <Button
        onClick={toggle}
        
        >Play Now</Button>
      </div>
    </Container>
  )
}

export default StartGames;

const Heading = styled.h1`
  font-size: 96px;
  font-weight: bold;
`;

const Container = styled.div`
  max-width: 1180px;
  display: flex;
  height: 100vh;
  align-items: center;
  margin: 0 auto;
`;

const Button = styled.button`
  padding: 10px 18px;
  color: white;
  background: black;
  border-radius: 5px;
  min-width: 220px;
  font-size: 16px;
  cursor: pointer;
  transition: .5s  ease-in;

  &:hover{
    background-color: white;
    border: 1px solid black;
    color: black;
    transition: all.4s;
  }
`;

