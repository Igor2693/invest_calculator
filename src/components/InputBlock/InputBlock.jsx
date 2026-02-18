

export default function InputBlock({handleChange, userInput}) {


    return (
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label>первоначальные инвестиции</label>
                    <input value={userInput.initialInvestment} type="number" required onChange={(e) => handleChange('initialInvestment', e.target.value)} />
                </p>
                <p>
                    <label>ежегодные инвестиции</label>
                    <input value={userInput.annualInvestment} type="number" required onChange={(e) => handleChange('annualInvestment', e.target.value)} />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label>ожидаемый доход</label>
                    <input value={userInput.expectedReturn} type="number" required onChange={(e) => handleChange('expectedReturn', e.target.value)} />
                </p>
                <p>
                    <label>Продолжительность</label>
                    <input value={userInput.duration} type="text" required onChange={(e) => handleChange('duration', e.target.value)} />
                </p>
            </div>
        </section>
    )
}