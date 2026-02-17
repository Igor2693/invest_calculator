
import { useState } from "react"

export default function InputBlock() {


    const [userInput, setUserInput] = useState({
        initialInvestment: 10000,
        annualInvestment: 1000,
        expectedReturn: 15,
        duration: 2
    })

    const handleChange = (input, newValue) => {
        setUserInput((prev) => {
            return {
                ...prev,
                [input]: +newValue
            }
        })
    }

    return (
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label>первоначальные инвестиции</label>
                    <input type="number" required onChange={(e) => handleChange('initialInvestment', e.target.value)} />
                </p>
                <p>
                    <label>ежегодные инвестиции</label>
                    <input type="number" required onChange={(e) => handleChange('annualInvestment', e.target.value)} />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label>ожидаемый доход</label>
                    <input type="number" required onChange={(e) => handleChange('expectedReturn', e.target.value)} />
                </p>
                <p>
                    <label>Продолжительность</label>
                    <input type="number" required onChange={(e) => handleChange('duration', e.target.value)} />
                </p>
            </div>
        </section>
    )
}