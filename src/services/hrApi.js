const API_BASE_URL = 'http://localhost:5000/api/v1/HR'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  const text = await response.text()
  const data = text ? JSON.parse(text) : null

  if (!response.ok) {
    throw new Error(data?.message || 'Request failed')
  }

  return data
}

function unwrapEmployees(data) {
  if (Array.isArray(data)) {
    return data
  }

  if (Array.isArray(data?.employees)) {
    return data.employees
  }

  if (Array.isArray(data?.data)) {
    return data.data
  }

  return []
}

function unwrapEmployee(data) {
  return data?.employee || data?.data || data
}

export async function getEmployees() {
  const data = await request('/all')
  return unwrapEmployees(data)
}

export async function addEmployee(employee) {
  const data = await request('/add', {
    method: 'POST',
    body: JSON.stringify(employee),
  })

  return unwrapEmployee(data)
}

export async function updateEmployee(id, employee) {
  const data = await request(`/update/${id}`, {
    method: 'PUT',
    body: JSON.stringify(employee),
  })

  return unwrapEmployee(data)
}

export async function deleteEmployee(id) {
  return request(`/delete/${id}`, {
    method: 'DELETE',
  })
}
