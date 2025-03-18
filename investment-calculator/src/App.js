import './App.css';
import React, {useState} from 'react';
import Header from './components/Header';
import Results from './components/Result';
import UserInput from './components/UserInput';

function App() {
  
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
  })
  
  const inputIsValid = userInput.duration >= 1;
  
function handleChange(inputIdentifier, newValue) {
  setUserInput(prevInput => {
    return {
      ...prevInput,
      // aggiungere il + trasforma la stringa in numero
      [inputIdentifier]: +newValue
    }
  })
}
  return (
    <>
      <Header />
      <UserInput input={userInput} handleInput={handleChange} />
      {inputIsValid ? <Results input={userInput} /> : <p className='center'>Please enter a value greater than 0</p>}
    </>
  )
}

export default App;
