
import {formatter} from '../../util/investment'


export default function Result({resultArrey}) {
    console.log(resultArrey);
    let sum = 0
    
    return (
        <table id="result">
            <thead>
                <tr>
                    <th>Год</th>
                    <th>Инвестиционная стоимость</th>
                    <th>Годовой процент</th>
                    <th>Сумма процентов</th>
                    <th>Вложенный капитал</th>
                </tr>
            </thead>
            <tbody>
                {resultArrey.map((result) => {
                    sum += result.interest
                    console.log(sum);
                    
                    return <tr key={result.year}>
                                <td>{result.year}</td>
                                <td>{formatter.format(result.valueEndOfYear)}</td>
                                <td>{formatter.format(result.interest)}</td>
                                <td>{formatter.format(sum)}</td>
                                <td>{formatter.format(result.annualInvestment)}</td>
                            </tr>
                })}
                
            </tbody>
        </table>
    )
}