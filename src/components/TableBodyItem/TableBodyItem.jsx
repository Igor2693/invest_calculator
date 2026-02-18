import {formatter} from '../../util/investment'

export default function TableBodyItem({result}) {
    return (
        <tr>
            <td>{result.year}</td>
            <td>{formatter.format(result.valueEndOfYear)}</td>
            <td>{formatter.format(result.interest)}</td>
            <td>{formatter.format(result.interest)}</td>
            <td>{formatter.format(result.annualInvestment)}</td>
        </tr>
    )
}