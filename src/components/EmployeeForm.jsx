import { useState } from 'react'

const emptyForm = {
  name: '',
  email: '',
  salary: '',
  role: 'Developer',
}

function getInitialFormData(editingEmployee) {
  if (!editingEmployee) {
    return emptyForm
  }

  return {
    name: editingEmployee.name,
    email: editingEmployee.email,
    salary: editingEmployee.salary,
    role: editingEmployee.role,
  }
}

function EmployeeForm({ editingEmployee, isSaving, onCancel, onSubmit }) {
  const [formData, setFormData] = useState(() => getInitialFormData(editingEmployee))

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({
      ...formData,
      salary: Number(formData.salary),
    })

    if (!editingEmployee) {
      setFormData(emptyForm)
    }
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="form-title">
        <p className="eyebrow">{editingEmployee ? 'Update record' : 'New record'}</p>
        <h2>{editingEmployee ? 'Edit Employee' : 'Add Employee'}</h2>
      </div>

      <label>
        Name
        <input
          name="name"
          onChange={handleChange}
          placeholder="Name"
          required
          value={formData.name}
        />
      </label>

      <label>
        Email
        <input
          name="email"
          onChange={handleChange}
          placeholder="Email"
          required
          type="email"
          value={formData.email}
        />
      </label>

      <div className="form-grid">
        <label>
          Salary
          <input
            min="0"
            name="salary"
            onChange={handleChange}
            placeholder="Salary"
            required
            type="number"
            value={formData.salary}
          />
        </label>

        <label>
          Role
          <select name="role" onChange={handleChange} value={formData.role}>
            <option value="Manager">Manager</option>
            <option value="Developer">Developer</option>
          </select>
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : editingEmployee ? 'Update' : 'Add'}
        </button>
        {editingEmployee && (
          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default EmployeeForm
