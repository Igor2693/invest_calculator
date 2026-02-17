export default function InputBlock() {
    return (
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label>первоначальные инвестиции</label>
                    <input type="text" />
                </p>
                <p>
                    <label>ежегодные инвестиции</label>
                    <input type="text" />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label>ожидаемый доход</label>
                    <input type="text" />
                </p>
                <p>
                    <label>Продолжительность</label>
                    <input type="text" />
                </p>
            </div>
        </section>
    )
}