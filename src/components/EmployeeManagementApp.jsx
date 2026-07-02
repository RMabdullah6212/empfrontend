import { useEffect, useMemo, useState } from 'react'
import {
  addEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from '../services/hrApi.js'
import { createEmployee } from '../models/Employee.js'
import EmployeeForm from './EmployeeForm.jsx'
import EmployeeTable from './EmployeeTable.jsx'

function normalizeApiEmployee(employee) {
  return {
    id: employee.id ?? employee._id,
    name: employee.name ?? '',
    email: employee.email ?? '',
    role: employee.role ?? '',
    salary: employee.salary ?? 0,
  }
}

function EmployeeManagementApp() {
  const [employees, setEmployees] = useState([])
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  const employeesWithBonus = useMemo(
    () => employees.map((employee) => createEmployee(employee)),
    [employees],
  )

  async function loadEmployees() {
    try {
      setIsLoading(true)
      setError('')
      const apiEmployees = await getEmployees()
      setEmployees(apiEmployees.map(normalizeApiEmployee))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    async function loadInitialEmployees() {
      try {
        const apiEmployees = await getEmployees()

        if (isMounted) {
          setEmployees(apiEmployees.map(normalizeApiEmployee))
          setError('')
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadInitialEmployees()

    return () => {
      isMounted = false
    }
  }, [])

  async function handleSubmit(employee) {
    try {
      setIsSaving(true)
      setError('')

      if (editingEmployee) {
        const updatedEmployee = await updateEmployee(editingEmployee.id, employee)
        setEmployees((currentEmployees) =>
          currentEmployees.map((currentEmployee) =>
            currentEmployee.id === editingEmployee.id
              ? normalizeApiEmployee({ ...currentEmployee, ...updatedEmployee })
              : currentEmployee,
          ),
        )
        setEditingEmployee(null)
        return
      }

      const createdEmployee = await addEmployee(employee)
      setEmployees((currentEmployees) => [
        normalizeApiEmployee(createdEmployee),
        ...currentEmployees,
      ])
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(employeeId) {
    try {
      setError('')
      await deleteEmployee(employeeId)
      setEmployees((currentEmployees) =>
        currentEmployees.filter((employee) => employee.id !== employeeId),
      )

      if (editingEmployee?.id === employeeId) {
        setEditingEmployee(null)
      }
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="app-shell">
      <section className="app-header">
        <div>
          <p className="eyebrow">HR Dashboard</p>
          <h1>Employee Management</h1>
        </div>
        <button type="button" className="secondary-button" onClick={loadEmployees}>
          Refresh
        </button>
      </section>

      {error && <p className="error-message">{error}</p>}

      <section className="workspace">
        <EmployeeForm
          key={editingEmployee?.id ?? 'new-employee'}
          editingEmployee={editingEmployee}
          isSaving={isSaving}
          onCancel={() => setEditingEmployee(null)}
          onSubmit={handleSubmit}
        />

        <EmployeeTable
          employees={employeesWithBonus}
          isLoading={isLoading}
          onDelete={handleDelete}
          onEdit={setEditingEmployee}
        />
      </section>
    </main>
  )
}

export default EmployeeManagementApp
