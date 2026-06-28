import React from 'react'
import styled from 'styled-components'

const TotalScore = ({score}) => {
  return (
    <ScoreContainer>
      <h1>{score}</h1>
      <p>Total score</p>
    </ScoreContainer>
  )
}

export default TotalScore;

const ScoreContainer = styled.div`
   
  padding: 10px; 
  max-width:150px;  /* optional - remove if not needed */

  h1 {
    font-size: 100px;
    line-height: 100px;
    margin: 0;           /* removes default margin */
    padding: 0;
    text-align: left;
  }

  p {
    font-size: 24px;
    font-weight: 500;     /* fixed */
    margin: 0;            /* removes default margin */
    padding: 0;
    text-align: left;
  }
`;
