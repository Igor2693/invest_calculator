
import TableBodyItem from "../TableBodyItem/TableBodyItem"


export default function Result() {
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
                <TableBodyItem />
            </tbody>
        </table>
    )
}