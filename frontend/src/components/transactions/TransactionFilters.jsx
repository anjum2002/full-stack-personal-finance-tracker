import Card from '../common/Card';

export default function TransactionFilters({ month, category, onChange }) {
  return (
    <Card title="Filters">
      <div className="form-row">
        <label>
          Month
          <select name="month" value={month} onChange={onChange}>
            <option value="">All</option>
            <option value="2026-04">Apr 2026</option>
            <option value="2026-03">Mar 2026</option>
          </select>
        </label>
        <label>
          Category
          <select name="category" value={category} onChange={onChange}>
            <option value="">All</option>
            <option value="Salary">Salary</option>
            <option value="Food">Food</option>
            <option value="Rent">Rent</option>
            <option value="Travel">Travel</option>
          </select>
        </label>
      </div>
    </Card>
  );
}
