export class Employee {
  constructor({ id, name, email, role, salary }) {
    this.id = id
    this.name = name
    this.email = email
    this.role = role
    this.salary = Number(salary) || 0
  }

  calculateBonus() {
    return this.salary * 0.05
  }
}

export class Manager extends Employee {
  calculateBonus() {
    return this.salary * 0.2
  }
}

export class Developer extends Employee {
  calculateBonus() {
    return this.salary * 0.1
  }
}

export function createEmployee(employee) {
  const role = normalizeRole(employee.role)
  const normalizedEmployee = { ...employee, role }

  if (role === 'Manager') {
    return new Manager(normalizedEmployee)
  }

  if (role === 'Developer') {
    return new Developer(normalizedEmployee)
  }

  return new Employee(normalizedEmployee)
}

export function normalizeRole(value) {
  const normalized = String(value ?? '').trim().toLowerCase()

  if (normalized === 'manager') {
    return 'Manager'
  }

  if (normalized === 'developer') {
    return 'Developer'
  }

  return 'Employee'
}
