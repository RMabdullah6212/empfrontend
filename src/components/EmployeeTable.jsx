const currencyFormatter = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  style: 'currency',
})

function EmployeeTable({ employees, isLoading, onDelete, onEdit }) {
  return (
    <section className="employee-list">
      <div className="list-header">
        <div>
          <p className="eyebrow">All employees</p>
          <h2>Team Bonus Sheet</h2>
        </div>
        <span>{employees.length} total</span>
      </div>

      <div className="table-wrap">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Salary</th>
              <th>Role</th>
              <th>Bonus</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan="6" className="empty-cell">
                  Loading employees...
                </td>
              </tr>
            )}

            {!isLoading && employees.length === 0 && (
              <tr>
                <td colSpan="6" className="empty-cell">
                  No employees found.
                </td>
              </tr>
            )}

            {!isLoading &&
              employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{currencyFormatter.format(employee.salary)}</td>
                  <td>{employee.role}</td>
                  <td>{currencyFormatter.format(employee.calculateBonus())}</td>
                  <td>
                    <div className="row-actions">
                      <button type="button" onClick={() => onEdit(employee)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger-button"
                        onClick={() => onDelete(employee.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default EmployeeTable
