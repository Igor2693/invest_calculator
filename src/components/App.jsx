
import { useState } from "react"

import Header from "./Header/Header"
import InputBlock from "./InputBlock/InputBlock"
import Result from "./Result/Result"

import {calculateInvestmentResults} from '../util/investment'

function App() {

  const [userInput, setUserInput] = useState({
        initialInvestment: 15000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10
    })

  const handleChange = (input, newValue) => {
        setUserInput((prev) => {
            return {
                ...prev,
                [input]: +newValue
            }
        })
    }

  
    let resultArrey = calculateInvestmentResults(userInput)
  
  

  return (
    <>
      <Header />
      <InputBlock handleChange={handleChange} userInput={userInput}/>
      <Result resultArrey={resultArrey}/>
    </>

  )
}

export default App
